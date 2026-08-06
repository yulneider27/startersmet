import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar15() {
  const { title, timeLimitSeconds, questions } = grammarContent[15];
  return <GrammarTestBase testNumber={15} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
