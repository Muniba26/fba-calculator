"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ALL_CATEGORIES,
  TIER_OPTIONS,
  WEIGHT_OPTIONS,
  findPriceForMargin,
  formatMoney,
  getFulfillmentFee,
  getSaudiReferral,
  getUaeReferral,
  type Category,
  type Market,
  type Tier,
} from "@/components/FbaProfitCalculator";

/* ------------------------------------------------------------------ */
/* Curated product ideas for Amazon UAE & KSA.                         */
/* These are research starting points, not sales promises. Prices and */
/* costs are rough market estimates to validate with suppliers and    */
/* live listings before buying stock.                                 */
/* ------------------------------------------------------------------ */

type Idea = {
  name: string;
  group: string;
  category: Category;
  why: string;
  price: [number, number]; // target selling price range, AED/SAR
  cost: [number, number]; // estimated landed cost range per unit
  competition: 1 | 2 | 3; // 1 low, 2 medium, 3 high
  seasons: string[];
  risks: string[];
  repeat: boolean;
  size: "Small / light" | "Medium";
  markets: ("UAE" | "KSA")[];
};

const IDEAS: Idea[] = [
  { name: "Insulated steel bottle 750ml–1L with straw lid", group: "Sports", category: "Sports", why: "Heat most of the year, gym and school use, families buy more than one colour.", price: [49, 89], cost: [14, 26], competition: 3, seasons: ["Summer heat", "Back to school", "All year"], risks: ["Brand-dominated", "Dents in shipping"], repeat: false, size: "Medium", markets: ["UAE", "KSA"] },
  { name: "Microfibre gym towel set (quick-dry, with pouch)", group: "Sports", category: "Sports", why: "Small, light, repeat purchase, gyms and outdoor training are year-round in the Gulf.", price: [35, 59], cost: [7, 14], competition: 2, seasons: ["All year", "Summer heat"], risks: ["Quality complaints if thin"], repeat: true, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Period pants / disposable period underwear packs", group: "Beauty & personal care", category: "Health & Personal Care", why: "Repeat monthly need, women prefer discreet online buying, low local brand competition.", price: [39, 79], cost: [10, 22], competition: 2, seasons: ["All year"], risks: ["Size returns", "Hygiene rules"], repeat: true, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Kids leak-proof water bottle with strap", group: "Baby & kids", category: "Baby", why: "School + heat = parents replace bottles often; character-free safe designs sell to expat families.", price: [35, 65], cost: [9, 18], competition: 2, seasons: ["Back to school", "Summer heat"], risks: ["Food-safety material proof", "Leak reviews"], repeat: true, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Car sun shade + seat-back organizer bundle", group: "Travel", category: "Automotive", why: "Extreme summer heat and family road trips; bundle raises price above fee pressure.", price: [45, 85], cost: [12, 24], competition: 2, seasons: ["Summer heat", "Travel"], risks: ["Size fit complaints"], repeat: false, size: "Medium", markets: ["UAE", "KSA"] },
  { name: "Portable mini fan / neck fan (USB rechargeable)", group: "Home", category: "Home", why: "Heat, outdoor majlis, travel and power-cut backup; strong summer spike.", price: [39, 79], cost: [11, 22], competition: 3, seasons: ["Summer heat"], risks: ["Battery shipping rules", "Seasonal"], repeat: false, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Prayer mat with carry bag (padded, travel size)", group: "Home", category: "Home", why: "Ramadan, travel, office and car use; respectful quality designs have loyal demand.", price: [45, 95], cost: [13, 28], competition: 2, seasons: ["Ramadan & Eid", "Travel", "All year"], risks: ["Design sensitivity"], repeat: false, size: "Medium", markets: ["UAE", "KSA"] },
  { name: "Dates gift box / Ramadan serving set", group: "Kitchen", category: "Kitchen", why: "Ramadan and Eid gifting is huge; premium packaging wins over plain listings.", price: [59, 129], cost: [18, 40], competition: 2, seasons: ["Ramadan & Eid"], risks: ["Seasonal stock left over", "Food rules if filled"], repeat: true, size: "Medium", markets: ["UAE", "KSA"] },
  { name: "Air-fryer silicone liners + tongs set", group: "Kitchen", category: "Kitchen", why: "Air fryers are in most Gulf kitchens; consumable-style repeat buying.", price: [29, 55], cost: [6, 13], competition: 2, seasons: ["All year"], risks: ["Heat-safety material proof"], repeat: true, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Fridge / pantry storage boxes (stackable set)", group: "Kitchen", category: "Kitchen", why: "Small apartments, expat families, meal prep; bundles lift basket size.", price: [49, 99], cost: [15, 32], competition: 3, seasons: ["All year"], risks: ["Bulky FBA fees", "Cracks in transit"], repeat: false, size: "Medium", markets: ["UAE", "KSA"] },
  { name: "Electric blackhead / facial cleansing brush", group: "Beauty & personal care", category: "Beauty", why: "Beauty routines and gifting; small and light with good margin room.", price: [45, 95], cost: [12, 26], competition: 3, seasons: ["All year", "Ramadan & Eid"], risks: ["Skin claims rules", "Battery shipping"], repeat: false, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Hair dryer brush / hot-air styler (travel size)", group: "Beauty & personal care", category: "Personal Care Appliances", why: "Salon-at-home trend and travel; higher price supports PPC.", price: [79, 149], cost: [26, 48], competition: 3, seasons: ["All year", "Travel"], risks: ["Electrical safety certs", "Returns"], repeat: false, size: "Medium", markets: ["UAE", "KSA"] },
  { name: "Sunscreen / after-sun family pack (SPF 50)", group: "Beauty & personal care", category: "Beauty", why: "Year-round sun, beach and school; family packs repeat every few months.", price: [39, 75], cost: [10, 20], competition: 3, seasons: ["Summer heat", "All year"], risks: ["Cosmetic registration", "Expiry dates"], repeat: true, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Baby silicone feeding set (bib, bowl, spoon)", group: "Baby & kids", category: "Baby", why: "New expat parents buy complete sets; giftable and light.", price: [45, 85], cost: [12, 24], competition: 2, seasons: ["All year"], risks: ["Food-safety proof", "BPA-free claims"], repeat: false, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Kids lunch box + bottle school set", group: "Baby & kids", category: "Baby", why: "Back-to-school peak in August–September; parents buy sets, not singles.", price: [49, 89], cost: [14, 27], competition: 2, seasons: ["Back to school"], risks: ["Seasonal", "Leak reviews"], repeat: true, size: "Medium", markets: ["UAE", "KSA"] },
  { name: "Resistance bands set with door anchor + guide", group: "Sports", category: "Sports", why: "Home workouts, small flats, travel; very light for FBA.", price: [39, 75], cost: [9, 19], competition: 3, seasons: ["All year", "Ramadan & Eid"], risks: ["Snapping quality reviews"], repeat: false, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Yoga / exercise mat with carry strap (extra thick)", group: "Sports", category: "Sports", why: "Home fitness and ladies' classes; thickness is a clear upgrade angle.", price: [59, 119], cost: [18, 38], competition: 3, seasons: ["All year"], risks: ["Bulky FBA fees"], repeat: false, size: "Medium", markets: ["UAE", "KSA"] },
  { name: "Travel compression packing cubes set", group: "Travel", category: "Luggage", why: "Expat travel home, Umrah and holidays; light and giftable.", price: [45, 89], cost: [12, 25], competition: 2, seasons: ["Travel", "Ramadan & Eid"], risks: ["Zipper quality"], repeat: false, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Universal travel adapter with USB-C (GCC + world)", group: "Travel", category: "Electronics Accessories", why: "Every expat and visitor needs one; Type G and world pins in one unit.", price: [49, 99], cost: [15, 30], competition: 3, seasons: ["Travel", "All year"], risks: ["Electrical safety certs"], repeat: false, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Pet hair remover roller (reusable, no refills)", group: "Pet", category: "Pet Products", why: "Apartment pet owners, sofas and car seats; demo videos sell it well.", price: [29, 55], cost: [6, 13], competition: 2, seasons: ["All year"], risks: ["Copycat listings"], repeat: false, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Cat water fountain filters (replacement pack)", group: "Pet", category: "Pet Products", why: "Pure repeat purchase every month; small, light, predictable.", price: [35, 65], cost: [8, 16], competition: 2, seasons: ["All year"], risks: ["Compatibility confusion"], repeat: true, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Laptop stand (foldable aluminium)", group: "Office", category: "Office products", why: "Work-from-home and students; premium look supports higher price.", price: [59, 119], cost: [18, 36], competition: 2, seasons: ["All year", "Back to school"], risks: ["Hinge quality"], repeat: false, size: "Medium", markets: ["UAE", "KSA"] },
  { name: "Desk cable organizer + charging station", group: "Office", category: "Electronics Accessories", why: "Every desk has cable mess; bundle with stand or charger for value.", price: [39, 85], cost: [10, 24], competition: 2, seasons: ["All year"], risks: ["Electrical certs if powered"], repeat: false, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "LED motion-sensor lights (rechargeable, 3-pack)", group: "Home", category: "Home", why: "Wardrobes, stairs, rental homes where drilling is not allowed.", price: [39, 79], cost: [11, 22], competition: 2, seasons: ["All year"], risks: ["Battery life reviews"], repeat: true, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Blackout travel / kids sleep mask + earplug set", group: "Travel", category: "Health & Personal Care", why: "Flights, shift workers, bright summer mornings; tiny and light.", price: [29, 59], cost: [6, 14], competition: 2, seasons: ["Travel", "Summer heat"], risks: ["Comfort fit reviews"], repeat: false, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Shower filter replacement cartridges (2-pack)", group: "Home", category: "Home", why: "Hard water concerns in the Gulf; scheduled repeat buying.", price: [45, 89], cost: [12, 25], competition: 2, seasons: ["All year"], risks: ["Health claims rules", "Compatibility"], repeat: true, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Reusable shopping / grocery tote set (foldable)", group: "Home", category: "Home", why: "Plastic-bag charges and weekly grocery runs; family multi-packs.", price: [29, 55], cost: [6, 13], competition: 2, seasons: ["All year"], risks: ["Low price fee pressure"], repeat: true, size: "Small / light", markets: ["UAE", "KSA"] },
  { name: "Abaya / modest fashion travel organizer + hijab pins set", group: "Beauty & personal care", category: "Apparel", why: "KSA and UAE modest-fashion shoppers; thoughtful niche big brands ignore.", price: [39, 79], cost: [10, 22], competition: 1, seasons: ["Ramadan & Eid", "Travel", "All year"], risks: ["Design sensitivity"], repeat: false, size: "Small / light", markets: ["KSA", "UAE"] },
];

const GROUPS = ["Any category", ...Array.from(new Set(IDEAS.map((i) => i.group)))];
const SEASONS = ["All year", "Summer heat", "Ramadan & Eid", "Back to school", "Travel"];

const inputCls =
  "min-h-12 w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200";
const labelCls = "block text-sm font-bold text-gray-800 mb-1.5";

function scoreIdea(
  idea: Idea,
  opts: {
    budget: number;
    market: string;
    group: string;
    priceBand: string;
    size: string;
    repeat: string;
    competition: string;
    season: string;
  }
) {
  let score = 45;
  const reasons: string[] = [];
  if (opts.group !== "Any category" && idea.group === opts.group) { score += 14; reasons.push("Matches your category"); }
  if (opts.market === "Both" || idea.markets.includes(opts.market as "UAE" | "KSA")) { score += 6; reasons.push(`Fits ${opts.market === "Both" ? "UAE + KSA" : opts.market}`); }
  const midPrice = (idea.price[0] + idea.price[1]) / 2;
  if (opts.priceBand === "Under 50" && midPrice < 50) { score += 10; reasons.push("In your price band"); }
  if (opts.priceBand === "50–100" && midPrice >= 50 && midPrice <= 100) { score += 10; reasons.push("In your price band"); }
  if (opts.priceBand === "100+" && midPrice > 100) { score += 10; reasons.push("In your price band"); }
  if (opts.priceBand === "Any price") score += 4;
  // Budget: can the seller test ~300 units at estimated cost?
  const testCost = idea.cost[1] * 300;
  if (testCost <= opts.budget) { score += 10; reasons.push("Test order fits your budget"); }
  else if (testCost <= opts.budget * 1.6) { score += 4; reasons.push("Test order is a stretch on budget"); }
  else { score -= 8; reasons.push("Test order likely above budget"); }
  if (opts.size !== "Any size" && idea.size === opts.size) { score += 7; reasons.push("Matches size preference"); }
  if (opts.repeat === "Yes, repeat use" && idea.repeat) { score += 9; reasons.push("Repeat-purchase product"); }
  if (opts.repeat === "Yes, repeat use" && !idea.repeat) score -= 4;
  const tol = opts.competition === "Low only" ? 1 : opts.competition === "Medium OK" ? 2 : 3;
  if (idea.competition <= tol) { score += 8; reasons.push("Competition within your comfort"); }
  else { score -= 10; reasons.push("Competition higher than you chose"); }
  if (idea.seasons.includes(opts.season)) { score += 8; reasons.push(`Strong in: ${opts.season}`); }
  if (idea.risks.length >= 2) score -= 3;
  return { score: Math.max(5, Math.min(97, score)), reasons };
}

function bsrSalesRange(bsr: number): string | null {
  if (!bsr || bsr <= 0) return null;
  // Very rough directional bands for smaller Gulf marketplaces.
  if (bsr <= 100) return "roughly 1,500–6,000+ units/month";
  if (bsr <= 500) return "roughly 500–2,000 units/month";
  if (bsr <= 1000) return "roughly 300–1,200 units/month";
  if (bsr <= 5000) return "roughly 90–450 units/month";
  if (bsr <= 10000) return "roughly 45–220 units/month";
  if (bsr <= 50000) return "roughly 10–80 units/month";
  if (bsr <= 100000) return "roughly 4–35 units/month";
  return "likely under ~15 units/month";
}

export default function ProductHunting() {
  /* Opportunity Finder state */
  const [budget, setBudget] = useState("10000");
  const [finderMarket, setFinderMarket] = useState("Both");
  const [group, setGroup] = useState("Any category");
  const [priceBand, setPriceBand] = useState("50–100");
  const [sizePref, setSizePref] = useState("Small / light");
  const [repeatPref, setRepeatPref] = useState("Yes, repeat use");
  const [compPref, setCompPref] = useState("Medium OK");
  const [season, setSeason] = useState("All year");

  const ranked = useMemo(() => {
    const opts = {
      budget: Number(budget) || 0,
      market: finderMarket,
      group,
      priceBand,
      size: sizePref,
      repeat: repeatPref,
      competition: compPref,
      season,
    };
    return IDEAS.map((idea) => ({ idea, ...scoreIdea(idea, opts) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [budget, finderMarket, group, priceBand, sizePref, repeatPref, compPref, season]);

  /* Product Analyzer state */
  const [name, setName] = useState("");
  const [market, setMarket] = useState<Market>("AED");
  const [price, setPrice] = useState("65");
  const [cost, setCost] = useState("18");
  const [shipping, setShipping] = useState("4");
  const [category, setCategory] = useState<Category>("Home");
  const [tier, setTier] = useState<Tier>("Standard parcel");
  const [weight, setWeight] = useState("≤ 0.5 kg");
  const [bsr, setBsr] = useState("");
  const [reviews, setReviews] = useState("");
  const [rating, setRating] = useState("");
  const [competitors, setCompetitors] = useState("");
  const [repeatUse, setRepeatUse] = useState("no");
  const [fragile, setFragile] = useState(false);
  const [heavy, setHeavy] = useState(false);
  const [copied, setCopied] = useState(false);

  const analysis = useMemo(() => {
    const p = Number(price) || 0;
    const invested = (Number(cost) || 0) + (Number(shipping) || 0);
    const referral = market === "SAR" ? getSaudiReferral(category, p) : getUaeReferral(category, p);
    const fba = getFulfillmentFee(market, p, tier, weight);
    const profit = p - referral.fee - fba - invested;
    const margin = p > 0 ? (profit / p) * 100 : 0;
    const roi = invested > 0 ? (profit / invested) * 100 : 0;
    const smart = {
      entry: findPriceForMargin(market, category, tier, weight, invested, 0),
      healthy: findPriceForMargin(market, category, tier, weight, invested, 20),
      premium: findPriceForMargin(market, category, tier, weight, invested, 35),
    };

    let score = 40;
    const good: string[] = [];
    const bad: string[] = [];
    if (margin >= 25) { score += 20; good.push(`Healthy margin ${margin.toFixed(1)}% after Amazon fees`); }
    else if (margin >= 15) { score += 11; good.push(`Workable margin ${margin.toFixed(1)}%`); }
    else if (margin > 0) { score -= 6; bad.push(`Thin margin ${margin.toFixed(1)}% — PPC or returns can erase it`); }
    else { score -= 25; bad.push("Loses money at this price after fees and costs"); }
    if (roi >= 80) { score += 10; good.push(`Strong ROI ${roi.toFixed(0)}% on landed cost`); }
    else if (roi >= 40) score += 5;
    else if (roi > 0) { score -= 4; bad.push(`Low ROI ${roi.toFixed(0)}% — cash turns slowly`); }
    if (p >= 35 && p <= 150) { score += 7; good.push("Price band suits UAE/KSA impulse + fee structure"); }
    else if (p > 0 && p < 25) { score -= 8; bad.push("Very low price — FBA fee eats most of it"); }
    else if (p > 250) { score -= 4; bad.push("High price — slower sales, more returns risk"); }

    const rev = Number(reviews) || 0;
    if (rev > 0 && rev <= 300) { score += 6; good.push("Reviews prove demand without a giant moat"); }
    if (rev > 2000) { score -= 9; bad.push("Top listings have 2,000+ reviews — hard to catch up"); }
    const rate = Number(rating) || 0;
    if (rate >= 4.3) { score += 4; good.push("Customers rate this product type well"); }
    if (rate > 0 && rate < 3.8) { score -= 7; bad.push("Low ratings signal quality/return problems in this niche"); }
    const comp = Number(competitors) || 0;
    if (comp > 0 && comp <= 15) { score += 8; good.push("Few serious competitors"); }
    else if (comp > 50) { score -= 10; bad.push("Crowded — 50+ competitors means heavy PPC"); }
    else if (comp > 25) { score -= 4; bad.push("Competitive niche — budget for PPC"); }
    const b = Number(bsr) || 0;
    if (b > 0 && b <= 5000) { score += 8; good.push("BSR shows real demand in category"); }
    if (b > 100000) { score -= 8; bad.push("BSR is very high — demand looks weak"); }
    if (repeatUse === "yes") { score += 7; good.push("Repeat-purchase product — customers come back"); }
    if (fragile) { score -= 7; bad.push("Fragile — breakage and returns risk"); }
    if (heavy) { score -= 7; bad.push("Heavy/bulky — FBA and shipping fees climb"); }
    if (tier === "Oversize") { score -= 5; bad.push("Oversize tier — check storage fees too"); }

    score = Math.max(2, Math.min(97, score));
    const verdict = score >= 70 ? "Buy — test with confidence" : score >= 50 ? "Test Small" : "Avoid for now";
    return { p, invested, referral, fba, profit, margin, roi, smart, score, verdict, good, bad, sales: bsrSalesRange(b) };
  }, [price, cost, shipping, market, category, tier, weight, bsr, reviews, rating, competitors, repeatUse, fragile, heavy]);

  async function copySummary() {
    const text = [
      `Product analysis: ${name || "Unnamed product"} (${market === "AED" ? "Amazon UAE" : "Amazon KSA"})`,
      `Score: ${analysis.score}/100 — ${analysis.verdict}`,
      `Price ${formatMoney(analysis.p, market)} · Landed cost ${formatMoney(analysis.invested, market)}`,
      `Referral ${formatMoney(analysis.referral.fee, market)} · FBA ${formatMoney(analysis.fba, market)}`,
      `Profit ${formatMoney(analysis.profit, market)} · Margin ${analysis.margin.toFixed(1)}% · ROI ${analysis.roi.toFixed(0)}%`,
      analysis.sales ? `BSR sales estimate (rough, not official): ${analysis.sales}` : "",
      "Checked with fbacalculatoruae.com/product-hunting — estimates are guidance, confirm fees in Seller Central.",
    ].filter(Boolean).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable */ }
  }

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* ---------- Opportunity Finder ---------- */}
      <section aria-labelledby="finder-heading" className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-8">
        <h2 id="finder-heading" className="text-2xl font-extrabold text-gray-900 sm:text-3xl">1. Opportunity Finder</h2>
        <p className="mt-2 max-w-3xl text-gray-600 leading-relaxed">
          Tell the tool your budget and comfort level. It ranks curated UAE &amp; KSA product ideas with a
          transparent score — every reason is shown, nothing is hidden.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="budget" className={labelCls}>Starting budget (AED/SAR)</label>
            <select id="budget" className={inputCls} value={budget} onChange={(e) => setBudget(e.target.value)}>
              <option value="3000">Up to 3,000</option>
              <option value="7000">3,000 – 7,000</option>
              <option value="10000">7,000 – 10,000</option>
              <option value="20000">10,000 – 20,000</option>
              <option value="50000">20,000+</option>
            </select>
          </div>
          <div>
            <label htmlFor="fmarket" className={labelCls}>Marketplace</label>
            <select id="fmarket" className={inputCls} value={finderMarket} onChange={(e) => setFinderMarket(e.target.value)}>
              <option>UAE</option><option>KSA</option><option>Both</option>
            </select>
          </div>
          <div>
            <label htmlFor="group" className={labelCls}>Category interest</label>
            <select id="group" className={inputCls} value={group} onChange={(e) => setGroup(e.target.value)}>
              {GROUPS.map((g) => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="priceband" className={labelCls}>Selling price range</label>
            <select id="priceband" className={inputCls} value={priceBand} onChange={(e) => setPriceBand(e.target.value)}>
              <option>Under 50</option><option>50–100</option><option>100+</option><option>Any price</option>
            </select>
          </div>
          <div>
            <label htmlFor="sizepref" className={labelCls}>Product size</label>
            <select id="sizepref" className={inputCls} value={sizePref} onChange={(e) => setSizePref(e.target.value)}>
              <option>Small / light</option><option>Medium</option><option>Any size</option>
            </select>
          </div>
          <div>
            <label htmlFor="repeatpref" className={labelCls}>Repeat-use product?</label>
            <select id="repeatpref" className={inputCls} value={repeatPref} onChange={(e) => setRepeatPref(e.target.value)}>
              <option>Yes, repeat use</option><option>Not important</option>
            </select>
          </div>
          <div>
            <label htmlFor="comppref" className={labelCls}>Competition you can handle</label>
            <select id="comppref" className={inputCls} value={compPref} onChange={(e) => setCompPref(e.target.value)}>
              <option>Low only</option><option>Medium OK</option><option>High OK</option>
            </select>
          </div>
          <div>
            <label htmlFor="season" className={labelCls}>Season focus</label>
            <select id="season" className={inputCls} value={season} onChange={(e) => setSeason(e.target.value)}>
              {SEASONS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {ranked.map(({ idea, score, reasons }, idx) => (
            <article key={idea.name} className="rounded-2xl border border-orange-100 bg-[#fffaf3] p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold leading-snug text-gray-900">
                  <span className="text-orange-600">#{idx + 1}</span> {idea.name}
                </h3>
                <span className="shrink-0 rounded-full bg-orange-500 px-3 py-1 text-sm font-extrabold text-white">{score}/100</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-gray-600">{idea.why}</p>
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-gray-700">
                <div><dt className="inline font-bold">Target price: </dt><dd className="inline">{idea.price[0]}–{idea.price[1]} AED/SAR</dd></div>
                <div><dt className="inline font-bold">Est. landed cost: </dt><dd className="inline">{idea.cost[0]}–{idea.cost[1]} (estimate)</dd></div>
                <div><dt className="inline font-bold">Competition: </dt><dd className="inline">{["", "Low", "Medium", "High"][idea.competition]}</dd></div>
                <div><dt className="inline font-bold">Season: </dt><dd className="inline">{idea.seasons.join(", ")}</dd></div>
              </dl>
              <p className="mt-3 text-sm text-gray-700"><span className="font-bold">Why this score:</span> {reasons.join(" · ")}</p>
              <p className="mt-1.5 text-sm text-gray-700"><span className="font-bold">Watch out:</span> {idea.risks.join(", ")}</p>
              <p className="mt-1.5 text-sm text-gray-700">
                <span className="font-bold">Validate first:</span> check top 10 listings &amp; reviews, get 3 supplier quotes,
                order samples, confirm certificates, then run exact profit.
              </p>
              <Link href="/calculator" className="mt-3 inline-flex min-h-11 items-center rounded-full bg-orange-500 px-5 py-2 text-sm font-bold text-white hover:bg-orange-600 transition">
                Check profit in calculator →
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm text-gray-500">
          Idea prices and costs are rough estimates for planning, not supplier quotes or sales promises.
          Always validate with live listings and samples before buying stock.
        </p>
      </section>

      {/* ---------- Product Analyzer ---------- */}
      <section aria-labelledby="analyzer-heading" className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-8">
        <h2 id="analyzer-heading" className="text-2xl font-extrabold text-gray-900 sm:text-3xl">2. Product Analyzer</h2>
        <p className="mt-2 max-w-3xl text-gray-600 leading-relaxed">
          Found a product? Enter its numbers from the Amazon listing and your supplier quote.
          The tool scores it honestly: <strong>Buy / Test Small / Avoid</strong>, with real fee maths.
          We do not scrape Amazon — you enter the public numbers you can see.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-3">
            <label htmlFor="pname" className={labelCls}>Product name / ASIN / link (text only, not fetched)</label>
            <input id="pname" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Insulated bottle 1L — B0XXXXXXX" />
          </div>
          <div>
            <label htmlFor="amarket" className={labelCls}>Marketplace</label>
            <select id="amarket" className={inputCls} value={market} onChange={(e) => setMarket(e.target.value as Market)}>
              <option value="AED">Amazon UAE (AED)</option>
              <option value="SAR">Amazon KSA (SAR)</option>
            </select>
          </div>
          <div>
            <label htmlFor="aprice" className={labelCls}>Selling price ({market})</label>
            <input id="aprice" inputMode="decimal" className={inputCls} value={price} onChange={(e) => setPrice(e.target.value)} />
          </div>
          <div>
            <label htmlFor="acost" className={labelCls}>Product cost per unit ({market})</label>
            <input id="acost" inputMode="decimal" className={inputCls} value={cost} onChange={(e) => setCost(e.target.value)} />
          </div>
          <div>
            <label htmlFor="aship" className={labelCls}>Shipping to Amazon per unit ({market})</label>
            <input id="aship" inputMode="decimal" className={inputCls} value={shipping} onChange={(e) => setShipping(e.target.value)} />
          </div>
          <div>
            <label htmlFor="acat" className={labelCls}>Category</label>
            <select id="acat" className={inputCls} value={category} onChange={(e) => setCategory(e.target.value as Category)}>
              {ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="atier" className={labelCls}>Size tier</label>
            <select id="atier" className={inputCls} value={tier} onChange={(e) => { const t = e.target.value as Tier; setTier(t); setWeight(WEIGHT_OPTIONS[t][0]); }}>
              {TIER_OPTIONS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="aweight" className={labelCls}>Weight bracket</label>
            <select id="aweight" className={inputCls} value={weight} onChange={(e) => setWeight(e.target.value)}>
              {WEIGHT_OPTIONS[tier].map((w) => <option key={w}>{w}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="absr" className={labelCls}>Best Sellers Rank (optional)</label>
            <input id="absr" inputMode="numeric" className={inputCls} value={bsr} onChange={(e) => setBsr(e.target.value)} placeholder="e.g. 1200" />
          </div>
          <div>
            <label htmlFor="areviews" className={labelCls}>Top listing reviews (optional)</label>
            <input id="areviews" inputMode="numeric" className={inputCls} value={reviews} onChange={(e) => setReviews(e.target.value)} placeholder="e.g. 350" />
          </div>
          <div>
            <label htmlFor="arating" className={labelCls}>Average rating (optional)</label>
            <input id="arating" inputMode="decimal" className={inputCls} value={rating} onChange={(e) => setRating(e.target.value)} placeholder="e.g. 4.4" />
          </div>
          <div>
            <label htmlFor="acomp" className={labelCls}>Serious competitors (optional)</label>
            <input id="acomp" inputMode="numeric" className={inputCls} value={competitors} onChange={(e) => setCompetitors(e.target.value)} placeholder="e.g. 18" />
          </div>
          <div>
            <label htmlFor="arepeat" className={labelCls}>Repeat-use product?</label>
            <select id="arepeat" className={inputCls} value={repeatUse} onChange={(e) => setRepeatUse(e.target.value)}>
              <option value="no">No</option><option value="yes">Yes</option>
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-5 pt-7">
            <label className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-gray-800">
              <input type="checkbox" className="h-5 w-5 accent-orange-500" checked={fragile} onChange={(e) => setFragile(e.target.checked)} /> Fragile
            </label>
            <label className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-gray-800">
              <input type="checkbox" className="h-5 w-5 accent-orange-500" checked={heavy} onChange={(e) => setHeavy(e.target.checked)} /> Heavy / bulky
            </label>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-[#fff3e4] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xl font-extrabold text-gray-900">
              Score {analysis.score}/100 — <span className="text-orange-700">{analysis.verdict}</span>
            </p>
            <button type="button" onClick={copySummary} className="inline-flex min-h-11 items-center rounded-full bg-orange-500 px-5 py-2 text-sm font-bold text-white hover:bg-orange-600 transition">
              {copied ? "Copied ✓" : "Copy summary"}
            </button>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-white" role="img" aria-label={`Score ${analysis.score} of 100`}>
            <div className="h-full rounded-full bg-orange-500 transition-all" style={{ width: `${analysis.score}%` }} />
          </div>
          <dl className="mt-5 grid gap-x-6 gap-y-2 text-[15px] text-gray-800 sm:grid-cols-2">
            <div>Profit per unit: <strong>{formatMoney(analysis.profit, market)}</strong></div>
            <div>Margin: <strong>{analysis.margin.toFixed(1)}%</strong> · ROI: <strong>{analysis.roi.toFixed(0)}%</strong></div>
            <div>Referral fee: <strong>{formatMoney(analysis.referral.fee, market)}</strong> ({analysis.referral.label})</div>
            <div>FBA fee: <strong>{formatMoney(analysis.fba, market)}</strong> ({tier}, {weight})</div>
            {analysis.smart.entry && <div>Market-entry price: <strong>{formatMoney(analysis.smart.entry.price, market)}</strong></div>}
            {analysis.smart.healthy && <div>Healthy-profit price (~20% margin): <strong>{formatMoney(analysis.smart.healthy.price, market)}</strong></div>}
            {analysis.smart.premium && <div>Premium price (~35% margin): <strong>{formatMoney(analysis.smart.premium.price, market)}</strong></div>}
          </dl>
          {analysis.sales && (
            <p className="mt-4 text-[15px] text-gray-800">
              BSR sales estimate: <strong>{analysis.sales}</strong>.{" "}
              <span className="text-gray-500">Rough estimate only, not official Amazon data — real sales vary by category, price, season and listing quality.</span>
            </p>
          )}
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div>
              <h3 className="font-bold text-gray-900">Good signs</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-gray-700">
                {(analysis.good.length ? analysis.good : ["None yet — improve price, cost or demand proof."]).map((g) => <li key={g}>{g}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Risks</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-gray-700">
                {(analysis.bad.length ? analysis.bad : ["No major red flags from entered numbers."]).map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          </div>
          <p className="mt-5 text-sm leading-6 text-gray-700">
            <strong>Next validation steps:</strong> order samples and test quality, check top 10 listings&apos; reviews for
            complaints you can fix, confirm certificates and barcode/brand rules, get 3 supplier quotes, then run the
            exact numbers in the <Link href="/calculator" className="font-bold text-orange-700 underline">profit calculator</Link> before ordering stock.
          </p>
        </div>
      </section>
    </div>
  );
}
