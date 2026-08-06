import WritingTestBase from "./WritingTestBase";
import writingContent from "./writingContent";

export default function Writing9() {
  const { tasks } = writingContent[9];
  return <WritingTestBase testNumber={9} tasks={tasks} />;
}
