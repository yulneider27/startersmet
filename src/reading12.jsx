import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading12() {
  const { title, level, timeLimitSeconds, parts } = readingContent[12];
  return <ReadingTestBase testNumber={12} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
