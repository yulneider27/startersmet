import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar5() {
  const { title, timeLimitSeconds, questions } = grammarContent[5];
  return <GrammarTestBase testNumber={5} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
