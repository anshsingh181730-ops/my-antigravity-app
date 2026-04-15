import MultiStepForm from "@/components/MultiStepForm";

export default function Home() {
  return (
    <div className="container" style={{ padding: "4rem 1.5rem" }}>
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>
          Build an <span className="text-gradient">ATS-Friendly Resume</span> with AI
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "1.2rem", maxWidth: "600px", margin: "0 auto" }}>
          Maximize your job match score. Our 5 specialized AI agents work together to analyze the target job description and optimize your resume perfectly.
        </p>
      </div>

      <MultiStepForm />
    </div>
  );
}
