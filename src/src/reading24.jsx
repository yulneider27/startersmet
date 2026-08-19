import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading24() {
  const { title, level, timeLimitSeconds, parts } = readingContent[24];
  return <ReadingTestBase testNumber={24} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
