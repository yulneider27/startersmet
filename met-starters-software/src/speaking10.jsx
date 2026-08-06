import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking10() {
  const { theme, questions } = speakingContent[10];
  return <SpeakingTestBase testNumber={10} theme={theme} questions={questions} />;
}
