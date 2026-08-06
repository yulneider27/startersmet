import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar2() {
  const { title, timeLimitSeconds, questions } = grammarContent[2];
  return <GrammarTestBase testNumber={2} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
