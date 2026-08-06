import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing13() {
  const { tasks } = writingContent[13];
  return <WritingTestBase testNumber={13} tasks={tasks} />;
}
