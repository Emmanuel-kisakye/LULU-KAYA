"use client";

import { useState } from "react";
import siteData from "../site-data.json";

const sizesWithCommission = siteData.sizes.map((size, index) => {
  const commission = siteData.commission[index];

  if (commission === undefined) {
    throw new Error(`Missing commission rate for the ${size.ml} ml bottle.`);
  }

  return { ...size, commission };
});

const formatUgx = (amount: number) => amount.toLocaleString("en-UG");

export default function CommissionCalculator() {
  const [selectedSize, setSelectedSize] = useState(sizesWithCommission[0].ml);
  const [bottleCount, setBottleCount] = useState("10");
  const selectedProduct = sizesWithCommission.find(({ ml }) => ml === selectedSize);

  if (!selectedProduct) {
    throw new Error(`Missing commission data for the ${selectedSize} ml bottle.`);
  }

  const parsedBottleCount = Number(bottleCount);
  const bottlesSold =
    Number.isSafeInteger(parsedBottleCount) && parsedBottleCount >= 0
      ? parsedBottleCount
      : 0;
  const monthlyCommission = selectedProduct.commission * bottlesSold;
  const monthlySales = selectedProduct.retail * bottlesSold;

  return (
    <section className="commission-calculator" aria-labelledby="commission-calculator-title">
      <div className="commission-calculator-inputs">
        <h2 id="commission-calculator-title">Work out your commission</h2>
        <div className="commission-calculator-fields">
          <label>
            Size
            <select
              value={selectedSize}
              onChange={(event) => setSelectedSize(Number(event.currentTarget.value))}
            >
              {sizesWithCommission.map(({ ml }) => (
                <option key={ml} value={ml}>{ml} ml</option>
              ))}
            </select>
          </label>
          <label>
            Bottles sold a month
            <input
              type="number"
              min="0"
              step="1"
              inputMode="numeric"
              value={bottleCount}
              onChange={(event) => setBottleCount(event.currentTarget.value)}
            />
          </label>
        </div>
      </div>
      <div className="commission-calculator-result" aria-live="polite">
        <p className="commission-calculator-label">Your commission this month</p>
        <output className="commission-calculator-total">
          UGX {formatUgx(monthlyCommission)}
        </output>
        <dl>
          <div>
            <dt>You earn per bottle</dt>
            <dd>UGX {formatUgx(selectedProduct.commission)}</dd>
          </div>
          <div>
            <dt>Customers pay</dt>
            <dd>UGX {formatUgx(monthlySales)}</dd>
          </div>
          <div>
            <dt>Bottles sold</dt>
            <dd>{formatUgx(bottlesSold)}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
