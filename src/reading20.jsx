import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading20() {
  const { title, level, timeLimitSeconds, parts } = readingContent[20];
  return <ReadingTestBase testNumber={20} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
