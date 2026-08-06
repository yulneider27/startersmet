import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking8() {
  const { theme, questions } = speakingContent[8];
  return <SpeakingTestBase testNumber={8} theme={theme} questions={questions} />;
}
