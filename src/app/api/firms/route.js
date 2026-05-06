import { NextResponse } from 'next/server';

export async function GET() {
  const token = process.env.AIRTABLE_PAT;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = "Propfirms"; 

  try {
    const response = await fetch(`https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 0 } 
    });

    const data = await response.json();

    const formattedFirms = data.records.map((record) => {
      const f = record.fields;
      return {
        id: record.id,
        name: f["name"] || "Unknown Firm",
        logo: f["logo"]?.[0]?.url || null,
        rating: f["rating"] || "4.5",
        country: f["country"] || "US",
        years: f["years_in_operation"] || "1",
        platforms: f["platforms"] || ["MT5", "Tradelocker"],
        allocation: f["max_allocation"] || "$500K",
        promo: f["promo_text"] || "N/A",
        promoCode: f["promo_code"] || ""
      };
    });

    return NextResponse.json(formattedFirms);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}