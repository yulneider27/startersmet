import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing12() {
  const { tasks } = writingContent[12];
  return <WritingTestBase testNumber={12} tasks={tasks} />;
}
