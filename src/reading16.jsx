import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading16() {
  const { title, level, timeLimitSeconds, parts } = readingContent[16];
  return <ReadingTestBase testNumber={16} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
