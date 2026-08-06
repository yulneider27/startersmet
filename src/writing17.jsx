import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing17() {
  const { tasks } = writingContent[17];
  return <WritingTestBase testNumber={17} tasks={tasks} />;
}
