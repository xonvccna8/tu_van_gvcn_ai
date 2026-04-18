import React, { useEffect, useMemo, useState } from "react";
import dashboardMockup from "./dashboard_mockup.png";
import AuthUI from "./AuthUI.jsx";
import TeacherDashboard from "./TeacherDashboard.jsx";
import StudentHub from "./StudentHub.jsx";
import {
  HeartHandshake,
  Bot,
  Users,
  ShieldCheck,
  Smile,
  Send,
  Sparkles,
  School,
  MoonStar,
  MessageCircleHeart,
  BadgeInfo,
  BriefcaseBusiness,
  BrainCircuit,
  ArrowLeftRight,
  ClipboardList,
  Lock,
  BellRing,
  TriangleAlert,
  GraduationCap,
  PanelTopOpen,
  PartyPopper,
  X,
  ChevronRight,
  Flame,
  Waves,
  Feather,
  CircleDot,
  Quote,
  Heart,
  MapPinned,
  Shield,
  UsersRound,
  ArrowUpRight,
  Star,
} from "lucide-react";

const tabs = [
  { id: "survey", label: "Khảo sát", icon: Smile },
  { id: "chat", label: "AI Lắng nghe", icon: Bot },
  { id: "roleplay", label: "Đóng vai", icon: Users },
  { id: "teacher", label: "Quản trị", icon: ShieldCheck },
];

const scenario = {
  title: "22h00 đêm, có mấy bạn rủ em ra quán net đầu ngõ chơi game. Em xử lý thế nào?",
  options: [
    { id: "a", label: "Cả nể bạn bè nên đi một lát cho vui." },
    { id: "b", label: "Nhắn tin từ chối khéo là mình bị mệt, sau đó khóa cửa phòng đi ngủ." },
  ],
};

const promptData = [
  { title: "Nhớ nhà", text: "Chị ơi, em nhớ nhà quá, cuối tuần này không có xe về bản, em muốn khóc.", icon: Heart, color: "from-emerald-100 via-emerald-50 to-white", reply: "Chị nghe em. Nhớ nhà là điều rất bình thường khi mình ở trọ xa bản. Tối nay em thử rửa mặt, uống nước ấm, gọi cho người thân nếu có sóng và viết ra 3 điều em đã làm tốt trong tuần nhé. Em không hề yếu đuối đâu, em chỉ đang cần một vòng tay an toàn. Chị ở đây với em." },
  { title: "Mâu thuẫn", text: "Bạn cùng phòng lấy đồ của em không xin phép, em không dám nói vì sợ cãi nhau.", icon: Shield, color: "from-sky-100 via-sky-50 to-white", reply: "Chị hiểu cảm giác của em. Mình có thể nói ngắn gọn, bình tĩnh và riêng tư: ‘Mình buồn khi đồ của mình bị lấy mà chưa xin phép. Từ nay bạn báo mình trước nhé.’ Nếu em ngại nói trực tiếp, em có thể nhắn tin trước. Bảo vệ ranh giới của mình là điều rất đáng quý, không phải là ích kỷ." },
  { title: "Tương lai", text: "Nhà em nghèo quá, em học lực trung bình, em đang tính bỏ học đi làm công ty...", icon: GraduationCap, color: "from-amber-100 via-amber-50 to-white", reply: "Chị trân trọng sự thật lòng của em. Em chưa cần quyết định trong lúc mệt nhất. Học lực trung bình không có nghĩa là tương lai trung bình. Chị gợi ý em đi từng bước nhỏ: giữ việc học hiện tại, xin cô chủ nhiệm và gia đình cùng bàn, đồng thời tìm những hướng thực tế như du lịch cộng đồng, lâm nghiệp, sư phạm cắm bản hay nghề kỹ thuật phù hợp quê mình. Em có giá trị, và con đường của em vẫn đang mở." },
  { title: "Áp lực", text: "Kiến thức cấp 3 khó quá, em sợ không theo kịp các bạn.", icon: Flame, color: "from-rose-100 via-rose-50 to-white", reply: "Chị hiểu nỗi lo của em. Hãy nhớ rằng tiến bộ không cần phải nhanh, chỉ cần đều. Em thử chia bài thành phần nhỏ, hỏi cô một câu mỗi ngày, và học theo nhóm 2 người nhé. Mỗi lần em không bỏ cuộc là em đang thắng chính mình. Chị tin em sẽ bắt nhịp được." },
];


const journalEmojis = [
  { icon: "😊", label: "Vui vẻ", hint: "Hôm nay em thấy nhẹ lòng" },
  { icon: "😔", label: "Nhớ nhà / Cô đơn", hint: "Em đang cần một nơi an toàn" },
  { icon: "😰", label: "Áp lực học tập", hint: "Bài vở khiến em mệt" },
  { icon: "😡", label: "Mâu thuẫn ở trọ", hint: "Em có chuyện cần được lắng nghe" },
];



function App() {
  const [currentUser, setCurrentUser] = useState(() => {
     const users = JSON.parse(localStorage.getItem('app_users') || '[]');
     if (users.length === 0) {
        localStorage.setItem('app_users', JSON.stringify([
           { username: 'giaovien', password: '123', role: 'teacher', name: 'Cô Châu' },
           { username: 'lothia', password: '123', role: 'student', name: 'Lô Thị A' },
        ]));
     }
     const session = localStorage.getItem('app_session');
     return session ? JSON.parse(session) : null;
  });

  const handleLogin = (user) => {
     localStorage.setItem('app_session', JSON.stringify(user));
     setCurrentUser(user);
     setActiveTab(user.role === 'teacher' ? 'teacher' : 'survey');
  };

  const handleLogout = () => {
     localStorage.removeItem('app_session');
     setCurrentUser(null);
  };

  const visibleTabs = useMemo(() => tabs.filter(t => currentUser?.role === 'teacher' || t.id !== 'teacher'), [currentUser]);

  const [activeTab, setActiveTab] = useState(currentUser?.role === "teacher" ? "teacher" : "survey");
  const [selectedMood, setSelectedMood] = useState(null);
  const [showThanks, setShowThanks] = useState(false);
  const [chatMessages, setChatMessages] = useState([{ role: "assistant", text: "Chào em, chị là Bạn Đồng Hành 11D3. Tối nay ở trọ có gì vui buồn, kể chị nghe nhé. Mọi thứ ở đây đều riêng tư!" }]);
  const [chatInput, setChatInput] = useState("");
  const [scenarioResult, setScenarioResult] = useState("");
  const [careerInput, setCareerInput] = useState("");
  const [careerResult, setCareerResult] = useState("");
  const [teacherLetter, setTeacherLetter] = useState("");
  const [teacherPopup, setTeacherPopup] = useState(false);
  const [lastAction, setLastAction] = useState("Sẵn sàng đồng hành cùng em");
  const [typingText, setTypingText] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showWeeklyStats, setShowWeeklyStats] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);
  const [remoteData, setRemoteData] = useState({ journal: [], chat: [], careers: [], teacherLetters: [], stats: { updatedAt: null } });
  const [remoteStats, setRemoteStats] = useState({ counts: { journalCount: 0, chatCount: 0, careerCount: 0, teacherCount: 0 }, latest: [], updatedAt: null });
  const [apiStatus, setApiStatus] = useState("Chưa kết nối ChatGPT");
  const [apiBaseUrl] = useState("http://localhost:8787/api/chat");

  const activePrompt = useMemo(() => promptData.find((p) => p.text === chatInput) || null, [chatInput]);
  const themeLabel = darkMode ? "Chế độ tối - tập trung" : "Chế độ sáng - dễ nhìn";

  useEffect(() => {
    if (activeTab !== "chat") return;
    const source = activePrompt?.reply || "Chị đang ở đây, em cứ nói chậm thôi nhé. Mọi chuyện rồi sẽ từng bước sáng lên.";
    let i = 0;
    setTypingText("");
    const timer = setInterval(() => {
      i += 1;
      setTypingText(source.slice(0, i));
      if (i >= source.length) clearInterval(timer);
    }, 12);
    return () => clearInterval(timer);
  }, [activePrompt, activeTab]);

  useEffect(() => {
    const timer = setInterval(() => setTipIndex((n) => (n + 1) % 3), 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch("http://localhost:8787/api/data")
      .then((r) => r.json())
      .then((data) => setRemoteData(data))
      .catch(() => {});
    fetch("http://localhost:8787/api/stats")
      .then((r) => r.json())
      .then((data) => setRemoteStats(data))
      .catch(() => {});
  }, []);

  const sendToChatGPT = async (message) => {
    try {
      setApiStatus("Đang kết nối ChatGPT...");
      const response = await fetch(apiBaseUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, model: "gpt-5.4-mini" }),
      });
      if (!response.ok) throw new Error("API không phản hồi tốt");
      const data = await response.json();
      setApiStatus("Đã kết nối ChatGPT thành công");
      return data.reply || "Chị đã nhận được câu hỏi của em.";
    } catch (error) {
      setApiStatus("Chưa kết nối được API, đang dùng mock an toàn");
      return "Chị đang trả lời bằng chế độ mô phỏng an toàn. Nếu muốn tích hợp ChatGPT thật, hãy tạo backend `/api/chat` và đặt `OPENAI_API_KEY` ở phía server để bảo mật.";
    }
  };

  const handleSendJournal = () => {
    setShowThanks(true);
    setLastAction("Nhật ký đã được gửi an toàn");
    fetch("http://localhost:8787/api/journal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "journal", mood: selectedMood || "Chưa chọn", note: "Check-in tâm lý" }),
    }).then(() => fetch("http://localhost:8787/api/data").then((r) => r.json()).then((d) => setRemoteData(d)).catch(() => {})).catch(() => {});
  };

  const tips = [
    "Nói ngắn gọn, bình tĩnh, riêng tư khi gặp mâu thuẫn ở trọ.",
    "Mỗi ngày tiến bộ một chút vẫn là tiến bộ thật.",
    "Khi nhớ nhà, hãy hít thở chậm và gọi cho người thân nếu có thể.",
  ];
  const handlePromptClick = async (prompt) => {
    setChatInput(prompt.text);
    setChatMessages((prev) => [...prev, { role: "user", text: prompt.text }]);
    setActivePulse((n) => n + 1);
    setLastAction(`Đã chọn prompt ${prompt.title}`);
    const reply = await sendToChatGPT(prompt.text);
    setChatMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    fetch("http://localhost:8787/api/journal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "chat", message: prompt.text, reply }),
    }).then(() => fetch("http://localhost:8787/api/data").then((r) => r.json()).then((d) => setRemoteData(d)).catch(() => {})).catch(() => {});
  };
  const handleScenarioChoice = (choiceId) => {
    const result = choiceId === "b"
      ? "Tuyệt vời! Em đã biết bảo vệ an toàn cho bản thân khi sống xa nhà."
      : "Chị hiểu việc ngại từ chối là rất khó. Nhưng ưu tiên an toàn sẽ giúp em tránh rủi ro khi ở trọ.";
    setScenarioResult(result);
    setLastAction(choiceId === "b" ? "Chọn phương án an toàn" : "Đang được nhắc nhở về an toàn");
    fetch("http://localhost:8787/api/journal", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "scenario", choiceId, result }) }).catch(() => {});
  };
  const handleCareerAsk = () => {
    const text = careerInput.toLowerCase();
    let result = "Chị gợi ý em nên trao đổi thêm với cô chủ nhiệm để định hướng cụ thể hơn. Một số nghề phù hợp vùng cao có thể là du lịch cộng đồng, lâm nghiệp, sư phạm cắm bản, nông nghiệp kỹ thuật hoặc dịch vụ địa phương.";
    if (text.includes("thích chụp ảnh") || text.includes("du lịch")) result = "Với sở thích này, chị gợi ý em cân nhắc du lịch cộng đồng, hướng dẫn viên địa phương, truyền thông điểm đến và dịch vụ homestay.";
    else if (text.includes("trẻ em") || text.includes("dạy học")) result = "Em có thể hợp với sư phạm cắm bản, hỗ trợ học tập, công tác đoàn đội và các nghề chăm sóc - giáo dục cộng đồng.";
    else if (text.includes("cây") || text.includes("rừng") || text.includes("nông")) result = "Em có thể phù hợp với lâm nghiệp, nông nghiệp kỹ thuật, bảo vệ rừng, phát triển sinh kế xanh và khuyến nông địa phương.";
    setCareerResult(result);
    setLastAction("Đã tạo gợi ý nghề nghiệp");
    fetch("http://localhost:8787/api/journal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "career", input: careerInput, result }),
    }).then(() => fetch("http://localhost:8787/api/data").then((r) => r.json()).then((d) => setRemoteData(d)).catch(() => {})).catch(() => {});
  };
  const handleTeacherGenerate = () => {
    setTeacherLetter("Kính gửi quý phụ huynh nhóm trọ 11D3,\n\nTuần này nề nếp khu trọ nhìn chung ổn định, tuy nhiên thời tiết đang chuyển mùa nên các em dễ mệt và dễ nhớ nhà. Ban chủ nhiệm lớp mong quý phụ huynh thường xuyên gọi điện, nhắn nhủ và động viên con em giữ sức khỏe, ăn uống đúng bữa, hạn chế đi chơi khuya và tập trung học tập.\n\nNhà trường và cô chủ nhiệm luôn đồng hành cùng các em. Xin cảm ơn quý phụ huynh đã phối hợp.\n\nTrân trọng.");
    setTeacherPopup(true);
    setLastAction("Đã soạn thư phụ huynh");
    fetch("http://localhost:8787/api/journal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "teacherLetter", teacherLetter: true }),
    }).then(() => fetch("http://localhost:8787/api/data").then((r) => r.json()).then((d) => setRemoteData(d)).catch(() => {})).catch(() => {});
  };

  if (!currentUser) {
    return <AuthUI onLogin={handleLogin} />;
  }

  // ══ Học sinh: góc riêng cho AI tâm lý ══
  if (currentUser.role === 'student') {
    return <StudentHub student={currentUser} onLogout={handleLogout} />;
  }

  return (
    <div className={`relative min-h-screen overflow-hidden text-slate-800 transition-colors duration-500 font-['Plus_Jakarta_Sans',sans-serif] ${darkMode ? "bg-[#0b1220] text-slate-100" : "bg-[#f6f8fc] text-slate-800"}`}>
      <style>{`@keyframes floaty{0%,100%{transform:translateY(0px)}50%{transform:translateY(-5px)}} @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}} .floaty{animation:floaty 5s ease-in-out infinite} .shimmer{background:linear-gradient(90deg,transparent,rgba(255,255,255,.4),transparent);background-size:200% 100%;animation:shimmer 3s linear infinite} .safe-area-pb{padding-bottom:max(0.75rem,env(safe-area-inset-bottom))}`}</style>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className={`floaty absolute -top-16 -left-10 h-40 w-40 rounded-full blur-3xl ${darkMode ? "bg-sky-500/10" : "bg-blue-200/30"}`} />
        <div className={`floaty absolute top-24 -right-10 h-44 w-44 rounded-full blur-3xl [animation-delay:700ms] ${darkMode ? "bg-indigo-400/10" : "bg-slate-200/40"}`} />
        <div className={`floaty absolute bottom-24 left-1/3 h-36 w-36 rounded-full blur-3xl [animation-delay:1200ms] ${darkMode ? "bg-violet-400/10" : "bg-blue-100/30"}`} />
        <div className={`absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:42px_42px] ${darkMode ? "opacity-12" : "opacity-20"}`} />
      </div>
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-8 lg:px-6 selection:bg-sky-200 selection:text-slate-900">
        <header className="sticky top-0 z-20 mt-4 rounded-[1.8rem] border border-slate-200/80 bg-white/90 px-4 py-4 shadow-[0_12px_40px_rgba(15,23,42,0.06)] backdrop-blur-xl md:px-5 motion-safe:transition-transform motion-safe:duration-300">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="relative flex h-14 w-14 items-center justify-center rounded-[1.4rem] bg-[conic-gradient(from_180deg_at_50%_50%,#2563eb,#6366f1,#06b6d4,#2563eb)] text-white shadow-[0_12px_30px_rgba(37,99,235,0.22)] ring-4 ring-white/80">
                <div className="absolute inset-1 rounded-[1.1rem] bg-white/15 backdrop-blur-md" />
                <HeartHandshake className="relative h-7 w-7 drop-shadow" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-blue-600">Trạm Tâm Lý Học Đường</p>
                <h1 className="text-lg font-black leading-tight tracking-tight text-slate-900">Người Bạn Đồng Hành 11D3</h1>
                <p className="mt-0.5 text-xs text-slate-500">Nền tảng hỗ trợ tâm lý học sinh ở trọ vùng cao</p>
              </div>
            </div>
            <div className="hidden items-center gap-3 md:flex">
              <div className="flex items-center gap-2 rounded-[1.25rem] bg-slate-50 px-3 py-1.5 ring-1 ring-slate-100">
                 <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500 text-xs font-bold text-white">{currentUser.name.charAt(0)}</span>
                 <span className="text-sm font-bold text-slate-700">{currentUser.name} <span className="text-[10px] font-medium uppercase text-slate-500 bg-slate-200/70 px-1.5 py-0.5 rounded-md ml-1">{currentUser.role === 'teacher' ? 'GVCN' : 'HS'}</span></span>
              </div>
              {currentUser.role === 'teacher' && <button onClick={() => setShowWeeklyStats(true)} className="rounded-[1.25rem] border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Thống kê</button>}
              <button onClick={() => setDarkMode((v) => !v)} className={`flex h-10 w-10 items-center justify-center rounded-[1.25rem] border transition active:scale-95 ${darkMode ? "border-white/10 bg-slate-900 text-amber-200" : "border-slate-200 bg-white text-slate-600"}`}><MoonStar className="h-4 w-4" /></button>
              <button onClick={handleLogout} className="rounded-[1.25rem] border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100">Thoát</button>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 md:hidden">
            <div className="rounded-2xl bg-gradient-to-br from-blue-50 via-white to-blue-50 p-3 ring-1 ring-slate-200/80 shadow-sm"><div className="flex items-center gap-2 text-blue-700"><Waves className="h-4 w-4" /><p className="text-[11px] font-medium">Sẵn sàng lắng nghe</p></div><p className="mt-1 text-sm font-black text-slate-900">24/7</p></div>
            <div className="rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-indigo-50 p-3 ring-1 ring-slate-200/80 shadow-sm"><div className="flex items-center gap-2 text-indigo-700"><Lock className="h-4 w-4" /><p className="text-[11px] font-medium">Ẩn danh</p></div><p className="mt-1 text-sm font-black text-slate-900">Bảo mật</p></div>
            <div className="rounded-2xl bg-gradient-to-br from-cyan-50 via-white to-cyan-50 p-3 ring-1 ring-slate-200/80 shadow-sm"><div className="flex items-center gap-2 text-cyan-700"><Feather className="h-4 w-4" /><p className="text-[11px] font-medium">Chăm sóc</p></div><p className="mt-1 text-sm font-black text-slate-900">Từng em</p></div>
          </div>
        </header>
        <main className="mt-6 grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
          <aside className="hidden lg:flex lg:flex-col gap-4 sticky top-28 self-start">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm ring-1 ring-white/60 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md md:p-6 hover:ring-slate-100">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-blue-600">Điều hướng</p>
              <div className="mt-4 space-y-2">
                {visibleTabs.map((tab) => { const Icon = tab.icon; const active = activeTab === tab.id; return <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`group flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition duration-300 ${active ? "bg-slate-900 text-white shadow-md shadow-slate-900/15 ring-1 ring-slate-900/10" : "bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900"}`}><span className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${active ? "bg-white/10" : "bg-white shadow-sm ring-1 ring-slate-200 group-hover:ring-slate-300"}`}><Icon className="h-4 w-4" /></span><div className="flex-1"><span className="block text-sm font-semibold">{tab.label}</span><span className={`text-[11px] ${active ? "text-white/65" : "text-slate-400"}`}>{active ? "Đang mở" : "Xem chi tiết"}</span></div><ChevronRight className={`h-4 w-4 transition ${active ? "translate-x-0 text-white/60" : "-translate-x-0.5 text-slate-300 group-hover:text-slate-400"}`} /></button>; })}
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Tổng quan</p>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-3"><span className="text-slate-500">Check-in tuần</span><span className="font-bold text-slate-900">14</span></div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-3"><span className="text-slate-500">Cần theo dõi</span><span className="font-bold text-slate-900">2</span></div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-3"><span className="text-slate-500">AI phản hồi</span><span className="font-bold text-slate-900">24/7</span></div>
              </div>
              <div className="mt-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white shadow-md shadow-blue-950/10 ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-0.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/70">Chế độ hệ thống</p>
                <p className="mt-2 text-sm font-semibold">An toàn, riêng tư, hỗ trợ học sinh ở trọ</p>
              </div>
            </div>
          </aside>
          <div className="space-y-5">
            {activeTab !== "teacher" && (<>
            <section className="relative overflow-hidden rounded-[2.5rem] border border-blue-100/50 bg-white shadow-[0_20px_60px_-15px_rgba(30,58,138,0.08)] md:p-3 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-15px_rgba(30,58,138,0.12)]">
              {/* Very subtle grid background for "scientific" feel */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(30,58,138,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(30,58,138,0.03)_1px,transparent_1px)] bg-[size:32px_32px]"></div>
              
              <div className="relative overflow-hidden grid gap-8 rounded-[2rem] bg-gradient-to-br from-[#f8faff] via-white to-[#f0f5ff] p-6 md:grid-cols-2 md:items-center md:p-8">
                
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-blue-50/50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-blue-700 shadow-sm backdrop-blur-md">
                    <Sparkles className="h-4 w-4 text-blue-600" />
                    Hệ sinh thái số
                  </div>
                  
                  <h2 className="mt-6 text-3xl font-black leading-[1.2] tracking-tight text-blue-950 md:text-[2.5rem]">
                    Khoa học, minh bạch & <br className="hidden lg:block"/><span className="bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent">Đẹp mắt</span>
                  </h2>
                  
                  <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-600 font-medium">
                    Thiết kế tinh gọn với không gian trình bày rộng rãi, thẻ thông tin trực quan cùng gam màu xanh đậm chuyên nghiệp. Tất cả tạo nên một nền tảng quản trị lớp học <strong className="text-blue-900">khoa học</strong> và <strong className="text-blue-900">đầy cảm hứng</strong> dành riêng cho Giáo Viên Chủ Nhiệm.
                  </p>
                  
                  <div className="mt-8 flex flex-wrap gap-4">
                    {[
                      { icon: ShieldCheck, label: "Trực quan", color: "text-emerald-600", bg: "bg-emerald-50" },
                      { icon: Star, label: "Sang trọng", color: "text-amber-600", bg: "bg-amber-50" },
                      { icon: ArrowUpRight, label: "24/7", color: "text-blue-600", bg: "bg-blue-50" }
                    ].map((item) => (
                      <div key={item.label} className="group relative flex items-center gap-3 rounded-2xl border border-slate-200/60 bg-white p-3 pr-5 shadow-sm transition-all hover:-translate-y-[2px] hover:border-blue-300 hover:shadow-md cursor-default">
                         <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.bg}`}>
                            <item.icon className={`h-5 w-5 ${item.color}`} />
                         </div>
                         <span className="text-sm font-bold text-slate-700 group-hover:text-blue-900">{item.label}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Status Indicator */}
                  <div className="mt-8 flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 shadow-sm">
                     <div className="relative flex h-3 w-3 items-center justify-center">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500 shadow-sm"></span>
                     </div>
                     <div>
                       <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Trạng thái hệ thống</p>
                       <p className="text-sm font-bold text-blue-950 mt-0.5">{apiStatus} • {lastAction}</p>
                     </div>
                  </div>
                </div>

                <div className="relative z-10 group/card w-full h-full flex items-center justify-center mt-6 md:mt-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-300/20 via-indigo-300/20 to-purple-300/20 blur-2xl opacity-60 transition-transform duration-700 group-hover/card:scale-110"></div>
                  <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/40 p-2 shadow-2xl ring-1 ring-white/50 backdrop-blur-3xl transition-transform duration-500 group-hover/card:-translate-y-2">
                     <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent z-10 pointer-events-none opacity-40"></div>
                     <img src={dashboardMockup} alt="Modern Dashboard Mockup" className="relative z-0 w-full h-auto rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] object-cover ring-1 ring-slate-100" />
                     {/* Decorative Floating Card on image */}
                     <div className="absolute bottom-6 right-6 z-20 animate-[floaty_4s_ease-in-out_infinite] rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl backdrop-blur-md">
                        <div className="flex items-center gap-3">
                           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 shadow-md shadow-blue-600/20">
                              <School className="h-5 w-5 text-white" />
                           </div>
                           <div>
                              <p className="text-xs font-semibold text-slate-500">Giáo Viên</p>
                              <p className="text-sm font-bold text-blue-950 mt-0.5">Dashboard Pro</p>
                           </div>
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm backdrop-blur-xl md:p-6">
              <div className="flex items-start gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-emerald-100 to-sky-100 p-3 text-emerald-700 shadow-sm"><Sparkles className="h-5 w-5" /></div>
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-500">Mô phỏng minh chứng SKKN</p>
                <h2 className="mt-1 text-base font-bold text-slate-900">Ứng dụng lắng nghe, can thiệp sớm và định hướng cho học sinh 11D3</h2>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { icon: BadgeInfo, label: "Tâm lý an toàn", color: "from-blue-50 to-white" },
                { icon: MapPinned, label: "Bản sắc vùng cao", color: "from-indigo-50 to-white" },
                { icon: Heart, label: "Chữa lành", color: "from-cyan-50 to-white" },
                { icon: Star, label: "Chuyên nghiệp", color: "from-slate-50 to-white" },
              ].map((item) => { const Icon = item.icon; return <div key={item.label} className={`rounded-3xl bg-gradient-to-br ${item.color} p-4 ring-1 ring-slate-200 shadow-sm`}><div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-sm"><Icon className="h-5 w-5" /></div><p className="mt-3 text-sm font-semibold text-slate-800">{item.label}</p></div>; })}
            </div>
            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Chỉ số tuần</p>
                <p className="text-xs font-semibold text-slate-400">Cập nhật liên tục</p>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200 transition-transform duration-300 hover:-translate-y-0.5"><p className="text-lg font-black text-slate-900">14</p><p className="text-[11px] text-slate-500">Check-in</p></div>
                <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200 transition-transform duration-300 hover:-translate-y-0.5"><p className="text-lg font-black text-slate-900">2</p><p className="text-[11px] text-slate-500">Cần gặp riêng</p></div>
                <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200 transition-transform duration-300 hover:-translate-y-0.5"><p className="text-lg font-black text-slate-900">9</p><p className="text-[11px] text-slate-500">Ổn định</p></div>
              </div>
            </div>
          </section>
          <section className="rounded-[2rem] border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur-xl md:p-5 transition-shadow duration-300 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Câu chuyện lớp 11D3</p>
                <h2 className="mt-1 text-lg font-black text-slate-900 md:text-xl">Thiết kế cho học sinh trọ dùng điện thoại</h2>
              </div>
              <div className="rounded-2xl bg-slate-100 p-3 text-slate-600"><UsersRound className="h-5 w-5" /></div>
            </div>
            <div className="mt-3 rounded-2xl bg-gradient-to-r from-slate-50 via-white to-slate-50 p-3 ring-1 ring-slate-100 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Kết nối hệ thống</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">{apiStatus}</p>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-gradient-to-br from-emerald-50 to-white p-4 ring-1 ring-emerald-100 shadow-[0_8px_24px_rgba(16,185,129,0.05)]"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-500">Tính năng nổi bật</p><p className="mt-1 text-sm leading-relaxed text-slate-700">Chuyển tab mượt, màu dịu, nút lớn, phản hồi ngay để chụp minh chứng.</p></div>
              <div className="rounded-[1.5rem] bg-gradient-to-br from-sky-50 to-white p-4 ring-1 ring-sky-100 shadow-[0_8px_24px_rgba(14,165,233,0.05)]"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-500">Ngôn ngữ</p><p className="mt-1 text-sm leading-relaxed text-slate-700">Xưng hô Chị - Em, đồng cảm, ấm áp, có định hướng thực tế.</p></div>
            </div>
          </section>
            </>)}

          {activeTab === "survey" && (
            <section key={activeTab} className="space-y-4 animate-[fadein_300ms_ease]">
              <div className="rounded-[2rem] border border-emerald-100/80 bg-white/80 p-4 shadow-[0_10px_25px_rgba(16,185,129,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 md:p-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl bg-gradient-to-br from-emerald-100 to-white p-3 text-emerald-700 shadow-sm"><BadgeInfo className="h-5 w-5" /></div>
                  <div>
                    <h2 className="text-lg font-black text-slate-900 md:text-xl">Check-in Tâm lý hôm nay của em</h2>
                    <p className="mt-1 text-sm text-slate-600">Chọn cảm xúc gần với em nhất để cô hiểu và hỗ trợ kịp thời.</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {journalEmojis.map((item) => (
                    <button key={item.label} onClick={() => setSelectedMood(item.label)} className={`group rounded-[1.75rem] bg-gradient-to-br p-4 text-left ring-1 transition duration-300 active:scale-[0.985] ${item.label === "Vui vẻ" ? "from-emerald-50 via-white to-emerald-100/70 ring-emerald-100" : item.label === "Nhớ nhà / Cô đơn" ? "from-sky-50 via-white to-sky-100/70 ring-sky-100" : item.label === "Áp lực học tập" ? "from-amber-50 via-white to-amber-100/70 ring-amber-100" : "from-rose-50 via-white to-rose-100/70 ring-rose-100"} ${selectedMood === item.label ? "scale-[1.02] shadow-lg" : "shadow-sm"}`}>
                      <div className="flex items-center justify-between">
                        <div className="text-4xl drop-shadow-sm transition group-active:scale-110">{item.icon}</div>
                        <div className="rounded-full bg-white/80 p-1 text-slate-400 shadow-sm"><Sparkles className="h-4 w-4" /></div>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2"><div><div className="text-sm font-black text-slate-800">{item.label}</div><div className="mt-1 text-[11px] text-slate-500">{item.hint}</div></div><CircleDot className="h-5 w-5 text-slate-300" /></div>
                    </button>
                  ))}
                </div>
                <div className="mt-4 rounded-[1.75rem] bg-slate-50/90 p-4 ring-1 ring-slate-100">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-700"><Quote className="h-4 w-4 text-emerald-500" /> Hôm nay ở khu trọ có chuyện gì buồn phiền, em có muốn nhắn nhủ riêng với Cô chủ nhiệm không?</div>
                  <p className="mt-1 text-xs text-slate-500">Bảo mật tuyệt đối</p>
                  <textarea rows={4} className="mt-3 w-full rounded-[1.5rem] border border-slate-200/80 bg-white p-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-300 focus:ring-4 focus:ring-emerald-100" placeholder="Em có thể viết điều em đang lo lắng..." />
                  <button onClick={handleSendJournal} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-[1.5rem] bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 px-4 py-3 text-sm font-bold text-white shadow-[0_14px_30px_rgba(16,185,129,0.25)] transition hover:brightness-105 active:scale-[0.99]"><Send className="h-4 w-4" /> Gửi nhật ký tâm lý</button>
                </div>
              </div>
              <div className="rounded-[2rem] border border-sky-100/80 bg-white/80 p-4 shadow-[0_10px_25px_rgba(59,130,246,0.08)] backdrop-blur-xl">
                <div className="flex items-center gap-2 text-slate-800"><Lock className="h-4 w-4 text-emerald-500" /><span className="text-sm font-bold">Bản ghi mẫu cho minh chứng báo cáo</span></div>
                <div className="mt-3 space-y-2 text-sm text-slate-600">
                  <div className="flex items-center justify-between rounded-2xl bg-emerald-50 px-3 py-2 ring-1 ring-emerald-100"><span>Lô Thị A</span><span className="font-semibold text-emerald-700">Nhớ nhà</span></div>
                  <div className="flex items-center justify-between rounded-2xl bg-sky-50 px-3 py-2 ring-1 ring-sky-100"><span>Vi Văn B</span><span className="font-semibold text-sky-700">Áp lực</span></div>
                  <div className="flex items-center justify-between rounded-2xl bg-orange-50 px-3 py-2 ring-1 ring-orange-100"><span>Lý Thị C</span><span className="font-semibold text-orange-700">Ổn định</span></div>
                </div>
              </div>
            </section>
          )}

          {activeTab === "chat" && (
            <section key={activeTab} className="space-y-4 animate-[fadein_300ms_ease]">
              <div className="rounded-[2rem] border border-sky-100/80 bg-white/80 p-4 shadow-[0_10px_25px_rgba(14,165,233,0.08)] backdrop-blur-xl">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-500">Trạm Lắng Nghe AI</p>
                    <h2 className="mt-1 text-lg font-black text-slate-900 md:text-xl">Học sinh bấm 1 nút, AI phản hồi ngay</h2>
                    <p className="mt-1 text-sm text-slate-600">Thiết kế để học sinh rụt rè vẫn dễ bắt đầu.</p>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-br from-sky-100 to-emerald-100 p-3 text-sky-600 shadow-sm"><Bot className="h-5 w-5" /></div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {promptData.map((p) => { const Icon = p.icon; return (
                    <button key={p.title} onClick={() => handlePromptClick(p)} className={`rounded-[1.5rem] bg-gradient-to-br ${p.color} border border-white/80 p-3 text-left shadow-sm transition hover:shadow-md active:scale-[0.99]`}>
                      <div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2 text-slate-900"><div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/90 text-slate-700 shadow-sm"><Icon className="h-4 w-4" /></div><div className="text-sm font-black">{p.title}</div></div><ChevronRight className="h-4 w-4 text-slate-400" /></div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">{p.text}</p>
                    </button>
                  ); })}
                </div>
                <div className="mt-3 rounded-2xl bg-slate-50 p-3 text-xs text-slate-500 ring-1 ring-slate-100">
                  Trạng thái ChatGPT: <span className="font-semibold text-emerald-600">{apiStatus}</span>
                </div>
              </div>
              <div className="rounded-[2rem] border border-white/70 bg-white/85 p-4 shadow-[0_12px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl">
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-700"><MessageCircleHeart className="h-4 w-4 text-emerald-500" /> Hộp thoại riêng tư</div>
                <div className="space-y-3">
                  {chatMessages.map((msg, idx) => (
                    <div key={idx} className={`max-w-[88%] rounded-[1.6rem] px-4 py-3 text-sm leading-relaxed shadow-sm ${msg.role === "assistant" ? "bg-gradient-to-br from-emerald-50 to-white text-slate-700 ring-1 ring-emerald-100" : "ml-auto bg-gradient-to-r from-sky-500 to-cyan-500 text-white"}`}>{msg.text}</div>
                  ))}
                  {activePrompt && (
                    <div className="max-w-[88%] rounded-[1.6rem] bg-gradient-to-br from-emerald-50 to-white px-4 py-3 text-sm leading-relaxed text-slate-700 ring-1 ring-emerald-100 shadow-sm">
                      <span className="mr-1 inline-flex h-2 w-2 animate-pulse rounded-full bg-emerald-400 align-middle" />
                      {typingText || "Chị đang trả lời..."}
                    </div>
                  )}
                </div>
                <div className="mt-4 rounded-[1.5rem] bg-slate-50 p-3 text-sm text-slate-600 ring-1 ring-slate-100">{activePrompt ? <div className="flex items-start gap-2"><PanelTopOpen className="mt-0.5 h-4 w-4 text-emerald-500" /><p>AI đang trả lời với giọng điệu ấm áp, không phán xét và luôn xưng hô Chị - Em.</p></div> : <div className="flex items-start gap-2"><ClipboardList className="mt-0.5 h-4 w-4 text-sky-500" /><p>Chọn một tình huống bên trên để xem phản hồi mẫu ngay lập tức.</p></div>}</div>
                <div className="mt-3 flex gap-2">
                  <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} className="flex-1 rounded-[1.5rem] border border-slate-200/80 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:ring-4 focus:ring-sky-100" placeholder="Hoặc em có thể tự gõ..." />
                  <button onClick={async () => { const reply = await sendToChatGPT(chatInput || "Em cần một lời động viên dịu dàng."); setChatMessages((prev) => [...prev, { role: "assistant", text: reply }]); setLastAction("Đã gửi câu hỏi đến ChatGPT"); }} className="rounded-[1.5rem] bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-500 px-4 py-3 text-sm font-bold text-white shadow-[0_14px_30px_rgba(14,165,233,0.25)]">Gửi</button>
                </div>
              </div>
            </section>
          )}

          {activeTab === "roleplay" && (
            <section className="space-y-4 animate-[fadein_300ms_ease]">
              <div className="rounded-[2rem] border border-orange-100/80 bg-white/85 p-4 shadow-[0_10px_25px_rgba(251,146,60,0.08)] backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100 p-3 text-orange-600 shadow-sm"><ArrowLeftRight className="h-5 w-5" /></div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-500">Đóng vai Ứng xử</p>
                    <h2 className="mt-1 text-lg font-black text-slate-900 md:text-xl">Luyện kỹ năng sống an toàn khi ở trọ</h2>
                    <p className="mt-1 text-sm text-slate-600">Học sinh chọn phương án phù hợp để được khen ngợi ngay.</p>
                  </div>
                </div>
                <div className="mt-4 rounded-[1.75rem] bg-gradient-to-br from-orange-50 via-amber-50 to-white p-4 ring-1 ring-orange-100">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-orange-600"><BellRing className="h-4 w-4" /> Tình huống</div>
                  <p className="mt-3 text-base font-bold leading-relaxed text-slate-800">{scenario.title}</p>
                </div>
                <div className="mt-4 space-y-3">
                  {scenario.options.map((opt) => (
                    <button key={opt.id} onClick={() => handleScenarioChoice(opt.id)} className={`w-full rounded-[1.5rem] border px-4 py-4 text-left text-sm transition active:scale-[0.99] ${opt.id === "b" ? "border-emerald-200 bg-emerald-50/90 text-slate-800 shadow-sm" : "border-slate-200 bg-white text-slate-700 shadow-sm"}`}>
                      <div className="flex items-start gap-3 font-semibold"><span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-black text-white ${opt.id === "b" ? "bg-emerald-500" : "bg-slate-900"}`}>{opt.id.toUpperCase()}</span><span className="flex-1 leading-relaxed">{opt.label}</span></div>
                    </button>
                  ))}
                </div>
                {scenarioResult && <div className="mt-4 rounded-[1.75rem] bg-gradient-to-br from-emerald-50 to-white p-4 text-sm text-emerald-900 ring-1 ring-emerald-100 shadow-sm"><div className="flex items-center gap-2 font-bold"><PartyPopper className="h-4 w-4" /> Phản hồi AI</div><p className="mt-2 leading-relaxed">{scenarioResult}</p></div>}
              </div>
              <div className="rounded-[2rem] border border-sky-100/80 bg-white/85 p-4 shadow-[0_10px_25px_rgba(14,165,233,0.08)] backdrop-blur-xl">
                <div className="flex items-center gap-2 text-slate-900"><div className="rounded-2xl bg-gradient-to-br from-sky-100 to-emerald-100 p-2 text-sky-600"><BriefcaseBusiness className="h-5 w-5" /></div><h3 className="text-base font-black">Định hướng nghề nghiệp</h3></div>
                <p className="mt-1 text-sm text-slate-600">Nhập sở thích của em để nhận gợi ý thực tế với vùng cao.</p>
                <input value={careerInput} onChange={(e) => setCareerInput(e.target.value)} className="mt-3 w-full rounded-[1.5rem] border border-slate-200/80 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:ring-4 focus:ring-sky-100" placeholder="Ví dụ: thích trẻ em, thích chụp ảnh, thích cây cối..." />
                <button onClick={handleCareerAsk} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-[1.5rem] bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-500 px-4 py-3 text-sm font-bold text-white shadow-[0_14px_30px_rgba(14,165,233,0.22)]"> <BrainCircuit className="h-4 w-4" /> Hỏi AI</button>
                {careerResult && <div className="mt-4 rounded-[1.5rem] bg-gradient-to-br from-sky-50 to-white p-4 text-sm leading-relaxed text-slate-700 ring-1 ring-sky-100 shadow-sm">{careerResult}</div>}
              </div>
            </section>
          )}

          {activeTab === "teacher" && (
            <section className="animate-[fadein_300ms_ease]">
              <TeacherDashboard teacher={currentUser} />
            </section>
          )}
          </div>
        </main>

        <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/70 bg-white/75 backdrop-blur-2xl lg:hidden">
          <div className="mx-auto flex max-w-md items-center justify-around px-3 py-3 safe-area-pb">
            {visibleTabs.map((tab) => { const Icon = tab.icon; const active = activeTab === tab.id; return (<button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex w-full flex-col flex-1 items-center justify-center gap-1 mx-1 rounded-2xl px-2 py-2 text-[11px] font-bold transition duration-300 ${active ? "bg-gradient-to-b from-emerald-500 to-sky-500 text-white shadow-[0_10px_24px_rgba(16,185,129,0.28)]" : "bg-white/70 text-slate-500 ring-1 ring-slate-100"}`}><Icon className="h-5 w-5" /><span>{tab.label}</span></button>); })}
          </div>
        </nav>
      </div>

      {showThanks && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/35 px-6 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-[2rem] border border-white/60 bg-white p-5 text-center shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-sky-100 text-emerald-600 shadow-sm"><HeartHandshake className="h-8 w-8" /></div>
            <h3 className="mt-4 text-lg font-black text-slate-900">Cảm ơn em đã chia sẻ</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">Cô và Bạn Đồng Hành luôn ở đây lắng nghe em!</p>
            <button onClick={() => setShowThanks(false)} className="mt-4 inline-flex items-center gap-2 rounded-[1.25rem] bg-slate-900 px-4 py-2.5 text-sm font-bold text-white"><X className="h-4 w-4" /> Đóng</button>
          </div>
        </div>
      )}

      {showWeeklyStats && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/40 px-6 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-[2rem] border border-white/60 bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-500">Thống kê tuần</p>
                <h3 className="mt-1 text-lg font-black text-slate-900">Nhiệt độ lớp 11D3</h3>
              </div>
              <button onClick={() => setShowWeeklyStats(false)} className="rounded-full bg-slate-100 p-2 text-slate-600"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl bg-emerald-50 p-3"><p className="text-2xl font-black text-emerald-700">14</p><p className="text-[11px] text-slate-500">Lượt check-in</p></div>
              <div className="rounded-2xl bg-sky-50 p-3"><p className="text-2xl font-black text-sky-700">2</p><p className="text-[11px] text-slate-500">Nguy cơ cao</p></div>
              <div className="rounded-2xl bg-orange-50 p-3"><p className="text-2xl font-black text-orange-700">9</p><p className="text-[11px] text-slate-500">Đang ổn định</p></div>
            </div>
            <div className="mt-4 rounded-[1.5rem] bg-gradient-to-br from-emerald-50 to-sky-50 p-4 text-sm leading-relaxed text-slate-700 ring-1 ring-emerald-100">Gợi ý tuần này: tiếp tục gọi điện cho phụ huynh nhóm trọ, ưu tiên gặp riêng học sinh nhắc đến bỏ học, khuyến khích các em ngủ sớm và ăn uống đủ bữa.</div>
          </div>
        </div>
      )}

      {teacherPopup && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/35 px-6 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-[2rem] border border-white/60 bg-white p-5 text-center shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-rose-100 to-orange-100 text-rose-600 shadow-sm"><GraduationCap className="h-8 w-8" /></div>
            <h3 className="mt-4 text-lg font-black text-slate-900">AI đã soạn thư xong</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">Thư mẫu đã sẵn sàng để giáo viên dùng minh chứng và gửi nhóm Zalo phụ huynh.</p>
            <button onClick={() => setTeacherPopup(false)} className="mt-4 inline-flex items-center gap-2 rounded-[1.25rem] bg-slate-900 px-4 py-2.5 text-sm font-bold text-white"><X className="h-4 w-4" /> Đóng</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
