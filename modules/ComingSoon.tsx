"use client";
import { useEffect, useState, useRef } from "react";

type TimeLeft = {
  d: string;
  h: string;
  m: string;
  s: string;
};

type Feature = {
  icon: string;
  label: string;
};

const FEATURES: Feature[] = [
  { icon: "🚀", label: "Express Delivery" },
  { icon: "🍔", label: "Food & Snacks" },
  { icon: "🍷", label: "Liquor Selection" },
  { icon: "🕛", label: "24/7 Service" },
  { icon: "📍", label: "Live Tracking" },
  { icon: "💳", label: "Easy Payments" },
];

const ICONS: string[] = [
  "🍕",
  "🍔",
  "🍺",
  "🍷",
  "🥃",
  "🍟",
  "🛵",
  "🍾",
  "🥂",
  "🌮",
  "🍜",
  "🧃",
];

const LAUNCH_DATE: Date = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function getTimeLeft(): TimeLeft {
  const diff = LAUNCH_DATE.getTime() - new Date().getTime();

  if (diff <= 0) {
    return { d: "00", h: "00", m: "00", s: "00" };
  }

  return {
    d: pad(Math.floor(diff / 86400000)),
    h: pad(Math.floor((diff % 86400000) / 3600000)),
    m: pad(Math.floor((diff % 3600000) / 60000)),
    s: pad(Math.floor((diff % 60000) / 1000)),
  };
}

export const ComingSoon = () => {
  const [time, setTime] = useState<TimeLeft>(getTimeLeft());
  const [email, setEmail] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);

  const floaterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id: NodeJS.Timeout = setInterval(() => {
      setTime(getTimeLeft());
    }, 1000);

    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!floaterRef.current) return;

    const container = floaterRef.current;

    for (let i = 0; i < 16; i++) {
      const el: HTMLDivElement = document.createElement("div");
      el.textContent = ICONS[Math.floor(Math.random() * ICONS.length)];

      el.style.cssText = `
        position:absolute;
        left:${Math.random() * 100}vw;
        font-size:${14 + Math.random() * 14}px;
        opacity:0.06;
        animation:spFloat ${14 + Math.random() * 16}s linear ${
          Math.random() * 18
        }s infinite;
        pointer-events:none;
      `;

      container.appendChild(el);
    }
  }, []);

  function handleNotify(): void {
    if (!email || !email.includes("@")) {
      setEmailError(true);
      setTimeout(() => setEmailError(false), 1500);
      return;
    }

    setSubmitted(true);
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Bebas+Neue&family=Poppins:wght@300;400;600;700&display=swap');
        @keyframes spFloat {
          0%   { transform: translateY(105vh) rotate(0deg);   opacity: 0; }
          10%  { opacity: 0.06; }
          90%  { opacity: 0.06; }
          100% { transform: translateY(-10vh) rotate(360deg); opacity: 0; }
        }
        @keyframes spSpin { to { transform: rotate(360deg); } }
        @keyframes spPulse {
          0%, 100% { transform: scale(1);   opacity: 1; }
          50%       { transform: scale(1.6); opacity: 0.4; }
        }
        @keyframes spRide {
          from { transform: translateX(-100px); opacity: 0; }
          to   { transform: translateX(0);      opacity: 1; }
        }
        .sp-logo-text {
          font-family: 'Pacifico', cursive;
          background: linear-gradient(135deg, #F5C842 0%, #FF6B2B 55%, #E8470A 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .sp-ring {
          background: conic-gradient(#E8470A 0deg, #F5C842 120deg, #C0392B 240deg, #E8470A 360deg);
          animation: spSpin 8s linear infinite;
        }
        .sp-dot { animation: spPulse 1.5s ease-in-out infinite; }
        .sp-scooter { animation: spRide 1.3s cubic-bezier(.22, 1.2, .36, 1) both 0.3s; }
        .sp-feat:hover {
          border-color: rgba(232,71,10,0.4) !important;
          background: rgba(232,71,10,0.09) !important;
          color: #FDF5E6 !important;
        }
        .sp-soc:hover {
          background: #E8470A !important;
          border-color: #E8470A !important;
          color: #fff !important;
          transform: translateY(-3px);
        }
        .sp-notify-btn:hover { filter: brightness(1.15); }
        .sp-form-wrap:focus-within {
          border-color: #E8470A !important;
          box-shadow: 0 0 22px rgba(232,71,10,0.2);
        }
      `}</style>

      <div
        style={{
          background: "#0f0a05",
          minHeight: "100vh",
          fontFamily: "'Poppins', sans-serif",
          color: "#FDF5E6",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "32px 20px 40px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background radial glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 0,
            background: `
              radial-gradient(ellipse 80% 50% at 50% 100%, rgba(232,71,10,.28) 0%, transparent 70%),
              radial-gradient(ellipse 50% 30% at 15% 10%, rgba(245,200,66,.07) 0%, transparent 60%)
            `,
          }}
        />

        {/* Grid overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 0,
            backgroundImage: `
              linear-gradient(rgba(232,71,10,.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(232,71,10,.05) 1px, transparent 1px)
            `,
            backgroundSize: "56px 56px",
          }}
        />

        {/* Floating icons */}
        <div
          ref={floaterRef}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            pointerEvents: "none",
            overflow: "hidden",
          }}
        />

        {/* Main content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxWidth: 580,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              border: "1px solid rgba(232,71,10,.45)",
              borderRadius: 100,
              padding: "5px 16px",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: ".15em",
              textTransform: "uppercase",
              color: "#F5C842",
              marginBottom: 22,
              background: "rgba(232,71,10,.12)",
            }}
          >
            <span
              className="sp-dot"
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#E8470A",
                display: "inline-block",
              }}
            />
            Launching Soon
          </div>

          {/* 24H spinning ring */}
          <div style={{ marginBottom: 16 }}>
            <div
              className="sp-ring"
              style={{
                width: 58,
                height: 58,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: "50%",
                  background: "#0f0a05",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Bebas Neue', cursive",
                  fontSize: 14,
                  letterSpacing: ".05em",
                  color: "#F5C842",
                }}
              >
                24H
              </div>
            </div>
          </div>

          {/* Logo */}
          <div
            className="sp-logo-text"
            style={{ fontSize: "clamp(3.8rem, 13vw, 7.5rem)", lineHeight: 1 }}
          >
            Sapana
          </div>
          <div
            style={{
              fontFamily: "'Bebas Neue', cursive",
              fontSize: "clamp(1.3rem, 4.5vw, 2rem)",
              letterSpacing: ".4em",
              opacity: 0.9,
              marginTop: 2,
            }}
          >
            Store
          </div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 300,
              letterSpacing: ".12em",
              color: "rgba(253,245,230,.45)",
              textTransform: "uppercase",
              marginTop: 6,
              marginBottom: 28,
            }}
          >
            Liquor &amp; Food Delivery · Right to Your Door
          </div>

          {/* Scooter */}
          <div
            className="sp-scooter"
            style={{
              fontSize: "2.4rem",
              marginBottom: 10,
              display: "inline-block",
            }}
          >
            🛵
          </div>
          <div
            style={{
              width: 200,
              height: 2,
              background:
                "linear-gradient(90deg,transparent,#E8470A,transparent)",
              borderRadius: 2,
              margin: "0 auto 32px",
            }}
          />

          {/* Countdown */}
          <div
            style={{
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: ".2em",
              textTransform: "uppercase",
              color: "#F5C842",
              marginBottom: 12,
            }}
          >
            We launch in
          </div>
          <div
            style={{
              display: "flex",
              gap: 12,
              justifyContent: "center",
              marginBottom: 36,
            }}
          >
            {[
              ["d", "Days"],
              ["h", "Hours"],
              ["m", "Mins"],
              ["s", "Secs"],
            ].map(([key, unit]) => (
              <div
                key={key}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  background: "rgba(255,255,255,.04)",
                  border: "1px solid rgba(232,71,10,.25)",
                  borderRadius: 10,
                  padding: "14px 16px",
                  minWidth: 66,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 1,
                    background:
                      "linear-gradient(90deg,transparent,#E8470A,transparent)",
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Bebas Neue', cursive",
                    fontSize: "2.5rem",
                    lineHeight: 1,
                    color: "#F5C842",
                  }}
                >
                  {time[key]}
                </span>
                <span
                  style={{
                    fontSize: 9,
                    letterSpacing: ".15em",
                    textTransform: "uppercase",
                    color: "rgba(253,245,230,.38)",
                    marginTop: 3,
                  }}
                >
                  {unit}
                </span>
              </div>
            ))}
          </div>

          {/* Notify form */}
          <div style={{ width: "100%", maxWidth: 440, marginBottom: 36 }}>
            <div
              style={{
                fontSize: 11,
                letterSpacing: ".1em",
                color: "rgba(253,245,230,.45)",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Be the first to know when we go live
            </div>
            {!submitted ? (
              <div
                className="sp-form-wrap"
                style={{
                  display: "flex",
                  borderRadius: 10,
                  overflow: "hidden",
                  border: `1px solid ${emailError ? "#C0392B" : "rgba(232,71,10,.3)"}`,
                  background: "rgba(255,255,255,.04)",
                  transition: "border-color .3s",
                }}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address…"
                  style={{
                    flex: 1,
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    padding: "13px 16px",
                    color: "#FDF5E6",
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: 13,
                  }}
                />
                <button
                  className="sp-notify-btn"
                  onClick={handleNotify}
                  style={{
                    background: "linear-gradient(135deg,#E8470A,#C0392B)",
                    border: "none",
                    padding: "13px 20px",
                    color: "#fff",
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 600,
                    fontSize: 12,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    transition: "filter .2s",
                  }}
                >
                  Notify Me 🔔
                </button>
              </div>
            ) : (
              <div style={{ fontSize: 13, color: "#F5C842", marginTop: 6 }}>
                🎉 You're on the list! We'll ping you at launch.
              </div>
            )}
          </div>

          {/* Features */}
          <div
            style={{
              display: "flex",
              gap: 9,
              flexWrap: "wrap",
              justifyContent: "center",
              marginBottom: 32,
            }}
          >
            {FEATURES.map(({ icon, label }) => (
              <div
                key={label}
                className="sp-feat"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  background: "rgba(255,255,255,.04)",
                  border: "1px solid rgba(255,255,255,.07)",
                  borderRadius: 100,
                  padding: "7px 14px",
                  fontSize: 12,
                  fontWeight: 500,
                  color: "rgba(253,245,230,.65)",
                  cursor: "default",
                  transition: "border-color .25s, background .25s, color .25s",
                }}
              >
                <span style={{ fontSize: 14 }}>{icon}</span>
                {label}
              </div>
            ))}
          </div>

          {/* Social */}
          <div
            style={{
              display: "flex",
              gap: 12,
              justifyContent: "center",
              marginBottom: 28,
            }}
          >
            {["f", "ig", "wa", "𝕏"].map((s) => (
              <div
                key={s}
                className="sp-soc"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 9,
                  background: "rgba(255,255,255,.05)",
                  border: "1px solid rgba(255,255,255,.1)",
                  color: "rgba(253,245,230,.45)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Bebas Neue', cursive",
                  fontSize: 14,
                  cursor: "pointer",
                  transition: "all .25s",
                }}
              >
                {s}
              </div>
            ))}
          </div>

          {/* Footer */}
          <div
            style={{
              fontSize: 10,
              color: "rgba(253,245,230,.18)",
              letterSpacing: ".08em",
            }}
          >
            © 2026 Sapana Store · All rights reserved · Delivering Happiness
          </div>
        </div>
      </div>
    </>
  );
};
