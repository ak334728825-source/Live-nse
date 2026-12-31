export default {
  async fetch(request) {
    const url = new URL(request.url);
    const symbol = (url.searchParams.get("symbol") || "TATASTEEL").toUpperCase();
    const target = `https://groww.in/v1/api/charting_service/v2/chart/delayed/exchange/NSE/segment/CASH/${symbol}/daily?intervalInMinutes=1&minimal=true`;
    const res = await fetch(target, { headers: { "User-Agent": "Mozilla/5.0" } });
    const data = await res.json();
    const candles = data.candles || [];
    const price = candles.length ? candles[candles.length - 1][4] : 0;
    const prev = candles.length > 1 ? candles[0][1] : price;
    return new Response(JSON.stringify({ symbol, price, prev }), {
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
    });
  }
}; 
