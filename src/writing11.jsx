import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing11() {
  const { tasks } = writingContent[11];
  return <WritingTestBase testNumber={11} tasks={tasks} />;
}
