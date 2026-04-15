"use client";
import React, { useEffect, useState } from "react";
import Dashboard from "@/components/Dashboard";
import { useRouter } from "next/navigation";

export default function PreviewPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("resume_result");
    if (stored) {
      try {
        setData(JSON.parse(stored));
      } catch (e) {}
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "4rem 0" }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container" style={{ padding: "4rem 1.5rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>No Resume Data Found</h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>
          You haven't generated a resume yet. Go back to the Forms page to get started with the AI agents.
        </p>
        <button className="btn btn-primary" onClick={() => router.push("/")}>
          Go to Forms
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem 0" }}>
      <div className="container no-print" style={{ marginBottom: "1rem" }}>
        <h1 style={{ fontSize: "2rem" }}>Resume Preview</h1>
        <p style={{ color: "var(--text-secondary)" }}>Review your latest AI-generated resume and Match Score.</p>
      </div>
      <Dashboard data={data} onRestart={() => router.push("/")} />
    </div>
  );
}
