import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing5() {
  const { tasks } = writingContent[5];
  return <WritingTestBase testNumber={5} tasks={tasks} />;
}
