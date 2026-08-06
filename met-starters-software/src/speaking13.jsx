import SpeakingTestBase from "./SpeakingTestBase";
import speakingContent from "./speakingContent";

export default function Speaking13() {
  const { theme, questions } = speakingContent[13];
  return <SpeakingTestBase testNumber={13} theme={theme} questions={questions} />;
}
