import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading10() {
  const { title, level, timeLimitSeconds, parts } = readingContent[10];
  return <ReadingTestBase testNumber={10} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
