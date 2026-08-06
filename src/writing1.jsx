import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing1() {
  const { tasks } = writingContent[1];
  return <WritingTestBase testNumber={1} tasks={tasks} />;
}
