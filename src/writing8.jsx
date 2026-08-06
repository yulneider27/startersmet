import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing8() {
  const { tasks } = writingContent[8];
  return <WritingTestBase testNumber={8} tasks={tasks} />;
}
