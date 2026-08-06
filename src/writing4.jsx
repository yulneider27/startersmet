import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing4() {
  const { tasks } = writingContent[4];
  return <WritingTestBase testNumber={4} tasks={tasks} />;
}
