import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar13() {
  const { title, timeLimitSeconds, questions } = grammarContent[13];
  return <GrammarTestBase testNumber={13} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
