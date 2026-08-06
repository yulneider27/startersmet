import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking18() {
  const { theme, questions } = speakingContent[18];
  return <SpeakingTestBase testNumber={18} theme={theme} questions={questions} />;
}
