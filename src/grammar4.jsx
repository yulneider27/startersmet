import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar4() {
  const { title, timeLimitSeconds, questions } = grammarContent[4];
  return <GrammarTestBase testNumber={4} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
