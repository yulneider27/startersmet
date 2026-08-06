import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking4() {
  const { theme, questions } = speakingContent[4];
  return <SpeakingTestBase testNumber={4} theme={theme} questions={questions} />;
}
