import { supabase } from "../supabaseClient";

/**
 * Saves one test attempt to `test_results`. Called once per attempt, right
 * after the score (if any) is known. Never throws — a failed save only logs
 * to the console so the student is never blocked by a save error.
 * See MET Starters master doc §7.1 / §7.2.
 *
 * For Speaking (no AI scoring — see §9.2), call this with scoreRaw/scoreTotal
 * left null to log completion only, once it's decided whether Speaking
 * participates in "My Progress" at all (§7.5, still open).
 */
export default async function saveTestResult({
  module,
  testNumber,
  contentVersion = null,
  scoreRaw = null,
  scoreTotal = null,
  percentage = null,
  cefrLevel = null,
  questionDetails = null,
  durationSeconds = null,
}) {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user?.email) {
      console.warn("saveTestResult: no authenticated user, skipping save.");
      return;
    }

    const { error } = await supabase.from("test_results").insert({
      email: user.email,
      module,
      test_number: testNumber,
      content_version: contentVersion,
      score_raw: scoreRaw,
      score_total: scoreTotal,
      percentage,
      cefr_level: cefrLevel,
      question_details: questionDetails,
      duration_seconds: durationSeconds,
      completed_at: new Date().toISOString(),
    });

    if (error) {
      console.error("saveTestResult failed:", error);
    }
  } catch (err) {
    console.error("saveTestResult failed:", err);
  }
}
