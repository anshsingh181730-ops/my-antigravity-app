"use client";
import React, { useState } from "react";
import Dashboard from "./Dashboard";

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", linkedin: "",
    summary: "",
    experience: "",
    education: "",
    skills: "",
    projects: "",
    jobDescription: ""
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Failed to analyze resume");
      } else {
        setResult(data);
        if (typeof window !== "undefined") {
          localStorage.setItem("resume_result", JSON.stringify(data));
        }
      }
    } catch (err) {
      alert("Network error.");
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return <Dashboard data={result} onRestart={() => setResult(null)} />;
  }

  return (
    <div className="glass-card" style={{ maxWidth: "800px", margin: "3rem auto" }}>
      <div style={{ marginBottom: "2rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "0.5rem" }} className="text-gradient">
          Agent 1: Form Data Collector
        </h2>
        <p style={{ color: "var(--text-muted)" }}>Step {step} of 4</p>
        <div style={{ height: "4px", background: "var(--surface-hover)", borderRadius: "2px", marginTop: "1rem" }}>
          <div style={{ height: "100%", width: `${(step / 4) * 100}%`, background: "var(--primary)", borderRadius: "2px", transition: "width 0.3s ease" }}></div>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <div className="spinner"></div>
          <p style={{ marginTop: "1.5rem", color: "var(--text-secondary)" }}>Agents are analyzing your profile...</p>
        </div>
      ) : (
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", animation: "fadeIn 0.3s ease-in-out" }}>
            <h3>Personal Information</h3>
            <div>
              <label>Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required />
            </div>
            <div>
              <label>Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="johndoe@example.com" required />
            </div>
            <div>
              <label>Phone Number</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 234 567 8900" />
            </div>
            <div>
              <label>LinkedIn URL</label>
              <input type="url" name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="linkedin.com/in/johndoe" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", animation: "fadeIn 0.3s ease-in-out" }}>
            <h3>Professional Profile</h3>
            <div>
              <label>Professional Summary</label>
              <textarea name="summary" value={formData.summary} onChange={handleChange} rows={4} placeholder="A brief summary of your career and goals..."></textarea>
            </div>
            <div>
              <label>Work Experience</label>
              <textarea name="experience" value={formData.experience} onChange={handleChange} rows={6} placeholder="Company, Role, Duration, Key Responsibilities..."></textarea>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", animation: "fadeIn 0.3s ease-in-out" }}>
            <h3>Skills & Education</h3>
            <div>
              <label>Education</label>
              <textarea name="education" value={formData.education} onChange={handleChange} rows={3} placeholder="Degree, Institution, Graduation Year"></textarea>
            </div>
            <div>
              <label>Skills</label>
              <textarea name="skills" value={formData.skills} onChange={handleChange} rows={3} placeholder="List all technical and soft skills..."></textarea>
            </div>
            <div>
              <label>Key Projects (Optional)</label>
              <textarea name="projects" value={formData.projects} onChange={handleChange} rows={3} placeholder="Describe any notable projects..."></textarea>
            </div>
          </div>
        )}

        {step === 4 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", animation: "fadeIn 0.3s ease-in-out" }}>
            <h3>Job Description</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>Paste the full target job description. The AI will analyze this to identify gaps and score your resume.</p>
            <div>
              <label>Target Job Description</label>
              <textarea name="jobDescription" value={formData.jobDescription} onChange={handleChange} rows={8} placeholder="Paste the full job description text here..." required></textarea>
            </div>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem" }}>
          {step > 1 ? (
            <button type="button" className="btn btn-secondary" onClick={prevStep}>Back</button>
          ) : <div></div>}
          
          {step < 4 ? (
            <button type="button" className="btn btn-primary" onClick={nextStep}>Next step</button>
          ) : (
            <button type="submit" className="btn btn-primary" style={{ background: "var(--success)" }}>Analyze with AI Agents</button>
          )}
        </div>
      </form>
      )}
    </div>
  );
}
