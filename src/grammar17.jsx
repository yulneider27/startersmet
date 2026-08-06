import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar17() {
  const { title, timeLimitSeconds, questions } = grammarContent[17];
  return <GrammarTestBase testNumber={17} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
