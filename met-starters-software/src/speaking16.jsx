import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking16() {
  const { theme, questions } = speakingContent[16];
  return <SpeakingTestBase testNumber={16} theme={theme} questions={questions} />;
}
