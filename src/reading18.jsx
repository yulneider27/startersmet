import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading18() {
  const { title, level, timeLimitSeconds, parts } = readingContent[18];
  return <ReadingTestBase testNumber={18} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
