import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing15() {
  const { tasks } = writingContent[15];
  return <WritingTestBase testNumber={15} tasks={tasks} />;
}
