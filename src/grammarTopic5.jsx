import GrammarTopicTestBase from "./GrammarTopicTestBase";
import grammarTopicsContent from "./grammarTopicsContent";

export default function GrammarTopic5() {
  const { title, timeLimitSeconds, questions } = grammarTopicsContent[5];
  return <GrammarTopicTestBase topicNumber={5} title={title} timeLimitSeconds={timeLimitSeconds} questions={questions} />;
}
