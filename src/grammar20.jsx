import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar20() {
  const { title, timeLimitSeconds, questions } = grammarContent[20];
  return <GrammarTestBase testNumber={20} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
