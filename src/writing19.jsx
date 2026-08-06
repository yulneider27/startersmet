import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing19() {
  const { tasks } = writingContent[19];
  return <WritingTestBase testNumber={19} tasks={tasks} />;
}
