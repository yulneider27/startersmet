import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading14() {
  const { title, level, timeLimitSeconds, parts } = readingContent[14];
  return <ReadingTestBase testNumber={14} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
