import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar6() {
  const { title, timeLimitSeconds, questions } = grammarContent[6];
  return <GrammarTestBase testNumber={6} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
