import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking9() {
  const { theme, questions } = speakingContent[9];
  return <SpeakingTestBase testNumber={9} theme={theme} questions={questions} />;
}
