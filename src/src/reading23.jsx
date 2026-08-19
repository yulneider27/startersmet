import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading23() {
  const { title, level, timeLimitSeconds, parts } = readingContent[23];
  return <ReadingTestBase testNumber={23} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
