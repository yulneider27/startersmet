import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading6() {
  const { title, level, timeLimitSeconds, parts } = readingContent[6];
  return <ReadingTestBase testNumber={6} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
