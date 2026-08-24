import GrammarTopicTestBase from "./GrammarTopicTestBase";
import grammarTopicsContent from "./grammarTopicsContent";

export default function GrammarTopic3() {
  const { title, timeLimitSeconds, questions } = grammarTopicsContent[3];
  return <GrammarTopicTestBase topicNumber={3} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
