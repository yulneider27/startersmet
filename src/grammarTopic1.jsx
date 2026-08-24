import GrammarTopicTestBase from "./GrammarTopicTestBase";
import grammarTopicsContent from "./grammarTopicsContent";

export default function GrammarTopic1() {
  const { title, timeLimitSeconds, questions } = grammarTopicsContent[1];
  return <GrammarTopicTestBase topicNumber={1} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
