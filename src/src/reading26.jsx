import ReadingTestBase from "./ReadingTestBase";
import readingContent from "./readingContent";

export default function Reading26() {
  const { title, level, timeLimitSeconds, parts } = readingContent[26];
  return <ReadingTestBase testNumber={26} title={title} level={level} timeLimitSeconds={timeLimitSeconds} parts={parts} />;
}
