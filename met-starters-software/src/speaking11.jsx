import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking11() {
  const { theme, questions } = speakingContent[11];
  return <SpeakingTestBase testNumber={11} theme={theme} questions={questions} />;
}
