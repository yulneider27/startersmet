import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading28() {
  const { title, level, timeLimitSeconds, parts } = readingContent[28];
  return <ReadingTestBase testNumber={28} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
