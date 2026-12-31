"use client";
import { useState } from "react";
export default function ProfileCard({
  title = "Maya Stone",
}: { title?: string } = {}) {
  const [follow, set] = useState(false);
  return (
    <section className="profile-card-ui">
      <style>
        {`.profile-card-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .profile-card-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .profile-card-ui button{cursor:pointer}
 .profile-card-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .profile-card-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.profile-card-ui strong{font-size:18px}
.profile-card-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.profile-card-ui label{display:grid; gap:6px}
.profile-card-ui input{accent-color:#9059ec}
.profile-card-ui button[aria-pressed=true]{background:#7034c9; color:white}
.profile-card-ui option{color:#222; background:white}
.profile-card-ui button:disabled{opacity:.5}
.profile-card-ui output{font-size:18px; font-weight:600}
.profile-card-ui{text-align:center}
.profile-card-ui b{grid-row:1; margin:auto; background:linear-gradient(120deg,#763ee4,#ec72b1); color:white; width:76px; line-height:76px; border-radius:50%; font-size:26px}
`}
      </style>
      <strong>{title}</strong>
      <b>MS</b>
      <span>Product designer · London</span>
      <output>{follow ? 129 : 128} followers</output>
      <button className="accent" onClick={() => set(!follow)}>
        {follow ? "Unfollow" : "Follow"}
      </button>
    </section>
  );
}
