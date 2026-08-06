import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar16() {
  const { title, timeLimitSeconds, questions } = grammarContent[16];
  return <GrammarTestBase testNumber={16} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
