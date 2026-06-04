// AFINN-based sentiment lexicon (subset)
const AFINN: Record<string, number> = {
  "amazing": 4, "awesome": 4, "excellent": 3, "fantastic": 4, "great": 3,
  "good": 3, "love": 3, "wonderful": 4, "brilliant": 4, "outstanding": 4,
  "incredible": 4, "remarkable": 3, "superb": 4, "perfect": 3, "best": 3,
  "beautiful": 3, "impressive": 3, "innovative": 3, "revolutionary": 3,
  "breakthrough": 3, "success": 3, "happy": 3, "exciting": 3, "hope": 2,
  "positive": 2, "benefit": 2, "improve": 2, "progress": 2, "advance": 2,
  "bad": -3, "terrible": -4, "awful": -4, "horrible": -4, "worst": -4,
  "hate": -3, "disappointing": -3, "failure": -3, "problem": -2, "issue": -2,
  "danger": -3, "threat": -3, "risk": -2, "concern": -2, "worry": -2,
  "crisis": -3, "disaster": -4, "catastrophe": -4, "devastating": -4,
  "alarming": -3, "frightening": -3, "corrupt": -3, "fraud": -3, "fake": -2,
  "misinformation": -3, "toxic": -3, "harmful": -3, "damage": -2, "fail": -2,
  "broken": -2, "wrong": -2, "error": -2, "bug": -1, "slow": -1, "weak": -2,
  "poor": -2, "difficult": -1, "hard": -1, "complicated": -1, "confusing": -1,
};

export function analyzeSentiment(text: string): {
  score: number;
  comparative: number;
  label: "positive" | "negative" | "neutral";
  tokens: string[];
} {
  const tokens = text.toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/).filter(Boolean);
  let totalScore = 0;
  let count = 0;

  for (const token of tokens) {
    if (AFINN[token] !== undefined) {
      totalScore += AFINN[token];
      count++;
    }
  }

  const comparative = tokens.length > 0 ? totalScore / tokens.length : 0;

  let label: "positive" | "negative" | "neutral";
  if (comparative > 0.05) label = "positive";
  else if (comparative < -0.05) label = "negative";
  else label = "neutral";

  return { score: totalScore, comparative, label, tokens };
}

export function getSubjectivity(text: string): number {
  const tokens = text.toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/).filter(Boolean);
  const subjectiveWords = new Set(Object.keys(AFINN));
  const subjectiveCount = tokens.filter(t => subjectiveWords.has(t)).length;
  return tokens.length > 0 ? subjectiveCount / tokens.length : 0;
}
