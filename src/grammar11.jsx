import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar11() {
  const { title, timeLimitSeconds, questions } = grammarContent[11];
  return <GrammarTestBase testNumber={11} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
