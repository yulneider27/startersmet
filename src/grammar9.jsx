import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar9() {
  const { title, timeLimitSeconds, questions } = grammarContent[9];
  return <GrammarTestBase testNumber={9} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
