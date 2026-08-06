import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking6() {
  const { theme, questions } = speakingContent[6];
  return <SpeakingTestBase testNumber={6} theme={theme} questions={questions} />;
}
