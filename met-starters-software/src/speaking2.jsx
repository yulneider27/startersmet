import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking2() {
  const { theme, questions } = speakingContent[2];
  return <SpeakingTestBase testNumber={2} theme={theme} questions={questions} />;
}
