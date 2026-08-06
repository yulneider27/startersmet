import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar1() {
  const { title, timeLimitSeconds, questions } = grammarContent[1];
  return <GrammarTestBase testNumber={1} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
