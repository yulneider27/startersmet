import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading13() {
  const { title, level, timeLimitSeconds, parts } = readingContent[13];
  return <ReadingTestBase testNumber={13} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
