import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing16() {
  const { tasks } = writingContent[16];
  return <WritingTestBase testNumber={16} tasks={tasks} />;
}
