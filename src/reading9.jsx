import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading9() {
  const { title, level, timeLimitSeconds, parts } = readingContent[9];
  return <ReadingTestBase testNumber={9} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
