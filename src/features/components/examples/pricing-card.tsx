"use client";
import { useState } from "react";
export default function PricingCard({ plan = "Pro" }: { plan?: string } = {}) {
  const [annual, set] = useState(true);
  return (
    <article className="pricing-card-ui">
      <style>
        {`.pricing-card-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .pricing-card-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .pricing-card-ui button{cursor:pointer}
 .pricing-card-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .pricing-card-ui{border:1px solid #9777d599; border-radius:20px; padding:24px; max-width:320px; background:linear-gradient(130deg,#9256ff30,transparent)}
.pricing-card-ui header{display:flex; justify-content:space-between; align-items:center; font-size:19px}
.pricing-card-ui button{font-size:13px; border-radius:22px}
.pricing-card-ui b{font-size:36px}
.pricing-card-ui hr{margin:16px 0; opacity:.3}
.pricing-card-ui p{margin:10px 0}
`}
      </style>
      <header>
        <strong>{plan}</strong>
        <button aria-pressed={annual} onClick={() => set(!annual)}>
          {annual ? "Yearly · −20%" : "Monthly"}
        </button>
      </header>
      <p>
        <b>${annual ? 16 : 20}</b> / month
      </p>
      ✓ Unlimited projects
      <br />✓ Priority support
      <hr />
      Billed {annual ? "$192 yearly" : "$20 monthly"}
    </article>
  );
}
