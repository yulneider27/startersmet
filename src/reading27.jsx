import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading27() {
  const { title, level, timeLimitSeconds, parts } = readingContent[27];
  return <ReadingTestBase testNumber={27} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
