import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar12() {
  const { title, timeLimitSeconds, questions } = grammarContent[12];
  return <GrammarTestBase testNumber={12} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
