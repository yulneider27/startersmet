import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing14() {
  const { tasks } = writingContent[14];
  return <WritingTestBase testNumber={14} tasks={tasks} />;
}
