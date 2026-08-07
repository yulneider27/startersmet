import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading4() {
  const { title, level, timeLimitSeconds, parts } = readingContent[4];
  return <ReadingTestBase testNumber={4} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
