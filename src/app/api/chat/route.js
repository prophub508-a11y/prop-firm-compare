import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  try {
    const { messages } = await req.json();

    // 1. Fetch from Airtable
    const airtableRes = await fetch(
      `https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/ScrapedData`,
      {
        headers: { Authorization: `Bearer ${process.env.AIRTABLE_PAT}` },
        cache: 'no-store'
      }
    );

    if (!airtableRes.ok) throw new Error("Airtable Connection Failed");
    const data = await airtableRes.json();

    // 2. Map data (Excluding raw_text to save tokens/TPM)
    const firmData = data.records.map((r) => ({
      firm: r.fields["Firm"],
      account: r.fields["Account Name"],
      size: r.fields["Account Size"],
      fee: r.fields["Challenge Fee"],
      target: r.fields["Profit Target"],
      drawdown: r.fields["Max Drawdown"],
      type: r.fields["Drawdown Type"],
      rules: r.fields["Consistency Rule"],
      notes: r.fields["Notes"] || ""
    }));

    // 3. System Prompt
    const systemPrompt = {
      role: "system",
      content: `You are a Prop Firm Expert. Data: ${JSON.stringify(firmData)}. 
      Context: Tradeify Select has 40% consistency rule. Growth has NO consistency rule but trailing drawdown.
      Answer briefly and accurately based ONLY on the data provided.`
    };

    // 4. Generate AI Response
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [systemPrompt, ...messages],
      temperature: 0.1,
      max_tokens: 800,
    });

    const aiContent = response.choices[0]?.message?.content || "No response generated.";

    // 5. Return JSON with the key 'content'
    return NextResponse.json({
      role: "assistant",
      content: aiContent,
    });

  } catch (error) {
    console.error("Backend Error:", error.message);
    return NextResponse.json(
      { role: "assistant", content: "Error: " + error.message },
      { status: 500 }
    );
  }
}