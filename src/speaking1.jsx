import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking1() {
  const { theme, questions } = speakingContent[1];
  return <SpeakingTestBase testNumber={1} theme={theme} questions={questions} />;
}
