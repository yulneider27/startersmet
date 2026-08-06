import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar3() {
  const { title, timeLimitSeconds, questions } = grammarContent[3];
  return <GrammarTestBase testNumber={3} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
