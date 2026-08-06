import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing7() {
  const { tasks } = writingContent[7];
  return <WritingTestBase testNumber={7} tasks={tasks} />;
}
