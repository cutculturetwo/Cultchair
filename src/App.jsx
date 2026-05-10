import { useState, useEffect, useRef } from "react";

const SUPABASE_URL = "https://courahheblgldlqglbtd.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvdXJhaGhlYmxnbGRscWdsYnRkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0MTUwODUsImV4cCI6MjA5Mzk5MTA4NX0.iIFh8ihfi-Lql5ackQoc3MQ0VRlCC0rk8-vMv40Wu4I";
const STRIPE_PK = "pk_live_51SreHiCScXAqNVaYXOeSnjnIX13PBCjDT4FuyM77N70hRymy3OwyNmD93XaidmNFqYF3KMOqEPwa5dYPqxEugKmR00p405vYOW";

const T = {
  green: "#1E4D2B", greenLight: "#2A6B3C", greenPale: "#EAF2EC",
  white: "#FFFFFF", offWhite: "#F5F5F2", black: "#0D0D0D", darkCard: "#141414",
  gray: "#6B7272", grayLight: "#E4E4E0", grayLighter: "#F0F0EC",
  red: "#C0392B", redPale: "#FDECEA", amber: "#B8860B",
};

export default function App() {
  const [state, setState] = useState("welcome");

  if (state === "welcome") return (
    <div style={{ minHeight: "100vh", background: T.green, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", textAlign: "center" }}>
      <div style={{ fontFamily: "sans-serif", fontWeight: "900", fontSize: "52px", color: T.white, letterSpacing: "-2px", lineHeight: 1 }}>
        BOOTH<span style={{ color: "#8FD9A8" }}>UP</span>
      </div>
      <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "16px", marginTop: "12px", marginBottom: "32px" }}>
        The marketplace for barbers
      </p>
      <button onClick={() => setState("main")} style={{ background: T.white, color: T.green, border: "none", borderRadius: "10px", padding: "14px 32px", fontSize: "16px", fontWeight: "700", cursor: "pointer" }}>
        Enter App
      </button>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: T.offWhite, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "sans-serif", fontWeight: "900", fontSize: "32px", color: T.green }}>
        BOOTH<span style={{ color: T.black }}>UP</span>
        <p style={{ fontSize: "16px", fontWeight: "400", color: T.gray, marginTop: "8px" }}>App loading...</p>
      </div>
    </div>
  );
}
