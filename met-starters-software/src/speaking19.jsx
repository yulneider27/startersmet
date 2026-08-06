import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking19() {
  const { theme, questions } = speakingContent[19];
  return <SpeakingTestBase testNumber={19} theme={theme} questions={questions} />;
}
