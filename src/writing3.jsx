import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing3() {
  const { tasks } = writingContent[3];
  return <WritingTestBase testNumber={3} tasks={tasks} />;
}
