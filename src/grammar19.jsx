import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar19() {
  const { title, timeLimitSeconds, questions } = grammarContent[19];
  return <GrammarTestBase testNumber={19} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
