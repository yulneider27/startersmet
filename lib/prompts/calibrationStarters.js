// Score scale for MET Starters Writing (0-100 -> CEFR band).
// Starters content spans A1 through low-B1 (Grammar module already ships
// A2 and B1 blocks), so the band ceiling here is B1 — this is NOT MET's
// scale, built fresh per master doc §9.1.

const SCORE_BANDS = [
  { min: 0, max: 34, band: "A1", description: "Very basic phrases, frequent errors that block understanding, little task achievement." },
  { min: 35, max: 59, band: "A2", description: "Simple sentences on familiar topics, understandable despite noticeable grammar/vocabulary errors, answers the question." },
  { min: 60, max: 84, band: "B1", description: "Connected sentences with some complexity, opinions supported with reasons/examples, errors present but don't block meaning." },
  { min: 85, max: 100, band: "B1+", description: "Confident, well-organized responses for this level with a wider range of vocabulary and mostly accurate grammar." },
];

function bandForScore(score) {
  const found = SCORE_BANDS.find((b) => score >= b.min && score <= b.max);
  return found ? found.band : "A2";
}

module.exports = { SCORE_BANDS, bandForScore };
