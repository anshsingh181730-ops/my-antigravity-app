import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Smart Resume Builder | AI-Powered Tailored Resumes",
  description: "Maximize your job match score with our AI-powered resume builder.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body>
        <nav style={{ padding: "1.5rem", borderBottom: "1px solid var(--glass-border)", background: "rgba(15, 17, 26, 0.8)", backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 50 }}>
          <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: "1.5rem", fontWeight: "bold", letterSpacing: "-1px" }}>
              <span className="text-gradient">Smart</span> Resume
            </div>
            <div>
              <a href="/" style={{ marginRight: "1.5rem", color: "var(--text-secondary)", fontWeight: 500 }}>Forms</a>
              <a href="/preview" style={{ color: "var(--text-secondary)", fontWeight: 500 }}>Preview</a>
            </div>
          </div>
        </nav>
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
