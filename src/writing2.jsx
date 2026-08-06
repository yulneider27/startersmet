import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing2() {
  const { tasks } = writingContent[2];
  return <WritingTestBase testNumber={2} tasks={tasks} />;
}
