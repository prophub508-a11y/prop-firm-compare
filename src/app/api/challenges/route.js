import { NextResponse } from 'next/server';

export async function GET() {
  const token = process.env.AIRTABLE_PAT;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = "Account Types"; 

  if (!token || !baseId) {
    return NextResponse.json({ error: 'Airtable credentials missing' }, { status: 500 });
  }

  try {
    const response = await fetch(`https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 0 } 
    });

    if (!response.ok) throw new Error(`Airtable error: ${response.status}`);

    const data = await response.json();

    const formattedRecords = data.records.map((record) => {
      const f = record.fields;
      
      const formatCurrency = (val) => {
        if (val === undefined || val === null) return null;
        return new Intl.NumberFormat('en-US', { 
          style: 'currency', currency: 'USD', maximumFractionDigits: 0 
        }).format(val);
      };

      const rawPrice = f["Price"] || 0;
      const rawDiscounted = f["Discountedprice"] || 0;
      const displayPrice = formatCurrency(rawDiscounted) || formatCurrency(rawPrice) || "$0";
      const strikePrice = rawDiscounted ? formatCurrency(rawPrice) : null;

      return {
        id: record.id,
        firm: f["name"] ? f["name"][0] : (f["firm_slug"] || "Unknown"),
        logo: f["logo"] && f["logo"].length > 0 ? f["logo"][0].url : null,
        trustpilot: f["rating"] ? f["rating"][0] : "4.6",
        
        size: formatCurrency(f["account_size_usd"]),
        rawSize: f["account_size_usd"], // Needed for filtering
        plan: f["account_type"] || "Growth",
        
        target: formatCurrency(f["profit target"]) || formatCurrency(f["profit_target"]) || "None",
        drawdown: formatCurrency(f["max drawdown"]) || formatCurrency(f["max_drawdown"]) || "N/A",
        ddBadge: f["drawdown_type"] || "EOD",
        split: f["profit split"] || f["profit_split"] || "90/10",
        payout: f["payout days"] || f["payout_days"] || "5 days",
        
        price: displayPrice,
        oldPrice: strikePrice,
        discount: f["discount text"] || f["discount_text"] ? `${f["discount text"] || f["discount_text"]}%` : "",
        
        checkoutUrl: f["purchase_link"] || "#",
        firmColor: f["firm_slug"]?.toLowerCase().includes('tradeify') ? 'bg-emerald-500' : 
                   f["firm_slug"]?.toLowerCase().includes('apex') ? 'bg-blue-500' : 'bg-neutral-500'
      };
    });

    return NextResponse.json(formattedRecords);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}