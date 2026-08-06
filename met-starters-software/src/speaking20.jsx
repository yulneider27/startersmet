import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking20() {
  const { theme, questions } = speakingContent[20];
  return <SpeakingTestBase testNumber={20} theme={theme} questions={questions} />;
}
