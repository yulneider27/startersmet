import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking7() {
  const { theme, questions } = speakingContent[7];
  return <SpeakingTestBase testNumber={7} theme={theme} questions={questions} />;
}
