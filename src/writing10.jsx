import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing10() {
  const { tasks } = writingContent[10];
  return <WritingTestBase testNumber={10} tasks={tasks} />;
}
