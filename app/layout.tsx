import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Talent Enhancer",
  description: "Responsive learning management platform for web and mobile"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const isLive = typeof window !== "undefined" && window.location.search.includes("live=true");

  return (
    <html lang="en">
      <body>
        <style>{`
          .top-header {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 60px;
            background: #0f172a;
            color: white;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 15px;
            z-index: 1000;
          }

          .live-btn {
            background: #2563eb;
            color: white;
            padding: 6px 14px;
            border-radius: 8px;
            border: none;
            cursor: pointer;
            font-weight: bold;
          }

          .whatsapp-btn {
            background: #25D366;
            color: white;
            padding: 6px 14px;
            border-radius: 8px;
            border: none;
            cursor: pointer;
            font-weight: bold;
          }

          .page-content {
            margin-top: 60px;
          }

          @keyframes liveBlink {
            0% { background: red; color: white; }
            50% { background: yellow; color: black; }
            100% { background: red; color: white; }
          }
        `}</style>

        <div className="top-header">
          <div style={{ fontWeight: "bold" }}>
            Talent Enhancer
          </div>

          <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
            <a href="/login" style={{ textDecoration: "none" }}>
              <button
                className="live-btn"
                style={isLive ? { animation: "liveBlink 1s infinite" } : {}}
              >
                📡 Live Classes
              </button>
            </a>
          </div>

          <div>
            <a href="https://wa.me/919438020927" target="_blank" rel="noopener noreferrer">
              <button className="whatsapp-btn">
                💬 WhatsApp
              </button>
            </a>
          </div>
        </div>

        <div className="page-content">
          {children}
        </div>
      </body>
    </html>
  );
}