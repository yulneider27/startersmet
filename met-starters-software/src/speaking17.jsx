import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking17() {
  const { theme, questions } = speakingContent[17];
  return <SpeakingTestBase testNumber={17} theme={theme} questions={questions} />;
}
