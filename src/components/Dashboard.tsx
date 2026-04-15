"use client";
import React from "react";

export default function Dashboard({ data, onRestart }: { data: any, onRestart: () => void }) {
  if (!data) return null;

  return (
    <div className="container" style={{ margin: "2rem auto", display: "flex", flexDirection: "column", gap: "2rem" }}>
      {/* Action Bar */}
      <div className="no-print" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button className="btn btn-secondary" onClick={onRestart}>&larr; Refine Inputs</button>
        <button className="btn btn-primary" onClick={() => window.print()}>Save as PDF</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2rem" }} className="dashboard-grid">
        
        {/* Left Column: Agents Analysis */}
        <div className="no-print" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          
          <div className="glass-card">
            <h3 style={{ marginBottom: "1rem" }} className="text-gradient">Match Score</h3>
            <div style={{ fontSize: "4rem", fontWeight: "bold", lineHeight: 1 }}>
              {data.score?.total || 0}<span style={{ fontSize: "1.5rem", color: "var(--text-muted)" }}>/100</span>
            </div>
            
            <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.9rem" }}>
              <h4>Score Breakdown</h4>
              <p>▹ Tech Skills: {data.score?.breakdown?.technical}</p>
              <p>▹ Soft Skills: {data.score?.breakdown?.soft}</p>
              <p>▹ Keywords: {data.score?.breakdown?.keywords}</p>
              <p>▹ Experience: {data.score?.breakdown?.experience}</p>
            </div>
          </div>

          <div className="glass-card">
            <h3 style={{ marginBottom: "1rem", color: "var(--warning)" }}>Intelligent Gap Advisor</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {data.recommendations?.map((rec: any, idx: number) => (
                <div key={idx} style={{ padding: "0.75rem", background: "rgba(245, 158, 11, 0.1)", borderLeft: "3px solid var(--warning)", borderRadius: "var(--radius-sm)" }}>
                  <div style={{ fontWeight: "bold", display: "flex", justifyContent: "space-between" }}>
                    <span>{rec.skill}</span>
                    <span style={{ color: "var(--success)" }}>{rec.impact}</span>
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                    Priority: <strong style={{ textTransform: "capitalize" }}>{rec.priority}</strong> &mdash; {rec.reason}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>

        {/* Right Column: Optimized Resume Document */}
        <div className="printable-resume glass-card" style={{ background: "#fff", color: "#000", fontFamily: "Arial, sans-serif" }}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h1 style={{ fontSize: "2rem", marginBottom: "0.25rem", color: "#000" }}>Your Name Here</h1>
            <p style={{ color: "#444" }}>your.email@example.com | +1 234 567 8900 | linkedin.com/in/yourprofile</p>
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <h2 style={{ fontSize: "1.2rem", borderBottom: "1px solid #ccc", paddingBottom: "0.5rem", marginBottom: "0.5rem", color: "#000" }}>PROFESSIONAL SUMMARY</h2>
            <p style={{ lineHeight: "1.6" }}>{data.optimizedResume?.summary}</p>
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <h2 style={{ fontSize: "1.2rem", borderBottom: "1px solid #ccc", paddingBottom: "0.5rem", marginBottom: "0.5rem", color: "#000" }}>TECHNICAL SKILLS</h2>
            <p><strong>Programming/Technical:</strong> {data.skills?.technical?.join(", ")}</p>
            <p><strong>Tools & Frameworks:</strong> {data.skills?.tools?.join(", ")}</p>
            <p><strong>Soft Skills:</strong> {data.skills?.soft?.join(", ")}</p>
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <h2 style={{ fontSize: "1.2rem", borderBottom: "1px solid #ccc", paddingBottom: "0.5rem", marginBottom: "0.5rem", color: "#000" }}>EXPERIENCE</h2>
            <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.6" }}>
              {data.optimizedResume?.experience}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
