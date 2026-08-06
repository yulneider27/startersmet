import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking15() {
  const { theme, questions } = speakingContent[15];
  return <SpeakingTestBase testNumber={15} theme={theme} questions={questions} />;
}
