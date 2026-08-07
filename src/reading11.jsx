import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading11() {
  const { title, level, timeLimitSeconds, parts } = readingContent[11];
  return <ReadingTestBase testNumber={11} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
