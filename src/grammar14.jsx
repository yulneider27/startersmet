import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar14() {
  const { title, timeLimitSeconds, questions } = grammarContent[14];
  return <GrammarTestBase testNumber={14} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
