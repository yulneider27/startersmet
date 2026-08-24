import GrammarTopicTestBase from "./GrammarTopicTestBase";
import grammarTopicsContent from "./grammarTopicsContent";

export default function GrammarTopic6() {
  const { title, timeLimitSeconds, questions } = grammarTopicsContent[6];
  return <GrammarTopicTestBase topicNumber={6} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
