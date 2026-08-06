import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar18() {
  const { title, timeLimitSeconds, questions } = grammarContent[18];
  return <GrammarTestBase testNumber={18} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
