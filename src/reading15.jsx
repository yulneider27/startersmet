import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading15() {
  const { title, level, timeLimitSeconds, parts } = readingContent[15];
  return <ReadingTestBase testNumber={15} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
