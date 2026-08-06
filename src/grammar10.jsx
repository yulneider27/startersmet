import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar10() {
  const { title, timeLimitSeconds, questions } = grammarContent[10];
  return <GrammarTestBase testNumber={10} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
