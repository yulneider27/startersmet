import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading22() {
  const { title, level, timeLimitSeconds, parts } = readingContent[22];
  return <ReadingTestBase testNumber={22} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
