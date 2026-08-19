import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading21() {
  const { title, level, timeLimitSeconds, parts } = readingContent[21];
  return <ReadingTestBase testNumber={21} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
