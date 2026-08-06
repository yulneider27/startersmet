import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking14() {
  const { theme, questions } = speakingContent[14];
  return <SpeakingTestBase testNumber={14} theme={theme} questions={questions} />;
}
