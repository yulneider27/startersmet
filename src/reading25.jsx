import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading25() {
  const { title, level, timeLimitSeconds, parts } = readingContent[25];
  return <ReadingTestBase testNumber={25} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
