import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading30() {
  const { title, level, timeLimitSeconds, parts } = readingContent[30];
  return <ReadingTestBase testNumber={30} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
