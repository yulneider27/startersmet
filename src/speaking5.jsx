import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking5() {
  const { theme, questions } = speakingContent[5];
  return <SpeakingTestBase testNumber={5} theme={theme} questions={questions} />;
}
