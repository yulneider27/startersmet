import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing20() {
  const { tasks } = writingContent[20];
  return <WritingTestBase testNumber={20} tasks={tasks} />;
}
