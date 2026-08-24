import GrammarTopicTestBase from "./GrammarTopicTestBase";
import grammarTopicsContent from "./grammarTopicsContent";

export default function GrammarTopic2() {
  const { title, timeLimitSeconds, questions } = grammarTopicsContent[2];
  return <GrammarTopicTestBase topicNumber={2} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
