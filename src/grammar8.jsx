import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar8() {
  const { title, timeLimitSeconds, questions } = grammarContent[8];
  return <GrammarTestBase testNumber={8} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
