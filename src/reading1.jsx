import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading1() {
  const { title, level, timeLimitSeconds, parts } = readingContent[1];
  return <ReadingTestBase testNumber={1} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
