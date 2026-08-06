import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking3() {
  const { theme, questions } = speakingContent[3];
  return <SpeakingTestBase testNumber={3} theme={theme} questions={questions} />;
}
