import GrammarTopicTestBase from "./GrammarTopicTestBase";
import grammarTopicsContent from "./grammarTopicsContent";

export default function GrammarTopic4() {
  const { title, timeLimitSeconds, questions } = grammarTopicsContent[4];
  return <GrammarTopicTestBase topicNumber={4} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
