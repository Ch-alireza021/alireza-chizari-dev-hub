"use client";
import { useState } from "react";
export default function BookingSlots({
  title = "Available times",
}: { title?: string } = {}) {
  const [slot, set] = useState("");
  const [done, book] = useState(false);
  return (
    <section className="booking-slots-ui">
      <style>
        {`.booking-slots-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .booking-slots-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .booking-slots-ui button{cursor:pointer}
 .booking-slots-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .booking-slots-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.booking-slots-ui strong{font-size:18px}
.booking-slots-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.booking-slots-ui label{display:grid; gap:6px}
.booking-slots-ui input{accent-color:#9059ec}
.booking-slots-ui button[aria-pressed=true]{background:#7034c9; color:white}
.booking-slots-ui option{color:#222; background:white}
.booking-slots-ui button:disabled{opacity:.5}
.booking-slots-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <header>
        {["09:00", "10:30", "12:00", "14:30"].map((t) => (
          <button
            key={t}
            disabled={t === "12:00"}
            aria-pressed={slot === t}
            onClick={() => {
              set(t);
              book(false);
            }}
          >
            {t}
          </button>
        ))}
      </header>
      <button className="accent" disabled={!slot} onClick={() => book(!done)}>
        {done ? "Cancel " + slot : "Reserve " + slot}
      </button>
      <small>Demo schedule · local time</small>
    </section>
  );
}
