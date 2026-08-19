import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading29() {
  const { title, level, timeLimitSeconds, parts } = readingContent[29];
  return <ReadingTestBase testNumber={29} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
