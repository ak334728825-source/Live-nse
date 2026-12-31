export default {
  async fetch(request) {
    const url = new URL(request.url);
    const sym = (url.searchParams.get("symbol") || "TATASTEEL").toUpperCase();
    const hdr = {
      "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36",
      "Accept": "application/json, text/plain, */*",
      "Referer": "https://www.nseindia.com/"
    };
    let price = 0, prev = 0;

    try {
      const ck = await fetch("https://www.nseindia.com", { headers: hdr });
      const cookie = ck.headers.get("set-cookie") || "";
      const r = await fetch(`https://www.nseindia.com/api/quote-equity?symbol=${encodeURIComponent(sym)}`, {
        headers: { ...hdr, "Cookie": cookie }
      });
      const j = await r.json();
      if (j?.priceInfo?.lastPrice) {
        price = j.priceInfo.lastPrice;
        prev = j.priceInfo.previousClose || price;
      }
    } catch (e) {}

    return new Response(JSON.stringify({ symbol: sym, price, prev }), {
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
    });
  }
};
