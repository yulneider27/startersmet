import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading17() {
  const { title, level, timeLimitSeconds, parts } = readingContent[17];
  return <ReadingTestBase testNumber={17} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
