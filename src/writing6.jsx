import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing6() {
  const { tasks } = writingContent[6];
  return <WritingTestBase testNumber={6} tasks={tasks} />;
}
