import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading2() {
  const { title, level, timeLimitSeconds, parts } = readingContent[2];
  return <ReadingTestBase testNumber={2} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
