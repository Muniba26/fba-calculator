"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export default function CalculatorPreview() {
  const [currency, setCurrency] = useState<"AED" | "SAR">("AED");
  const [sellingPrice, setSellingPrice] = useState<string>("129");
  const [productCost, setProductCost] = useState<string>("55");

  const result = useMemo(() => {
    const price = Number(sellingPrice);
    const cost = Number(productCost);

    if (!Number.isFinite(price) || !Number.isFinite(cost) || price <= 0) {
      return {
        valid: false,
        referralFee: 0,
        referralRate: 0,
        fbaEstimate: 0,
        profit: 0,
        margin: 0,
        roi: null,
      };
    }

    // Preview assumptions match the full calculator's defaults so both
    // tools agree: Health & Personal Care category, Standard parcel
    // ≤ 0.25 kg. Users pick their exact category/size in the full tool.
    const referralRate =
      currency === "SAR"
        ? price <= 50
          ? 0.085
          : 0.11
        : price <= 50
          ? 0.08
          : 0.15;
    const referralFee = Math.max(price * referralRate, 1);

    const fbaEstimate =
      price <= 25 ? 7.2 : currency === "AED" && price > 50 ? 10.2 : 9.2;

    const profit = price - cost - referralFee - fbaEstimate;
    const margin = (profit / price) * 100;
    const roi = cost > 0 ? (profit / cost) * 100 : null;

    return {
      valid: true,
      referralFee,
      referralRate,
      fbaEstimate,
      profit,
      margin,
      roi,
    };
  }, [sellingPrice, productCost, currency]);

  const fmt = (n: number) => {
    if (!Number.isFinite(n)) return "-";
    return `${n.toFixed(2)} ${currency}`;
  };

  return (
    <section className="py-8 sm:py-10">
      <div className="bg-white border border-orange-100 rounded-[1.75rem] p-5 sm:p-6 md:p-8 shadow-[0_12px_40px_rgba(249,115,22,0.08)]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Quick Profit Preview
            </h2>
            <p className="mt-2 text-gray-600 max-w-2xl">
              Enter a selling price and product cost to get a fast estimate. For
              accurate UAE/KSA fees and full breakdown, use the full calculator.
            </p>
          </div>

          <Link
            href="/calculator"
            className="inline-flex min-h-12 w-full items-center justify-center bg-orange-500 sm:w-auto text-white font-semibold px-6 py-3 rounded-full shadow-md shadow-orange-500/25 hover:bg-orange-600 transition"
          >
            Open Full Calculator
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Inputs */}
          <div className="border border-gray-100 bg-[#FFFBF5] rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold text-gray-900">Inputs</h3>

              <div className="flex items-center gap-2 text-sm">
                <button
                  onClick={() => setCurrency("AED")}
                  className={`min-h-11 px-4 py-2 rounded-full border font-semibold transition ${
                    currency === "AED"
                      ? "bg-orange-500 text-white border-orange-500"
                      : "bg-white text-gray-700 hover:bg-black/5"
                  }`}
                >
                  AED
                </button>
                <button
                  onClick={() => setCurrency("SAR")}
                  className={`min-h-11 px-4 py-2 rounded-full border font-semibold transition ${
                    currency === "SAR"
                      ? "bg-orange-500 text-white border-orange-500"
                      : "bg-white text-gray-700 hover:bg-black/5"
                  }`}
                >
                  SAR
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <div className="text-sm font-medium text-gray-800">
                  Selling price ({currency})
                </div>
                <input
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(e.target.value)}
                  inputMode="decimal"
                  className="mt-2 min-h-12 w-full border rounded-xl px-3.5 py-3 text-base outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-400"
                  placeholder={`e.g. 129 ${currency}`}
                />
              </label>

              <label className="block">
                <div className="text-sm font-medium text-gray-800">
                  Product cost ({currency})
                </div>
                <input
                  value={productCost}
                  onChange={(e) => setProductCost(e.target.value)}
                  inputMode="decimal"
                  className="mt-2 min-h-12 w-full border rounded-xl px-3.5 py-3 text-base outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-400"
                  placeholder={`e.g. 55 ${currency}`}
                />
              </label>
            </div>

            <div className="mt-4 text-xs text-gray-500">
              * Preview assumes Health &amp; Personal Care category and
              Standard parcel ≤ 0.25 kg, same as the full calculator defaults.
              Open the full calculator for your exact category and size.
            </div>
          </div>

          {/* Output */}
          <div className="border border-gray-100 bg-[#FFFBF5] rounded-2xl p-4 sm:p-5">
            <h3 className="font-semibold text-gray-900">Preview Result</h3>

            {!result.valid ? (
              <div className="mt-4 text-sm text-gray-600">
                Enter valid numbers to see the estimate.
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <Row
                  label={`Estimated referral fee (${(result.referralRate * 100).toFixed(1).replace(/\.0$/, "")}%)`}
                  value={fmt(result.referralFee)}
                />
                <Row label="Estimated FBA fee (Standard parcel ≤ 0.25 kg)" value={fmt(result.fbaEstimate)} />

                <div className="h-px bg-black/10 my-2" />

                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-gray-900">
                    Estimated profit
                  </div>
                  <div
                    className={`text-xl font-extrabold ${
                      result.profit >= 0 ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    {fmt(result.profit)}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-700">Estimated margin</div>
                  <div
                    className={`text-sm font-medium ${
                      result.margin >= 0 ? "text-gray-900" : "text-red-700"
                    }`}
                  >
                    {Number.isFinite(result.margin) ? result.margin.toFixed(1) : "-"}%
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-700">Estimated ROI</div>
                  <div
                    className={`text-sm font-medium ${
                      result.roi === null || result.roi >= 0
                        ? "text-gray-900"
                        : "text-red-700"
                    }`}
                  >
                    {result.roi === null
                      ? "add product cost"
                      : `${result.roi.toFixed(1)}%`}
                  </div>
                </div>

                <div className="mt-3 rounded-lg bg-black/5 border p-3 text-xs text-gray-700">
                  For your exact UAE/KSA category referral rules and
                  size/weight fee tiers — open the full calculator.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="text-sm text-gray-700">{label}</div>
      <div className="text-sm font-medium text-gray-900">{value}</div>
    </div>
  );
}