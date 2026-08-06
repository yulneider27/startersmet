import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing18() {
  const { tasks } = writingContent[18];
  return <WritingTestBase testNumber={18} tasks={tasks} />;
}
