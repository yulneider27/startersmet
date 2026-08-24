import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Login from "./Login";
import Register from "./Register";
import ResetPassword from "./ResetPassword";
import Admin from "./Admin";
import Dashboard from "./Dashboard";
import SpeakingMenu from "./SpeakingMenu";
import GrammarMenu from "./GrammarMenu";
import GrammarTopicsMenu from "./GrammarTopicsMenu";
import ReadingMenu from "./ReadingMenu";
import WritingMenu from "./WritingMenu";
import Writing1 from "./writing1";
import Writing2 from "./writing2";
import Writing3 from "./writing3";
import Writing4 from "./writing4";
import Writing5 from "./writing5";
import Writing6 from "./writing6";
import Writing7 from "./writing7";
import Writing8 from "./writing8";
import Writing9 from "./writing9";
import Writing10 from "./writing10";
import Writing11 from "./writing11";
import Writing12 from "./writing12";
import Writing13 from "./writing13";
import Writing14 from "./writing14";
import Writing15 from "./writing15";
import Writing16 from "./writing16";
import Writing17 from "./writing17";
import Writing18 from "./writing18";
import Writing19 from "./writing19";
import Writing20 from "./writing20";
import Grammar1 from "./grammar1";
import Grammar2 from "./grammar2";
import Grammar3 from "./grammar3";
import Grammar4 from "./grammar4";
import Grammar5 from "./grammar5";
import Grammar6 from "./grammar6";
import Grammar7 from "./grammar7";
import Grammar8 from "./grammar8";
import Grammar9 from "./grammar9";
import Grammar10 from "./grammar10";
import Grammar11 from "./grammar11";
import Grammar12 from "./grammar12";
import Grammar13 from "./grammar13";
import Grammar14 from "./grammar14";
import Grammar15 from "./grammar15";
import Grammar16 from "./grammar16";
import Grammar17 from "./grammar17";
import Grammar18 from "./grammar18";
import Grammar19 from "./grammar19";
import Grammar20 from "./grammar20";
import GrammarTopic1 from "./grammarTopic1";
import GrammarTopic2 from "./grammarTopic2";
import GrammarTopic3 from "./grammarTopic3";
import GrammarTopic4 from "./grammarTopic4";
import GrammarTopic5 from "./grammarTopic5";
import GrammarTopic6 from "./grammarTopic6";
import Speaking1 from "./speaking1";
import Speaking2 from "./speaking2";
import Speaking3 from "./speaking3";
import Speaking4 from "./speaking4";
import Speaking5 from "./speaking5";
import Speaking6 from "./speaking6";
import Speaking7 from "./speaking7";
import Speaking8 from "./speaking8";
import Speaking9 from "./speaking9";
import Speaking10 from "./speaking10";
import Speaking11 from "./speaking11";
import Speaking12 from "./speaking12";
import Speaking13 from "./speaking13";
import Speaking14 from "./speaking14";
import Speaking15 from "./speaking15";
import Speaking16 from "./speaking16";
import Speaking17 from "./speaking17";
import Speaking18 from "./speaking18";
import Speaking19 from "./speaking19";
import Speaking20 from "./speaking20";
import Reading1 from "./reading1";
import Reading2 from "./reading2";
import Reading3 from "./reading3";
import Reading4 from "./reading4";
import Reading5 from "./reading5";
import Reading6 from "./reading6";
import Reading7 from "./reading7";
import Reading8 from "./reading8";
import Reading9 from "./reading9";
import Reading10 from "./reading10";
import Reading11 from "./reading11";
import Reading12 from "./reading12";
import Reading13 from "./reading13";
import Reading14 from "./reading14";
import Reading15 from "./reading15";
import Reading16 from "./reading16";
import Reading17 from "./reading17";
import Reading18 from "./reading18";
import Reading19 from "./reading19";
import Reading20 from "./reading20";
import Reading21 from "./reading21";
import Reading22 from "./reading22";
import Reading23 from "./reading23";
import Reading24 from "./reading24";
import Reading25 from "./reading25";
import Reading26 from "./reading26";
import Reading27 from "./reading27";
import Reading28 from "./reading28";
import Reading29 from "./reading29";
import Reading30 from "./reading30";

// Auth routes (/login, /register, /reset-password, /admin) are public —
// they can't be behind ProtectedRoute or nobody could ever sign in.
// Every student-facing route is wrapped in ProtectedRoute, which sends
// signed-out visitors to /login and shows the "subscription expired"
// screen on test pages (but not the Dashboard) when access has lapsed.

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/admin" element={<Admin />} />

        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/speaking" element={<ProtectedRoute><SpeakingMenu /></ProtectedRoute>} />
        <Route path="/reading" element={<ProtectedRoute><ReadingMenu /></ProtectedRoute>} />
        <Route path="/reading/test/1" element={<ProtectedRoute><Reading1 /></ProtectedRoute>} />
        <Route path="/reading/test/2" element={<ProtectedRoute><Reading2 /></ProtectedRoute>} />
        <Route path="/reading/test/3" element={<ProtectedRoute><Reading3 /></ProtectedRoute>} />
        <Route path="/reading/test/4" element={<ProtectedRoute><Reading4 /></ProtectedRoute>} />
        <Route path="/reading/test/5" element={<ProtectedRoute><Reading5 /></ProtectedRoute>} />
        <Route path="/reading/test/6" element={<ProtectedRoute><Reading6 /></ProtectedRoute>} />
        <Route path="/reading/test/7" element={<ProtectedRoute><Reading7 /></ProtectedRoute>} />
        <Route path="/reading/test/8" element={<ProtectedRoute><Reading8 /></ProtectedRoute>} />
        <Route path="/reading/test/9" element={<ProtectedRoute><Reading9 /></ProtectedRoute>} />
        <Route path="/reading/test/10" element={<ProtectedRoute><Reading10 /></ProtectedRoute>} />
        <Route path="/reading/test/11" element={<ProtectedRoute><Reading11 /></ProtectedRoute>} />
        <Route path="/reading/test/12" element={<ProtectedRoute><Reading12 /></ProtectedRoute>} />
        <Route path="/reading/test/13" element={<ProtectedRoute><Reading13 /></ProtectedRoute>} />
        <Route path="/reading/test/14" element={<ProtectedRoute><Reading14 /></ProtectedRoute>} />
        <Route path="/reading/test/15" element={<ProtectedRoute><Reading15 /></ProtectedRoute>} />
        <Route path="/reading/test/16" element={<ProtectedRoute><Reading16 /></ProtectedRoute>} />
        <Route path="/reading/test/17" element={<ProtectedRoute><Reading17 /></ProtectedRoute>} />
        <Route path="/reading/test/18" element={<ProtectedRoute><Reading18 /></ProtectedRoute>} />
        <Route path="/reading/test/19" element={<ProtectedRoute><Reading19 /></ProtectedRoute>} />
        <Route path="/reading/test/20" element={<ProtectedRoute><Reading20 /></ProtectedRoute>} />
        <Route path="/reading/test/21" element={<ProtectedRoute><Reading21 /></ProtectedRoute>} />
        <Route path="/reading/test/22" element={<ProtectedRoute><Reading22 /></ProtectedRoute>} />
        <Route path="/reading/test/23" element={<ProtectedRoute><Reading23 /></ProtectedRoute>} />
        <Route path="/reading/test/24" element={<ProtectedRoute><Reading24 /></ProtectedRoute>} />
        <Route path="/reading/test/25" element={<ProtectedRoute><Reading25 /></ProtectedRoute>} />
        <Route path="/reading/test/26" element={<ProtectedRoute><Reading26 /></ProtectedRoute>} />
        <Route path="/reading/test/27" element={<ProtectedRoute><Reading27 /></ProtectedRoute>} />
        <Route path="/reading/test/28" element={<ProtectedRoute><Reading28 /></ProtectedRoute>} />
        <Route path="/reading/test/29" element={<ProtectedRoute><Reading29 /></ProtectedRoute>} />
        <Route path="/reading/test/30" element={<ProtectedRoute><Reading30 /></ProtectedRoute>} />
        <Route path="/grammar" element={<ProtectedRoute><GrammarMenu /></ProtectedRoute>} />
        <Route path="/grammar/test/1" element={<ProtectedRoute><Grammar1 /></ProtectedRoute>} />
        <Route path="/grammar/test/2" element={<ProtectedRoute><Grammar2 /></ProtectedRoute>} />
        <Route path="/grammar/test/3" element={<ProtectedRoute><Grammar3 /></ProtectedRoute>} />
        <Route path="/grammar/test/4" element={<ProtectedRoute><Grammar4 /></ProtectedRoute>} />
        <Route path="/grammar/test/5" element={<ProtectedRoute><Grammar5 /></ProtectedRoute>} />
        <Route path="/grammar/test/6" element={<ProtectedRoute><Grammar6 /></ProtectedRoute>} />
        <Route path="/grammar/test/7" element={<ProtectedRoute><Grammar7 /></ProtectedRoute>} />
        <Route path="/grammar/test/8" element={<ProtectedRoute><Grammar8 /></ProtectedRoute>} />
        <Route path="/grammar/test/9" element={<ProtectedRoute><Grammar9 /></ProtectedRoute>} />
        <Route path="/grammar/test/10" element={<ProtectedRoute><Grammar10 /></ProtectedRoute>} />
        <Route path="/grammar/test/11" element={<ProtectedRoute><Grammar11 /></ProtectedRoute>} />
        <Route path="/grammar/test/12" element={<ProtectedRoute><Grammar12 /></ProtectedRoute>} />
        <Route path="/grammar/test/13" element={<ProtectedRoute><Grammar13 /></ProtectedRoute>} />
        <Route path="/grammar/test/14" element={<ProtectedRoute><Grammar14 /></ProtectedRoute>} />
        <Route path="/grammar/test/15" element={<ProtectedRoute><Grammar15 /></ProtectedRoute>} />
        <Route path="/grammar/test/16" element={<ProtectedRoute><Grammar16 /></ProtectedRoute>} />
        <Route path="/grammar/test/17" element={<ProtectedRoute><Grammar17 /></ProtectedRoute>} />
        <Route path="/grammar/test/18" element={<ProtectedRoute><Grammar18 /></ProtectedRoute>} />
        <Route path="/grammar/test/19" element={<ProtectedRoute><Grammar19 /></ProtectedRoute>} />
        <Route path="/grammar/test/20" element={<ProtectedRoute><Grammar20 /></ProtectedRoute>} />
        <Route path="/grammar/topics" element={<ProtectedRoute><GrammarTopicsMenu /></ProtectedRoute>} />
        <Route path="/grammar/topic/1" element={<ProtectedRoute><GrammarTopic1 /></ProtectedRoute>} />
        <Route path="/grammar/topic/2" element={<ProtectedRoute><GrammarTopic2 /></ProtectedRoute>} />
        <Route path="/grammar/topic/3" element={<ProtectedRoute><GrammarTopic3 /></ProtectedRoute>} />
        <Route path="/grammar/topic/4" element={<ProtectedRoute><GrammarTopic4 /></ProtectedRoute>} />
        <Route path="/grammar/topic/5" element={<ProtectedRoute><GrammarTopic5 /></ProtectedRoute>} />
        <Route path="/grammar/topic/6" element={<ProtectedRoute><GrammarTopic6 /></ProtectedRoute>} />
        <Route path="/writing" element={<ProtectedRoute><WritingMenu /></ProtectedRoute>} />
        <Route path="/writing/test/1" element={<ProtectedRoute><Writing1 /></ProtectedRoute>} />
        <Route path="/writing/test/2" element={<ProtectedRoute><Writing2 /></ProtectedRoute>} />
        <Route path="/writing/test/3" element={<ProtectedRoute><Writing3 /></ProtectedRoute>} />
        <Route path="/writing/test/4" element={<ProtectedRoute><Writing4 /></ProtectedRoute>} />
        <Route path="/writing/test/5" element={<ProtectedRoute><Writing5 /></ProtectedRoute>} />
        <Route path="/writing/test/6" element={<ProtectedRoute><Writing6 /></ProtectedRoute>} />
        <Route path="/writing/test/7" element={<ProtectedRoute><Writing7 /></ProtectedRoute>} />
        <Route path="/writing/test/8" element={<ProtectedRoute><Writing8 /></ProtectedRoute>} />
        <Route path="/writing/test/9" element={<ProtectedRoute><Writing9 /></ProtectedRoute>} />
        <Route path="/writing/test/10" element={<ProtectedRoute><Writing10 /></ProtectedRoute>} />
        <Route path="/writing/test/11" element={<ProtectedRoute><Writing11 /></ProtectedRoute>} />
        <Route path="/writing/test/12" element={<ProtectedRoute><Writing12 /></ProtectedRoute>} />
        <Route path="/writing/test/13" element={<ProtectedRoute><Writing13 /></ProtectedRoute>} />
        <Route path="/writing/test/14" element={<ProtectedRoute><Writing14 /></ProtectedRoute>} />
        <Route path="/writing/test/15" element={<ProtectedRoute><Writing15 /></ProtectedRoute>} />
        <Route path="/writing/test/16" element={<ProtectedRoute><Writing16 /></ProtectedRoute>} />
        <Route path="/writing/test/17" element={<ProtectedRoute><Writing17 /></ProtectedRoute>} />
        <Route path="/writing/test/18" element={<ProtectedRoute><Writing18 /></ProtectedRoute>} />
        <Route path="/writing/test/19" element={<ProtectedRoute><Writing19 /></ProtectedRoute>} />
        <Route path="/writing/test/20" element={<ProtectedRoute><Writing20 /></ProtectedRoute>} />
        <Route path="/speaking/test/1" element={<ProtectedRoute><Speaking1 /></ProtectedRoute>} />
        <Route path="/speaking/test/2" element={<ProtectedRoute><Speaking2 /></ProtectedRoute>} />
        <Route path="/speaking/test/3" element={<ProtectedRoute><Speaking3 /></ProtectedRoute>} />
        <Route path="/speaking/test/4" element={<ProtectedRoute><Speaking4 /></ProtectedRoute>} />
        <Route path="/speaking/test/5" element={<ProtectedRoute><Speaking5 /></ProtectedRoute>} />
        <Route path="/speaking/test/6" element={<ProtectedRoute><Speaking6 /></ProtectedRoute>} />
        <Route path="/speaking/test/7" element={<ProtectedRoute><Speaking7 /></ProtectedRoute>} />
        <Route path="/speaking/test/8" element={<ProtectedRoute><Speaking8 /></ProtectedRoute>} />
        <Route path="/speaking/test/9" element={<ProtectedRoute><Speaking9 /></ProtectedRoute>} />
        <Route path="/speaking/test/10" element={<ProtectedRoute><Speaking10 /></ProtectedRoute>} />
        <Route path="/speaking/test/11" element={<ProtectedRoute><Speaking11 /></ProtectedRoute>} />
        <Route path="/speaking/test/12" element={<ProtectedRoute><Speaking12 /></ProtectedRoute>} />
        <Route path="/speaking/test/13" element={<ProtectedRoute><Speaking13 /></ProtectedRoute>} />
        <Route path="/speaking/test/14" element={<ProtectedRoute><Speaking14 /></ProtectedRoute>} />
        <Route path="/speaking/test/15" element={<ProtectedRoute><Speaking15 /></ProtectedRoute>} />
        <Route path="/speaking/test/16" element={<ProtectedRoute><Speaking16 /></ProtectedRoute>} />
        <Route path="/speaking/test/17" element={<ProtectedRoute><Speaking17 /></ProtectedRoute>} />
        <Route path="/speaking/test/18" element={<ProtectedRoute><Speaking18 /></ProtectedRoute>} />
        <Route path="/speaking/test/19" element={<ProtectedRoute><Speaking19 /></ProtectedRoute>} />
        <Route path="/speaking/test/20" element={<ProtectedRoute><Speaking20 /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
