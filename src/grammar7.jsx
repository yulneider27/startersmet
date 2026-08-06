import GrammarTestBase from "./GrammarTestBase";
import grammarContent from "./grammarContent";

export default function Grammar7() {
  const { title, timeLimitSeconds, questions } = grammarContent[7];
  return <GrammarTestBase testNumber={7} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
