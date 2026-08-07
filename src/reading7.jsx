import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading7() {
  const { title, level, timeLimitSeconds, parts } = readingContent[7];
  return <ReadingTestBase testNumber={7} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
