import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading19() {
  const { title, level, timeLimitSeconds, parts } = readingContent[19];
  return <ReadingTestBase testNumber={19} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
