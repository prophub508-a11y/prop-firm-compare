import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  try {
    const targetUrl = "https://propfirm.compare/propfirm/tradeify"; 
    console.log(`\n🕵️ 1. Scraping: ${targetUrl}`);

    // 1. Get Raw Data
    const firecrawlRes = await fetch("https://api.firecrawl.dev/v1/scrape", {
      method: "POST",
      headers: { "Authorization": `Bearer ${process.env.FIRECRAWL_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ url: targetUrl, formats: ["markdown"] }),
    });
    
    const firecrawlData = await firecrawlRes.json();
    const rawMarkdown = firecrawlData.data?.markdown || "";

    // 2. AI Sorting Logic
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { 
          role: "system", 
          content: "Extract EVERY futures account size from the text. Return a JSON object with a key named 'firms' containing an array of objects. Use keys: 'Firm', 'Account Size', 'Challenge Fee', 'Profit Target', 'Max Drawdown', 'Drawdown Type', 'Notes'." 
        },
        { role: "user", content: `Markdown text: ${rawMarkdown.substring(0, 30000)}` } 
      ],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" }, 
    });

    const aiOutput = JSON.parse(chatCompletion.choices[0].message.content);
    
    // --- FIX FOR "NOT ITERABLE" ---
    // This looks for the array no matter what the AI named it
    const firms = Array.isArray(aiOutput.firms) ? aiOutput.firms : 
                  Array.isArray(aiOutput) ? aiOutput : 
                  aiOutput[Object.keys(aiOutput)[0]];

    if (!Array.isArray(firms)) {
      throw new Error("AI did not return a list of firms. Try again.");
    }

    console.log(`🚀 3. Adding ${firms.length} separate rows to Airtable...`);
    let successCount = 0;
    
    for (const firm of firms) {
      const res = await fetch(`https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/ScrapedData`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${process.env.AIRTABLE_PAT}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          typecast: true,
          records: [{
            fields: {
              "Firm": firm.Firm || "Unknown",
              "Account Size": Number(firm["Account Size"]) || 0,
              "Challenge Fee": Number(firm["Challenge Fee"]) || 0,
              "Profit Target": Number(firm["Profit Target"]) || 0,
              "Max Drawdown": Number(firm["Max Drawdown"]) || 0,
              "Drawdown Type": firm["Drawdown Type"] || "N/A",
              "Notes": firm.Notes || "",
              "raw_text": "AI Sorted Row" 
            }
          }]
        })
      });

      if (res.ok) successCount++;
    }

    return NextResponse.json({ success: true, message: `Successfully added ${successCount} rows!` });

  } catch (error) {
    console.error("Sync Error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}