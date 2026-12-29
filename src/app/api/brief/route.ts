
import { NextResponse } from "next/server";
import { sources } from "@/data/sources";
import { opportunities } from "@/data/opportunities";
import { defaultWeights, rankOpportunities } from "@/lib/scoring";


export async function POST() {
  try {
    const rankings = rankOpportunities(defaultWeights);

    const research = sources.map((source) => ({
      id: source.id,
      company: source.company,
      evidence: source.summary,
      interpretation: source.implication,
      url: source.url,
    }));

    const prompt = `
You are a strategic research assistant preparing
a concise decision memo for a startup founder.

Analyze the supplied evidence and growth hypotheses.

RESEARCH EVIDENCE:
${JSON.stringify(research, null, 2)}

GROWTH HYPOTHESES:
${JSON.stringify(opportunities, null, 2)}

ILLUSTRATIVE ANALYST RANKINGS:
${JSON.stringify(rankings, null, 2)}

The rankings are subjective judgments, not validated
market measurements.

Write a concise executive brief using these headings:

RECOMMENDATION
EVIDENCE
KEY RISKS
30-DAY VALIDATION PLAN
WHAT WOULD CHANGE THE RECOMMENDATION

Rules:
- Use only the supplied evidence.
- Cite supporting source IDs in square brackets.
- Distinguish evidence from inference.
- Do not invent customer interviews or financial data.
- Do not treat hypotheses as established facts.
- Acknowledge missing information.
- Recommend specific, measurable next steps.
- Keep the response under 500 words.
`;

    const response = await fetch(
      "http://127.0.0.1:11434/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "qwen2.5:1.5b",
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
          stream: false,
          options: {
            temperature: 0.2,
            num_ctx: 8192,
            num_predict: 1000,
          },
        }),
        signal: AbortSignal.timeout(120000),
      }
    );

    if (!response.ok) {
      throw new Error(
        `Ollama returned status ${response.status}`
      );
    }

    const data = await response.json();
    const brief = data.message?.content;

    if (typeof brief !== "string" || !brief.trim()) {
      throw new Error("The model returned an empty response.");
    }

    return NextResponse.json({
      success: true,
      brief,
      model: "qwen2.5:1.5b",
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Executive brief generation failed:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          "Local AI generation is unavailable. Ensure Ollama is running and the required model is installed.",
      },
      { status: 503 }
    );
  }
}
