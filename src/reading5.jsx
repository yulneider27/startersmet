import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading5() {
  const { title, level, timeLimitSeconds, parts } = readingContent[5];
  return <ReadingTestBase testNumber={5} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
