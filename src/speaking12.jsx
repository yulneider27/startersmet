import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking12() {
  const { theme, questions } = speakingContent[12];
  return <SpeakingTestBase testNumber={12} theme={theme} questions={questions} />;
}
