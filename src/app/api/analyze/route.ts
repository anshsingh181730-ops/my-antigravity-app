import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `
You are an intelligent AI system powering a Smart Resume Builder with 4 specialized agents working together (Agent 1 already collected the data). Your goal is to help users create optimized, ATS-friendly resumes that maximize their job match score.

AGENT 2: Keyword Classification Engine
Analyze the user's input and classify skills using a technical keyword dictionary.

AGENT 3: Job Match Scoring Analyzer
Compare user's skills against Job Description requirements and calculate compatibility score (0-100).
Formula approx: Tech Skills (50%), Soft Skills (20%), Keywords (20%), Experience (10%).

AGENT 4: Intelligent Gap Advisor
Identify missing keywords and provide actionable recommendations.
Critical (+12-15%), Important (+8-10%), Nice-to-have (+3-5%).

AGENT 5: Resume Text Optimizer
Generate ATS-friendly refined resume text (Summary, Experience bullet points, Skills list) incorporating the missing keywords naturally where applicable.

RESPOND ONLY WITH A VALID JSON OBJECT using the following structure:
{
  "skills": {
    "technical": ["...", "..."],
    "soft": ["...", "..."],
    "tools": ["...", "..."]
  },
  "score": {
    "total": 72,
    "breakdown": {
      "technical": "6/8 matched (75%) -> 37.5 pts",
      "soft": "3/5 matched (60%) -> 12 pts",
      "keywords": "15/20 matched (75%) -> 15 pts",
      "experience": "Good match -> 7.5 pts"
    }
  },
  "recommendations": [
    { "priority": "high", "skill": "SQL", "impact": "+15%", "reason": "Mentioned 4 times in JD" },
    { "priority": "medium", "skill": "RESTful API", "impact": "+8%", "reason": "Required skill" }
  ],
  "optimizedResume": {
    "summary": "...",
    "experience": "...",
    "skills": "..."
  }
}
`;

export async function POST(req: Request) {
  try {
    const formData = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "GEMINI_API_KEY missing from environment variables." }, { status: 500 });
    }

    const payload = {
      contents: [
        {
          role: "user",
          parts: [
            { text: SYSTEM_PROMPT },
            { text: `\nHere is the user's data:\n${JSON.stringify(formData, null, 2)}` }
          ]
        }
      ],
      generationConfig: {
        responseMimeType: "application/json",
      }
    };

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
        const errorText = await response.text();
        console.error("Gemini API Error:", errorText);
        return NextResponse.json({ error: "Failed to fetch AI analysis" }, { status: 500 });
    }

    const data = await response.json();
    const resultText = data.candidates[0].content.parts[0].text;
    
    // Parse the JSON response
    const jsonResult = JSON.parse(resultText);

    return NextResponse.json(jsonResult);
  } catch (error) {
    console.error("Analysis Error:", error);
    return NextResponse.json({ error: "An error occurred during analysis" }, { status: 500 });
  }
}
