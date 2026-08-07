import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading3() {
  const { title, level, timeLimitSeconds, parts } = readingContent[3];
  return <ReadingTestBase testNumber={3} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
