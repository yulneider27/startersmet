import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading8() {
  const { title, level, timeLimitSeconds, parts } = readingContent[8];
  return <ReadingTestBase testNumber={8} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
