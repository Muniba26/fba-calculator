"use client";

import { useMemo, useState } from "react";

export type Market = "AED" | "SAR";

export type Tier =
  | "Small envelope"
  | "Standard envelope"
  | "Large envelope"
  | "Standard parcel"
  | "Oversize";

export type Category =
  | "Apparel"
  | "Automotive"
  | "Baby"
  | "Beauty"
  | "Books"
  | "Business & Industrial Supplies"
  | "Camera"
  | "Consumer Electronics"
  | "Electronics Accessories"
  | "Furniture"
  | "Gift Cards"
  | "Grocery"
  | "Headphones & Portable audio"
  | "Health & Personal Care"
  | "Home"
  | "Home Entertainment"
  | "Jewelry"
  | "Kitchen"
  | "Luggage"
  | "Major appliances"
  | "Mobiles & Tablets"
  | "Music"
  | "Music instruments"
  | "Office products"
  | "Outdoor"
  | "Perfumes"
  | "Personal Care Appliances"
  | "Personal Computers"
  | "Pet Products"
  | "Shoes"
  | "Small Appliances"
  | "Software"
  | "Sports"
  | "Stamps collectibles"
  | "Tools & Home Improvement"
  | "Toys"
  | "Video & DVD"
  | "Video Game Consoles"
  | "Video Games"
  | "Watches"
  | "Wireless"
  | "All Other Categories";

export const ALL_CATEGORIES: Category[] = [
  "Apparel",
  "Automotive",
  "Baby",
  "Beauty",
  "Books",
  "Business & Industrial Supplies",
  "Camera",
  "Consumer Electronics",
  "Electronics Accessories",
  "Furniture",
  "Gift Cards",
  "Grocery",
  "Headphones & Portable audio",
  "Health & Personal Care",
  "Home",
  "Home Entertainment",
  "Jewelry",
  "Kitchen",
  "Luggage",
  "Major appliances",
  "Mobiles & Tablets",
  "Music",
  "Music instruments",
  "Office products",
  "Outdoor",
  "Perfumes",
  "Personal Care Appliances",
  "Personal Computers",
  "Pet Products",
  "Shoes",
  "Small Appliances",
  "Software",
  "Sports",
  "Stamps collectibles",
  "Tools & Home Improvement",
  "Toys",
  "Video & DVD",
  "Video Game Consoles",
  "Video Games",
  "Watches",
  "Wireless",
  "All Other Categories",
];

export const TIER_OPTIONS: Tier[] = [
  "Small envelope",
  "Standard envelope",
  "Large envelope",
  "Standard parcel",
  "Oversize",
];

export const WEIGHT_OPTIONS: Record<Tier, string[]> = {
  "Small envelope": ["≤ 0.1 kg"],
  "Standard envelope": ["≤ 0.1 kg", "≤ 0.2 kg", "≤ 0.5 kg"],
  "Large envelope": ["≤ 1 kg"],
  "Standard parcel": [
    "≤ 0.25 kg",
    "≤ 0.5 kg",
    "≤ 1 kg",
    "≤ 1.5 kg",
    "≤ 2 kg",
    "≤ 3 kg",
    "≤ 4 kg",
    "≤ 5 kg",
    "≤ 6 kg",
    "≤ 7 kg",
    "≤ 8 kg",
    "≤ 9 kg",
    "≤ 10 kg",
    "≤ 11 kg",
    "≤ 12 kg",
  ],
  Oversize: [
    "≤ 1 kg",
    "≤ 2 kg",
    "≤ 3 kg",
    "≤ 4 kg",
    "≤ 5 kg",
    "≤ 6 kg",
    "≤ 7 kg",
    "≤ 8 kg",
    "≤ 9 kg",
    "≤ 10 kg",
    "≤ 15 kg",
    "≤ 20 kg",
    "≤ 25 kg",
    "≤ 30 kg",
  ],
};

const SAUDI_FBA_LOW: Record<Tier, Record<string, number>> = {
  "Small envelope": {
    "≤ 0.1 kg": 5.5,
  },
  "Standard envelope": {
    "≤ 0.1 kg": 6.0,
    "≤ 0.2 kg": 6.2,
    "≤ 0.5 kg": 6.5,
  },
  "Large envelope": {
    "≤ 1 kg": 7.0,
  },
  "Standard parcel": {
    "≤ 0.25 kg": 7.2,
    "≤ 0.5 kg": 7.5,
    "≤ 1 kg": 8.0,
    "≤ 1.5 kg": 8.5,
    "≤ 2 kg": 9.0,
    "≤ 3 kg": 10.0,
    "≤ 4 kg": 11.0,
    "≤ 5 kg": 12.0,
    "≤ 6 kg": 13.0,
    "≤ 7 kg": 14.0,
    "≤ 8 kg": 15.0,
    "≤ 9 kg": 16.0,
    "≤ 10 kg": 17.0,
    "≤ 11 kg": 18.0,
    "≤ 12 kg": 19.0,
  },
  Oversize: {
    "≤ 1 kg": 10.0,
    "≤ 2 kg": 11.0,
    "≤ 3 kg": 12.0,
    "≤ 4 kg": 13.0,
    "≤ 5 kg": 14.0,
    "≤ 6 kg": 15.0,
    "≤ 7 kg": 16.0,
    "≤ 8 kg": 17.0,
    "≤ 9 kg": 18.0,
    "≤ 10 kg": 19.0,
    "≤ 15 kg": 24.0,
    "≤ 20 kg": 29.0,
    "≤ 25 kg": 34.0,
    "≤ 30 kg": 39.0,
  },
};

const SAUDI_FBA_HIGH: Record<Tier, Record<string, number>> = {
  "Small envelope": {
    "≤ 0.1 kg": 7.5,
  },
  "Standard envelope": {
    "≤ 0.1 kg": 8.0,
    "≤ 0.2 kg": 8.2,
    "≤ 0.5 kg": 8.5,
  },
  "Large envelope": {
    "≤ 1 kg": 9.0,
  },
  "Standard parcel": {
    "≤ 0.25 kg": 9.2,
    "≤ 0.5 kg": 9.5,
    "≤ 1 kg": 10.0,
    "≤ 1.5 kg": 11.5,
    "≤ 2 kg": 12.0,
    "≤ 3 kg": 13.0,
    "≤ 4 kg": 14.0,
    "≤ 5 kg": 15.0,
    "≤ 6 kg": 16.0,
    "≤ 7 kg": 17.0,
    "≤ 8 kg": 18.0,
    "≤ 9 kg": 19.0,
    "≤ 10 kg": 20.0,
    "≤ 11 kg": 21.0,
    "≤ 12 kg": 22.0,
  },
  Oversize: {
    "≤ 1 kg": 14.0,
    "≤ 2 kg": 15.0,
    "≤ 3 kg": 16.0,
    "≤ 4 kg": 17.0,
    "≤ 5 kg": 18.0,
    "≤ 6 kg": 19.0,
    "≤ 7 kg": 20.0,
    "≤ 8 kg": 21.0,
    "≤ 9 kg": 22.0,
    "≤ 10 kg": 23.0,
    "≤ 15 kg": 28.0,
    "≤ 20 kg": 33.0,
    "≤ 25 kg": 38.0,
    "≤ 30 kg": 43.0,
  },
};

// UAE FBA fulfilment fees (AED per unit, excl. VAT), checked 10 Dec 2026
// against sell.amazon.ae/pricing (1 Aug 2025 table: price <= AED 25 and
// above AED 25) plus Amazon.ae's 1 Dec 2026 change, which added a higher
// column for items priced above AED 50. The old "above AED 25" column now
// applies to prices above AED 25 up to AED 50.
const UAE_FBA_LOW: Record<Tier, Record<string, number>> = {
  "Small envelope": {
    "≤ 0.1 kg": 5.5,
  },
  "Standard envelope": {
    "≤ 0.1 kg": 6.0,
    "≤ 0.2 kg": 6.2,
    "≤ 0.5 kg": 6.5,
  },
  "Large envelope": {
    "≤ 1 kg": 7.0,
  },
  "Standard parcel": {
    "≤ 0.25 kg": 7.2,
    "≤ 0.5 kg": 7.5,
    "≤ 1 kg": 8.5,
    "≤ 1.5 kg": 9.0,
    "≤ 2 kg": 9.5,
    "≤ 3 kg": 10.5,
    "≤ 4 kg": 11.5,
    "≤ 5 kg": 12.5,
    "≤ 6 kg": 13.5,
    "≤ 7 kg": 14.5,
    "≤ 8 kg": 15.5,
    "≤ 9 kg": 16.5,
    "≤ 10 kg": 17.5,
    "≤ 11 kg": 18.5,
    "≤ 12 kg": 19.5,
  },
  "Oversize": {
    "≤ 1 kg": 10.5,
    "≤ 2 kg": 11.5,
    "≤ 3 kg": 12.5,
    "≤ 4 kg": 13.5,
    "≤ 5 kg": 14.5,
    "≤ 6 kg": 15.5,
    "≤ 7 kg": 16.5,
    "≤ 8 kg": 17.5,
    "≤ 9 kg": 18.5,
    "≤ 10 kg": 19.5,
    "≤ 15 kg": 24.5,
    "≤ 20 kg": 29.5,
    "≤ 25 kg": 34.5,
    "≤ 30 kg": 39.5,
  },
};

const UAE_FBA_MID: Record<Tier, Record<string, number>> = {
  "Small envelope": {
    "≤ 0.1 kg": 7.5,
  },
  "Standard envelope": {
    "≤ 0.1 kg": 8.0,
    "≤ 0.2 kg": 8.2,
    "≤ 0.5 kg": 8.5,
  },
  "Large envelope": {
    "≤ 1 kg": 7.5,
  },
  "Standard parcel": {
    "≤ 0.25 kg": 9.2,
    "≤ 0.5 kg": 9.5,
    "≤ 1 kg": 10.5,
    "≤ 1.5 kg": 11.0,
    "≤ 2 kg": 11.5,
    "≤ 3 kg": 12.5,
    "≤ 4 kg": 13.5,
    "≤ 5 kg": 14.5,
    "≤ 6 kg": 15.5,
    "≤ 7 kg": 16.5,
    "≤ 8 kg": 17.5,
    "≤ 9 kg": 18.5,
    "≤ 10 kg": 19.5,
    "≤ 11 kg": 20.5,
    "≤ 12 kg": 21.5,
  },
  "Oversize": {
    "≤ 1 kg": 12.5,
    "≤ 2 kg": 13.5,
    "≤ 3 kg": 14.5,
    "≤ 4 kg": 15.5,
    "≤ 5 kg": 16.5,
    "≤ 6 kg": 17.5,
    "≤ 7 kg": 18.5,
    "≤ 8 kg": 19.5,
    "≤ 9 kg": 20.5,
    "≤ 10 kg": 21.5,
    "≤ 15 kg": 26.5,
    "≤ 20 kg": 31.5,
    "≤ 25 kg": 36.5,
    "≤ 30 kg": 41.5,
  },
};

const UAE_FBA_HIGH: Record<Tier, Record<string, number>> = {
  "Small envelope": {
    "≤ 0.1 kg": 8.5,
  },
  "Standard envelope": {
    "≤ 0.1 kg": 9.0,
    "≤ 0.2 kg": 9.2,
    "≤ 0.5 kg": 9.5,
  },
  "Large envelope": {
    "≤ 1 kg": 10.0,
  },
  "Standard parcel": {
    "≤ 0.25 kg": 10.2,
    "≤ 0.5 kg": 10.5,
    "≤ 1 kg": 11.5,
    "≤ 1.5 kg": 12.0,
    "≤ 2 kg": 13.5,
    "≤ 3 kg": 14.5,
    "≤ 4 kg": 15.5,
    "≤ 5 kg": 16.5,
    "≤ 6 kg": 18.5,
    "≤ 7 kg": 19.5,
    "≤ 8 kg": 20.5,
    "≤ 9 kg": 21.5,
    "≤ 10 kg": 22.5,
    "≤ 11 kg": 23.5,
    "≤ 12 kg": 24.5,
  },
  "Oversize": {
    "≤ 1 kg": 14.5,
    "≤ 2 kg": 15.5,
    "≤ 3 kg": 18.5,
    "≤ 4 kg": 19.5,
    "≤ 5 kg": 20.5,
    "≤ 6 kg": 21.5,
    "≤ 7 kg": 23.5,
    "≤ 8 kg": 24.5,
    "≤ 9 kg": 25.5,
    "≤ 10 kg": 26.5,
    "≤ 15 kg": 31.5,
    "≤ 20 kg": 36.5,
    "≤ 25 kg": 41.5,
    "≤ 30 kg": 46.5,
  },
};

export function getSaudiReferral(category: Category, price: number) {
  let fee = 0;
  let label = "";

  switch (category) {
    case "Baby":
      fee = price <= 50 ? price * 0.08 : price * 0.15;
      label = price <= 50 ? "8%" : "15%";
      break;

    case "Beauty":
    case "Health & Personal Care":
      fee = price <= 50 ? price * 0.085 : price * 0.11;
      label = price <= 50 ? "8.5%" : "11%";
      break;

    case "Personal Care Appliances":
      fee = price <= 50 ? price * 0.08 : price * 0.13;
      label = price <= 50 ? "8%" : "13%";
      break;

    case "Grocery":
      fee = price <= 25 ? price * 0.03 : price * 0.09;
      label = price <= 25 ? "3%" : "9%";
      return {
        fee,
        label,
      };

    case "Electronics Accessories":
    case "Wireless":
      fee =
        Math.min(price, 250) * 0.15 + Math.max(price - 250, 0) * 0.08;
      label = price <= 250 ? "15%" : "15% up to 250, then 8%";
      break;

    case "Furniture":
      fee =
        Math.min(price, 750) * 0.15 + Math.max(price - 750, 0) * 0.10;
      label = price <= 750 ? "15%" : "15% up to 750, then 10%";
      break;

    case "Jewelry":
      fee =
        Math.min(price, 1000) * 0.16 + Math.max(price - 1000, 0) * 0.05;
      label = price <= 1000 ? "16%" : "16% up to 1000, then 5%";
      break;

    case "Watches":
      fee =
        Math.min(price, 5000) * 0.15 + Math.max(price - 5000, 0) * 0.05;
      label = price <= 5000 ? "15%" : "15% up to 5000, then 5%";
      break;

    case "Apparel":
    case "Books":
    case "Luggage":
    case "Music":
    case "Music instruments":
    case "Office products":
    case "Perfumes":
    case "Pet Products":
    case "Shoes":
      fee = price * 0.15;
      label = "15%";
      break;

    case "Automotive":
    case "Small Appliances":
      fee = price * 0.12;
      label = "12%";
      break;

    case "Camera":
      fee = price * 0.08;
      label = "8%";
      break;

    case "Consumer Electronics":
    case "Mobiles & Tablets":
      fee = price * 0.055;
      label = "5.5%";
      break;

    case "Gift Cards":
    case "Software":
    case "Stamps collectibles":
    case "All Other Categories":
      fee = price * 0.10;
      label = "10%";
      break;

    case "Headphones & Portable audio":
      fee = price * 0.10;
      label = "10%";
      break;

    case "Home":
    case "Kitchen":
    case "Outdoor":
    case "Tools & Home Improvement":
    case "Toys":
    case "Video Games":
      fee = price * 0.14;
      label = "14%";
      break;

    case "Home Entertainment":
      fee = price * 0.065;
      label = "6.5%";
      break;

    case "Major appliances":
    case "Personal Computers":
    case "Video Game Consoles":
      fee = price * 0.06;
      label = "6%";
      break;

    case "Sports":
    case "Video & DVD":
      fee = price * 0.13;
      label = "13%";
      break;

    default:
      fee = price * 0.10;
      label = "10%";
      break;
  }

  return {
    fee: Math.max(fee, 1),
    label,
  };
}

// UAE referral fees, checked 10 Dec 2026 against sell.amazon.ae/pricing,
// including Amazon.ae's 1 Dec 2026 changes (PC Store 6.5%, Small
// Appliances 14%, Toys 15%, Watches 16% up to AED 5,000 then 3%).
// Perfumes use the FBA rate (13%), as this is an FBA calculator.
// Minimum referral fee is AED 1 except Grocery and Pet Products (no minimum).
export function getUaeReferral(category: Category, price: number) {
  let fee = 0;
  let label = "";
  let minimum = 1;

  switch (category) {
    case "Baby":
    case "Beauty":
    case "Health & Personal Care":
    case "Personal Care Appliances":
      fee = price <= 50 ? price * 0.08 : price * 0.15;
      label = price <= 50 ? "8%" : "15%";
      break;

    case "Pet Products":
      fee = price <= 50 ? price * 0.08 : price * 0.15;
      label = price <= 50 ? "8%" : "15%";
      minimum = 0;
      break;

    case "Grocery":
      fee = price <= 50 ? price * 0.05 : price * 0.11;
      label = price <= 50 ? "5%" : "11%";
      minimum = 0;
      break;

    case "Electronics Accessories":
    case "Wireless":
      fee =
        Math.min(price, 250) * 0.15 + Math.max(price - 250, 0) * 0.08;
      label = price <= 250 ? "15%" : "15% up to 250, then 8%";
      break;

    case "Furniture":
      fee =
        Math.min(price, 750) * 0.15 + Math.max(price - 750, 0) * 0.10;
      label = price <= 750 ? "15%" : "15% up to 750, then 10%";
      break;

    case "Jewelry":
      fee =
        Math.min(price, 1000) * 0.16 + Math.max(price - 1000, 0) * 0.05;
      label = price <= 1000 ? "16%" : "16% up to 1000, then 5%";
      break;

    case "Watches":
      fee =
        Math.min(price, 5000) * 0.16 + Math.max(price - 5000, 0) * 0.03;
      label = price <= 5000 ? "16%" : "16% up to 5000, then 3%";
      break;

    case "Mobiles & Tablets":
    case "Gift Cards":
    case "Home Entertainment":
      fee = price * 0.05;
      label = "5%";
      break;

    case "Major appliances":
    case "Video Game Consoles":
      fee = price * 0.06;
      label = "6%";
      break;

    case "Personal Computers":
      fee = price * 0.065;
      label = "6.5%";
      break;

    case "Consumer Electronics":
      fee = price * 0.07;
      label = "7%";
      break;

    case "Camera":
      fee = price * 0.08;
      label = "8%";
      break;

    case "Music":
    case "Software":
    case "Video & DVD":
    case "Stamps collectibles":
    case "Headphones & Portable audio":
    case "All Other Categories":
      fee = price * 0.10;
      label = "10%";
      break;

    case "Business & Industrial Supplies":
      fee = price * 0.11;
      label = "11%";
      break;

    case "Automotive":
      fee = price * 0.12;
      label = "12%";
      break;

    case "Perfumes":
      fee = price * 0.13;
      label = "13% (FBA)";
      break;

    case "Office products":
    case "Sports":
    case "Small Appliances":
      fee = price * 0.14;
      label = "14%";
      break;

    case "Apparel":
    case "Books":
    case "Home":
    case "Kitchen":
    case "Luggage":
    case "Music instruments":
    case "Outdoor":
    case "Shoes":
    case "Tools & Home Improvement":
    case "Toys":
    case "Video Games":
      fee = price * 0.15;
      label = "15%";
      break;

    default:
      fee = price * 0.10;
      label = "10%";
      break;
  }

  return {
    fee: Math.max(fee, minimum),
    label,
  };
}

export function getFulfillmentFee(
  market: Market,
  sellingPrice: number,
  tier: Tier,
  weight: string
) {
  if (market === "SAR") {
    const table = sellingPrice <= 25 ? SAUDI_FBA_LOW : SAUDI_FBA_HIGH;
    return table[tier]?.[weight] ?? 0;
  }

  const table =
    sellingPrice <= 25
      ? UAE_FBA_LOW
      : sellingPrice <= 50
        ? UAE_FBA_MID
        : UAE_FBA_HIGH;
  return table[tier]?.[weight] ?? 0;
}

function profitAtPrice(
  market: Market,
  category: Category,
  price: number,
  tier: Tier,
  weight: string,
  investedCost: number
) {
  const referral =
    market === "SAR"
      ? getSaudiReferral(category, price)
      : getUaeReferral(category, price);
  const fulfillmentFee = getFulfillmentFee(market, price, tier, weight);
  return price - referral.fee - fulfillmentFee - investedCost;
}

// Lowest price (to the nearest 5 fils/halalas) that reaches a target margin.
// Scans upward because Amazon fee % and FBA bands jump at price thresholds,
// so profit does not rise smoothly with price.
export function findPriceForMargin(
  market: Market,
  category: Category,
  tier: Tier,
  weight: string,
  investedCost: number,
  targetMarginPercent: number
) {
  if (investedCost <= 0) return null;
  const maxPrice = Math.max(2000, investedCost * 30);
  for (let price = 1; price <= maxPrice; price += 0.05) {
    const profit = profitAtPrice(market, category, price, tier, weight, investedCost);
    if ((profit / price) * 100 >= targetMarginPercent) {
      return { price: Math.round(price * 100) / 100, profit };
    }
  }
  return null;
}

export function formatMoney(value: number, market: Market) {
  const symbol = market === "AED" ? "AED" : "SAR";
  return `${symbol} ${value.toFixed(2)}`;
}

function parseAmount(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

export default function FbaProfitCalculator() {
  const [market, setMarket] = useState<Market>("AED");
  const [category, setCategory] =
    useState<Category>("Health & Personal Care");
  const [sellingPriceInput, setSellingPriceInput] = useState<string>("32");
  const [productCostInput, setProductCostInput] = useState<string>("12");
  const [shippingCostInput, setShippingCostInput] = useState<string>("0");
  const [ppcCostInput, setPpcCostInput] = useState<string>("0");
  const [tier, setTier] = useState<Tier>("Standard parcel");
  const [weight, setWeight] = useState<string>("≤ 0.25 kg");
  const [copied, setCopied] = useState(false);

  const sellingPrice = parseAmount(sellingPriceInput);
  const productCost = parseAmount(productCostInput);
  const shippingCost = parseAmount(shippingCostInput);
  const ppcCost = parseAmount(ppcCostInput);

  // If the selected weight does not exist for this tier, use its first option.
  const effectiveWeight = WEIGHT_OPTIONS[tier].includes(weight)
    ? weight
    : WEIGHT_OPTIONS[tier][0];

  const result = useMemo(() => {
    const referral =
      market === "SAR"
        ? getSaudiReferral(category, sellingPrice)
        : getUaeReferral(category, sellingPrice);

    const fulfillmentFee = getFulfillmentFee(
      market,
      sellingPrice,
      tier,
      effectiveWeight
    );

    const totalAmazonFees = referral.fee + fulfillmentFee;
    // Money Amazon pays you before your own product costs.
    const netProceeds = sellingPrice - totalAmazonFees;
    // Money you invest per unit before the sale.
    const investedCost = productCost + shippingCost + ppcCost;
    const totalCosts = totalAmazonFees + investedCost;
    const netProfit = sellingPrice - totalCosts;
    const margin = sellingPrice > 0 ? (netProfit / sellingPrice) * 100 : 0;
    const roi = investedCost > 0 ? (netProfit / investedCost) * 100 : null;

    return {
      referralFee: referral.fee,
      referralLabel: referral.label,
      fulfillmentFee,
      totalAmazonFees,
      netProceeds,
      investedCost,
      totalCosts,
      netProfit,
      margin,
      roi,
    };
  }, [
    market,
    category,
    sellingPrice,
    productCost,
    shippingCost,
    ppcCost,
    tier,
    effectiveWeight,
  ]);

  const smartPrices = useMemo(() => {
    const investedCost = productCost + shippingCost + ppcCost;
    return [
      {
        name: "Market-entry price",
        target: 0,
        note: "Covers all your costs. Use a low starting price like this to make space in the market and collect your first reviews.",
        ...findPriceForMargin(market, category, tier, effectiveWeight, investedCost, 0),
      },
      {
        name: "Healthy profit price",
        target: 20,
        note: "About 20% margin. A comfortable price once your listing is established and reviews are coming in.",
        ...findPriceForMargin(market, category, tier, effectiveWeight, investedCost, 20),
      },
      {
        name: "Premium price",
        target: 35,
        note: "About 35% margin. For when your brand is strong and customers trust your product quality.",
        ...findPriceForMargin(market, category, tier, effectiveWeight, investedCost, 35),
      },
    ];
  }, [market, category, tier, effectiveWeight, productCost, shippingCost, ppcCost]);

  const summaryText = [
    "FBA Calculator UAE & KSA — profit summary",
    `Marketplace: ${market === "AED" ? "Amazon.ae (UAE)" : "Amazon.sa (Saudi Arabia)"}`,
    `Category: ${category} · ${tier}, ${effectiveWeight}`,
    `Selling price: ${formatMoney(sellingPrice, market)}`,
    `Product cost: ${formatMoney(productCost, market)} · Shipping: ${formatMoney(shippingCost, market)} · PPC: ${formatMoney(ppcCost, market)}`,
    `Referral fee: ${formatMoney(result.referralFee, market)} (${result.referralLabel}) · FBA fee: ${formatMoney(result.fulfillmentFee, market)}`,
    `Net profit: ${formatMoney(result.netProfit, market)} per unit · Margin: ${result.margin.toFixed(2)}% · ROI: ${result.roi === null ? "add product cost" : `${result.roi.toFixed(2)}%`}`,
    ...smartPrices.map((item) =>
      "price" in item && item.price
        ? `${item.name}: ${formatMoney(item.price, market)}`
        : `${item.name}: add product cost`
    ),
    "Fees checked 10 December 2026, excluding VAT. Confirm final fees in Seller Central.",
    "https://www.fbacalculatoruae.com/calculator",
  ].join("\n");

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  async function shareSummary() {
    if (navigator.share) {
      try {
        await navigator.share({ title: "FBA profit summary", text: summaryText });
        return;
      } catch {
        /* user cancelled share sheet */
        return;
      }
    }
    await copySummary();
  }

  return (
    <section className="mx-auto max-w-6xl px-0 py-6 sm:px-4 sm:py-10">
      <div className="mb-6 flex flex-col gap-4 sm:mb-8 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 sm:text-4xl">
            Amazon FBA Profit Calculator for UAE &amp; KSA
          </h1>
          <p className="mt-2 text-neutral-600">
            {market === "AED"
              ? "UAE calculator: Amazon referral + FBA fulfillment fees, minus your product cost, shipping and PPC. VAT not included."
              : "Saudi calculator: Amazon referral + FBA fulfillment fees, minus your product cost, shipping and PPC. VAT not included."}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-neutral-700">
            {["Free · No signup", "Fees checked 10 Dec 2026", "UAE AED + Saudi SAR", "Independent — not affiliated with Amazon"].map((badge) => (
              <li key={badge} className="rounded-full border border-orange-200 bg-white px-3 py-1.5 shadow-sm">{badge}</li>
            ))}
          </ul>
        </div>

        <div className="grid w-full max-w-xs grid-cols-2 items-center gap-2 rounded-full bg-transparent md:w-auto" role="group" aria-label="Choose marketplace currency">
          <button
            onClick={() => setMarket("AED")}
            aria-pressed={market === "AED"}
            className={`min-h-11 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              market === "AED"
                ? "bg-black text-white"
                : "bg-white text-neutral-700 border border-neutral-300"
            }`}
          >
            AED
          </button>

          <button
            onClick={() => setMarket("SAR")}
            aria-pressed={market === "SAR"}
            className={`min-h-11 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              market === "SAR"
                ? "bg-black text-white"
                : "bg-white text-neutral-700 border border-neutral-300"
            }`}
          >
            SAR
          </button>
        </div>
      </div>

      <div className="grid items-start gap-5 rounded-3xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6 md:grid-cols-2">
        <div className="min-w-0 rounded-3xl border border-neutral-200 p-4 sm:p-6 md:sticky md:top-24">
          <h2 className="mb-6 text-xl font-bold text-neutral-900">Inputs</h2>

          <label htmlFor="category" className="mb-2 block text-sm font-medium text-neutral-700">
            Choose Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="mb-6 min-h-12 w-full rounded-2xl border border-neutral-300 px-4 py-3 text-base outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
          >
            {ALL_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <div className="mb-6 grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="selling-price" className="mb-2 block text-sm font-medium text-neutral-700">
                Selling price ({market})
              </label>
              <input
                type="number"
                min={0}
                step="0.01"
                inputMode="decimal"
                id="selling-price"
                value={sellingPriceInput}
                onChange={(e) => setSellingPriceInput(e.target.value)}
                className="min-h-12 w-full rounded-2xl border border-neutral-300 px-4 py-3 text-base outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
              />
            </div>

            <div>
              <label htmlFor="product-cost" className="mb-2 block text-sm font-medium text-neutral-700">
                Product cost per unit ({market})
              </label>
              <input
                type="number"
                min={0}
                step="0.01"
                inputMode="decimal"
                id="product-cost"
                value={productCostInput}
                onChange={(e) => setProductCostInput(e.target.value)}
                className="min-h-12 w-full rounded-2xl border border-neutral-300 px-4 py-3 text-base outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
              />
            </div>

            <div>
              <label htmlFor="shipping-cost" className="mb-2 block text-sm font-medium text-neutral-700">
                Shipping to Amazon per unit ({market}, optional)
              </label>
              <input
                type="number"
                min={0}
                step="0.01"
                inputMode="decimal"
                id="shipping-cost"
                value={shippingCostInput}
                onChange={(e) => setShippingCostInput(e.target.value)}
                className="min-h-12 w-full rounded-2xl border border-neutral-300 px-4 py-3 text-base outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
              />
            </div>

            <div>
              <label htmlFor="ppc-cost" className="mb-2 block text-sm font-medium text-neutral-700">
                PPC / ads cost per unit ({market}, optional)
              </label>
              <input
                type="number"
                min={0}
                step="0.01"
                inputMode="decimal"
                id="ppc-cost"
                value={ppcCostInput}
                onChange={(e) => setPpcCostInput(e.target.value)}
                className="min-h-12 w-full rounded-2xl border border-neutral-300 px-4 py-3 text-base outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
              />
            </div>
          </div>

          {sellingPrice <= 0 ? (
            <p className="mb-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
              Enter a selling price above 0 to see your profit.
            </p>
          ) : null}

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="size-tier" className="mb-2 block text-sm font-medium text-neutral-700">
                Size tier
              </label>
              <select
                id="size-tier"
                value={tier}
                onChange={(e) => setTier(e.target.value as Tier)}
                className="min-h-12 w-full rounded-2xl border border-neutral-300 px-4 py-3 text-base outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
              >
                {TIER_OPTIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="weight-bracket" className="mb-2 block text-sm font-medium text-neutral-700">
                Weight bracket
              </label>
              <select
                id="weight-bracket"
                value={effectiveWeight}
                onChange={(e) => setWeight(e.target.value)}
                className="min-h-12 w-full rounded-2xl border border-neutral-300 px-4 py-3 text-base outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
              >
                {WEIGHT_OPTIONS[tier].map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="mt-4 text-sm text-neutral-500">
            Tip: choose the correct marketplace first, then select the product
            size tier and weight bracket exactly as Amazon classifies it.
          </p>
        </div>

        <div className="min-w-0 rounded-3xl border border-neutral-200 p-4 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-neutral-900">Results</h2>
            <span className="text-sm text-neutral-500">Live</span>
          </div>
          <div className="print-hidden mb-4 flex flex-wrap gap-2">
            <button type="button" onClick={copySummary} className="min-h-11 rounded-full bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600">
              {copied ? "Copied ✓" : "Copy summary"}
            </button>
            <button type="button" onClick={shareSummary} className="min-h-11 rounded-full border border-orange-300 bg-white px-4 py-2.5 text-sm font-semibold text-orange-800 transition hover:bg-orange-50">
              Share summary
            </button>
            <button type="button" onClick={() => window.print()} className="min-h-11 rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-50">
              Print breakdown
            </button>
            <span aria-live="polite" className="sr-only">{copied ? "Profit summary copied" : ""}</span>
          </div>

          <div
            className="mb-4 rounded-3xl border border-neutral-200 p-5"
            aria-live="polite"
          >
            <p className="text-sm text-neutral-500">Net profit (per unit)</p>
            <p
              className={`mt-2 break-words text-4xl font-bold sm:text-5xl ${
                result.netProfit >= 0 ? "text-neutral-900" : "text-red-700"
              }`}
            >
              {market === "AED" ? "AED" : "SAR"}{" "}
              {result.netProfit.toFixed(2)}
            </p>
            <p
              className={`mt-2 text-sm ${
                result.netProfit >= 0 ? "text-neutral-500" : "text-red-700"
              }`}
            >
              Margin: {result.margin.toFixed(2)}%
              {"  •  "}
              ROI:{" "}
              {result.roi === null
                ? "add product cost"
                : `${result.roi.toFixed(2)}%`}
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Margin = profit ÷ selling price. ROI = profit ÷ (product cost +
              shipping + PPC).
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-2xl border border-neutral-200 px-4 py-3.5">
              <span className="text-neutral-700">Selling price</span>
              <span className="font-semibold">
                {formatMoney(sellingPrice, market)}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-2xl border border-neutral-200 px-4 py-3.5">
              <span className="text-neutral-700">Referral fee (auto)</span>
              <span className="font-semibold">
                {formatMoney(result.referralFee, market)} ({result.referralLabel})
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-2xl border border-neutral-200 px-4 py-3.5">
              <span className="text-neutral-700">Fulfillment fee (auto)</span>
              <span className="font-semibold">
                {formatMoney(result.fulfillmentFee, market)} • {tier}, {effectiveWeight}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-2xl border border-neutral-200 px-4 py-3.5">
              <span className="text-neutral-700">Amazon fees (total)</span>
              <span className="font-semibold">
                {formatMoney(result.totalAmazonFees, market)}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-2xl border border-neutral-200 px-4 py-3.5">
              <span className="text-neutral-700">
                Net proceeds (before your costs)
              </span>
              <span className="font-semibold">
                {formatMoney(result.netProceeds, market)}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-2xl border border-neutral-200 px-4 py-3.5">
              <span className="text-neutral-700">Product cost</span>
              <span className="font-semibold">
                {formatMoney(productCost, market)}
              </span>
            </div>

            {shippingCost > 0 ? (
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-2xl border border-neutral-200 px-4 py-3.5">
                <span className="text-neutral-700">Shipping to Amazon</span>
                <span className="font-semibold">
                  {formatMoney(shippingCost, market)}
                </span>
              </div>
            ) : null}

            {ppcCost > 0 ? (
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-2xl border border-neutral-200 px-4 py-3.5">
                <span className="text-neutral-700">PPC / ads cost</span>
                <span className="font-semibold">
                  {formatMoney(ppcCost, market)}
                </span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-2xl border border-neutral-200 px-4 py-3.5">
              <span className="text-neutral-700">Total costs (per unit)</span>
              <span className="font-semibold">
                {formatMoney(result.totalCosts, market)}
              </span>
            </div>
          </div>


          <div className="mt-6 rounded-3xl border border-orange-200 bg-orange-50 p-4 sm:p-5">
            <h3 className="text-lg font-bold text-neutral-900">
              Smart Starting Price
            </h3>
            <p className="mt-1 text-sm text-neutral-600">
              Three smart prices for your product, using your costs above.
              Start low to make space in the market, then raise your price as
              reviews and trust grow.
            </p>
            <div className="mt-4 space-y-3">
              {smartPrices.map((item) => (
                <button
                  type="button"
                  key={item.name}
                  onClick={() => {
                    if ("price" in item && item.price) {
                      setSellingPriceInput(item.price.toFixed(2));
                    }
                  }}
                  className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-4 text-left transition hover:border-orange-400 hover:shadow-sm"
                  title="Tap to use this price in the calculator"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                    <span className="font-semibold text-neutral-800">
                      {item.name}
                    </span>
                    <span className="text-lg font-bold text-orange-700">
                      {"price" in item && item.price
                        ? formatMoney(item.price, market)
                        : "Add product cost"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-neutral-600">{item.note}</p>
                  {"profit" in item && item.profit !== undefined ? (
                    <p className="mt-1 text-xs text-neutral-500">
                      Profit at this price: {formatMoney(item.profit, market)}{" "}
                      per unit
                    </p>
                  ) : null}
                  <p className="mt-2 text-xs font-semibold text-orange-700">
                    Tap this card to use this price ↑
                  </p>
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-neutral-500">
              Prices use the same verified Amazon fees as the calculator
              above, including fee changes at price thresholds. VAT, storage
              and returns are not included.
            </p>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-neutral-500">
            Referral fee minimum is {market} 1.00 (no minimum for UAE
            Grocery and Pet Products). Some categories change referral %
            above a price threshold (for example 8% up to {market} 50, then
            15%), and UAE FBA fees have a higher column above AED 50 since
            1 December 2026, so your proceeds can drop when the price
            crosses a threshold — that is Amazon&apos;s rule, not a bug.
            Fees checked 10 December 2026 against Amazon&apos;s official
            pricing pages (sell.amazon.ae/pricing and
            sell.amazon.sa/en/pricing), excluding VAT. VAT, storage and
            returns are not included; always confirm final fees in Seller
            Central.
          </p>
        </div>
      </div>
    </section>
  );
}