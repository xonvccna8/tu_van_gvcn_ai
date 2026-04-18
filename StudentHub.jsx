import React, { useState, useEffect, useRef } from "react";
import {
  Heart, Bot, Send, Smile, Frown, Coffee, Flame,
  Home, MessageCircle, Theater, Sparkles, ChevronRight,
  X, Check, Volume2, Mic, Star, Moon, Sun, Leaf,
  AlertCircle, HeartHandshake, BookOpen, ShieldCheck,
  ArrowRight, RefreshCw
} from "lucide-react";

// ── Mood data ──
const MOODS = [
  { emoji: "😊", label: "Vui / Ổn", color: "from-emerald-400 to-teal-500", bg: "bg-emerald-50", border: "border-emerald-200", hint: "Tốt lắm! Hôm nay em thế nào?" },
  { emoji: "😔", label: "Nhớ nhà", color: "from-sky-400 to-blue-500",     bg: "bg-sky-50",     border: "border-sky-200",     hint: "Chị ở đây với em, em cứ kể nhé." },
  { emoji: "😰", label: "Áp lực",  color: "from-amber-400 to-orange-500", bg: "bg-amber-50",   border: "border-amber-200",   hint: "Hít thở sâu — em không một mình đâu." },
  { emoji: "😠", label: "Mâu thuẫn",color:"from-rose-400 to-pink-500",   bg: "bg-rose-50",    border: "border-rose-200",    hint: "Kể chị nghe, chị sẽ giúp em tìm cách." },
];

// ── Quick prompts ──
const PROMPTS = [
  { icon: "🏠", label: "Nhớ nhà",    text: "Chị ơi, em nhớ nhà quá, cuối tuần này không có xe về bản.",   reply: "Chị nghe em, nhớ nhà là cảm xúc rất bình thường khi sống xa gia đình. Tối nay em thử: rửa mặt nước lạnh, uống nước ấm, gọi hoặc nhắn tin cho bố mẹ dù chỉ 2 phút. Viết ra 1 điều em làm tốt hôm nay. Em không yếu đâu — em đang rất dũng cảm đấy! Chị ở đây với em nhé. 💙" },
  { icon: "📚", label: "Áp lực học", text: "Em sợ không theo kịp các bạn, bài vở khó quá.",               reply: "Chị hiểu cảm giác đó. Tiến bộ không cần phải nhanh, chỉ cần đều. Em thử chia bài thành từng phần nhỏ, mỗi ngày hỏi cô 1 câu, học nhóm 2 người. Mỗi lần em không bỏ cuộc là em đang thắng chính mình rồi đó. Chị tin em làm được! 🌱" },
  { icon: "👥", label: "Bạn bè",     text: "Bạn cùng phòng lấy đồ em không xin, em ngại nói lắm.",        reply: "Chị hiểu, ngại là bình thường. Em thử nói nhẹ nhàng, riêng tư: 'Mình buồn khi đồ của mình bị lấy mà chưa xin. Bạn nhắn mình trước nhé.' Nếu ngại nói trực tiếp, nhắn tin trước cũng được. Bảo vệ ranh giới của mình không phải ích kỷ, đó là điều cần thiết. 💪" },
  { icon: "🌅", label: "Tương lai",  text: "Nhà em nghèo, em tính bỏ học đi làm kiếm tiền giúp gia đình.", reply: "Chị trân trọng sự thật lòng của em. Em chưa cần quyết định trong lúc mệt nhất. Có những hướng rất thực tế: du lịch cộng đồng, lâm nghiệp, sư phạm cắm bản, nông nghiệp kỹ thuật – phù hợp với vùng của em và không cần xa nhà quá. Em hãy nói chuyện với cô chủ nhiệm, vì cô luôn muốn giúp em. Con đường của em vẫn đang mở. 🌟" },
];

// ── Roleplay scenario ──
const SCENARIO = {
  title: "22h đêm, bạn rủ em ra quán net gần nhà trọ chơi game. Em sẽ làm gì?",
  options: [
    { id: "a", text: "Ngại bạn nên đi một lát cho vui.",       icon: "😬" },
    { id: "b", text: "Nhắn tin từ chối khéo, rồi đi ngủ sớm.", icon: "😴" },
  ],
  feedback: {
    a: { ok: false, text: "Chị hiểu việc từ chối bạn bè rất khó. Nhưng đêm khuya, xa nhà, lại đang học kỳ… em xứng đáng được nghỉ ngơi an toàn hơn. Em thử nói: 'Mình mệt quá bạn ơi, hẹn dịp khác nhé!' — ngắn gọn, không cần giải thích nhiều. 💙" },
    b: { ok: true,  text: "Tuyệt vời! Em đã biết bảo vệ bản thân và ưu tiên sức khoẻ. Từ chối khéo không làm mất bạn — bạn tốt sẽ hiểu. Em đang lớn lên rất trưởng thành đó! ✨" },
  },
};

// ── Tips ──
const TIPS = [
  { icon: "🌬️", text: "Thở 4 – 7 – 8: hít vào 4 giây, giữ 7 giây, thở ra 8 giây. Làm 3 lần khi căng thẳng." },
  { icon: "📝", text: "Mỗi tối viết 1 điều tốt em làm hôm nay. Dù nhỏ — vẫn đáng trân trọng." },
  { icon: "🚶", text: "Đi bộ 10 phút quanh khu trọ giúp não thư giãn hơn nhiều loại thuốc." },
  { icon: "💬", text: "Khi buồn, cứ nhắn tin cho chị. Đây là không gian riêng tư, không ai biết." },
  { icon: "🌙", text: "Ngủ đủ 7-8 tiếng là cách tốt nhất để não em tự phục hồi mỗi ngày." },
];

const API_URL = "http://localhost:8787/api/chat";

async function askAI(message) {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    if (!res.ok) throw new Error();
    const d = await res.json();
    return d.reply || null;
  } catch {
    return null;
  }
}

export default function StudentHub({ student, onLogout }) {
  const [tab, setTab]           = useState("home");   // home | chat | play
  const [mood, setMood]         = useState(null);
  const [moodSent, setMoodSent] = useState(false);
  const [messages, setMessages] = useState([
    { role: "ai", text: `Chào ${student?.name?.split(" ").pop() || "em"} 👋 Chị là Bạn Đồng Hành của em. Hôm nay em thế nào? Có điều gì muốn kể không?` },
  ]);
  const [input, setInput]       = useState("");
  const [sending, setSending]   = useState(false);
  const [choice, setChoice]     = useState(null);
  const [tipIdx, setTipIdx]     = useState(0);
  const chatRef                 = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setTipIdx(n => (n + 1) % TIPS.length), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, sending]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    const userMsg = text.trim();
    setInput("");
    setMessages(p => [...p, { role: "user", text: userMsg }]);
    setSending(true);

    // Check if it matches a quick prompt
    const match = PROMPTS.find(p => p.text === userMsg);
    let reply = match?.reply || null;
    if (!reply) reply = await askAI(userMsg);
    if (!reply) {
      // fallback
      const lo = userMsg.toLowerCase();
      if (lo.includes("nhớ nhà") || lo.includes("buồn")) reply = PROMPTS[0].reply;
      else if (lo.includes("bài") || lo.includes("học") || lo.includes("áp lực")) reply = PROMPTS[1].reply;
      else if (lo.includes("bạn") || lo.includes("bạn cùng")) reply = PROMPTS[2].reply;
      else if (lo.includes("bỏ học") || lo.includes("nghỉ học") || lo.includes("tương lai")) reply = PROMPTS[3].reply;
      else reply = "Chị đã đọc và cảm nhận được những gì em chia sẻ. Em không một mình đâu. Hãy kể thêm để chị hiểu hơn nhé? 💙";
    }

    setTimeout(() => {
      setMessages(p => [...p, { role: "ai", text: reply }]);
      setSending(false);
    }, 700);
  };

  const handlePrompt = (p) => {
    setTab("chat");
    setTimeout(() => sendMessage(p.text), 100);
  };

  const handleMoodSend = () => {
    if (!mood) return;
    setMoodSent(true);
    const prompt = MOODS[mood].hint;
    setTab("chat");
    setTimeout(() => sendMessage(prompt), 200);
  };

  // ─── STYLE BASE ───
  const pill = "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold";

  return (
    <div className="relative flex min-h-screen flex-col bg-gradient-to-br from-emerald-50 via-white to-teal-50 font-['Plus_Jakarta_Sans',sans-serif] overflow-hidden">
      <style>{`
        @keyframes popIn {from{opacity:0;transform:scale(0.85) translateY(8px)} to{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes fadeUp {from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)}}
        @keyframes pulse2 {0%,100%{transform:scale(1)} 50%{transform:scale(1.06)}}
        @keyframes float {0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)}}
        .pop-in  { animation: popIn  0.35s cubic-bezier(0.16,1,0.3,1) forwards }
        .fade-up { animation: fadeUp 0.3s  cubic-bezier(0.16,1,0.3,1) forwards }
        .float   { animation: float  4s ease-in-out infinite }
        .chat-bubble { animation: popIn 0.25s ease forwards }
      `}</style>

      {/* ── BACKGROUND BLOBS ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="float absolute -top-24 -left-24 h-64 w-64 rounded-full bg-emerald-200/30 blur-3xl"/>
        <div className="float absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-teal-200/30 blur-3xl" style={{animationDelay:"2s"}}/>
      </div>

      {/* ── HEADER ── */}
      <header className="relative z-10 px-5 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/25 text-white font-black text-lg">
              {student?.name?.charAt(0) || "HS"}
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-600">Bạn Đồng Hành 11D3</p>
              <p className="text-sm font-black text-slate-800">{student?.name?.split(" ").slice(-2).join(" ") || "Học sinh"}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-2xl bg-emerald-50 border border-emerald-100 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"/>
              <span className="text-xs font-bold text-emerald-700">AI online</span>
            </div>
            <button onClick={onLogout} className="rounded-2xl border border-slate-200 bg-white p-2 text-slate-400 hover:text-slate-600 transition">
              <X className="h-4 w-4"/>
            </button>
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT ── */}
      <main className="relative z-10 flex-1 px-5 pb-28 overflow-y-auto">

        {/* ════ HOME TAB ════ */}
        {tab === "home" && (
          <div className="fade-up space-y-5">
            {/* Hero card */}
            <div className="relative overflow-hidden rounded-3xl p-6 text-white" style={{background:"linear-gradient(135deg,#059669 0%,#0d9488 60%,#0891b2 100%)"}}>
              <div className="absolute right-4 top-4 text-5xl opacity-20 select-none">💚</div>
              <p className="text-xs font-bold uppercase tracking-widest opacity-75 mb-1">Trạm tâm lý riêng của em</p>
              <h1 className="text-2xl font-black leading-snug">Chào em 👋<br/><span className="opacity-80 text-lg font-semibold">Hôm nay em cảm thấy thế nào?</span></h1>
              <p className="mt-2 text-sm opacity-70">Chọn tâm trạng để chị có thể lắng nghe và hỗ trợ em kịp thời nhé.</p>
            </div>

            {/* ── Mood check-in ── */}
            {!moodSent ? (
              <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-rose-500"/>
                  <span className="text-sm font-black text-slate-800">Check-in tâm trạng hôm nay</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {MOODS.map((m, i) => (
                    <button key={m.label} onClick={() => setMood(i)}
                      className={`group relative rounded-2xl border-2 p-4 text-left transition-all duration-200 ${mood === i ? `${m.border} ${m.bg} scale-[1.03] shadow-md` : "border-slate-100 bg-slate-50 hover:border-slate-200"}`}>
                      <p className="text-3xl mb-2">{m.emoji}</p>
                      <p className="text-sm font-black text-slate-800">{m.label}</p>
                      {mood === i && <Check className="absolute top-3 right-3 h-4 w-4 text-emerald-600"/>}
                    </button>
                  ))}
                </div>
                <button onClick={handleMoodSend} disabled={mood === null}
                  className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 py-4 text-sm font-black text-white shadow-lg shadow-emerald-500/25 transition hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                  <MessageCircle className="h-4 w-4"/> Chat với Bạn Đồng Hành ngay
                </button>
              </div>
            ) : (
              <div className="rounded-3xl bg-emerald-50 border border-emerald-200 p-5 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white"><Check className="h-6 w-6"/></div>
                <div>
                  <p className="font-black text-emerald-800">Đã gửi tâm trạng ✨</p>
                  <p className="text-xs text-emerald-600 mt-0.5">Chị đang lắng nghe em. Vào Chat để xem phản hồi!</p>
                </div>
              </div>
            )}

            {/* ── Quick SOS prompts ── */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 px-1">Em đang gặp phải điều gì?</p>
              {PROMPTS.map(p => (
                <button key={p.label} onClick={() => handlePrompt(p)}
                  className="group w-full flex items-center justify-between rounded-2xl bg-white border border-slate-100 shadow-sm px-4 py-3.5 transition hover:border-emerald-200 hover:bg-emerald-50">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{p.icon}</span>
                    <span className="text-sm font-bold text-slate-800">{p.label}</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-emerald-500 transition"/>
                </button>
              ))}
            </div>

            {/* ── Tip of day ── */}
            <div className="rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 p-5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-amber-600 mb-2">💡 Mẹo nhỏ hôm nay</p>
              <p className="text-sm font-semibold text-slate-700 leading-relaxed transition-all duration-500">{TIPS[tipIdx].icon} {TIPS[tipIdx].text}</p>
            </div>
          </div>
        )}

        {/* ════ CHAT TAB ════ */}
        {tab === "chat" && (
          <div className="fade-up flex flex-col h-full">
            {/* Chat header */}
            <div className="flex items-center gap-3 mb-4 rounded-2xl bg-white border border-slate-100 shadow-sm px-4 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md">
                <Bot className="h-5 w-5"/>
              </div>
              <div>
                <p className="text-sm font-black text-slate-800">Bạn Đồng Hành AI</p>
                <p className="text-[11px] text-emerald-600 font-semibold">Luôn sẵn sàng lắng nghe em · Bảo mật tuyệt đối</p>
              </div>
            </div>

            {/* Messages */}
            <div ref={chatRef} className="flex-1 space-y-3 overflow-y-auto pb-4" style={{maxHeight:"52vh"}}>
              {messages.map((m, i) => (
                <div key={i} className={`chat-bubble flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  {m.role === "ai" && (
                    <div className="mr-2 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-xs shadow-md">
                      <HeartHandshake className="h-4 w-4"/>
                    </div>
                  )}
                  <div className={`max-w-[80%] rounded-3xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    m.role === "user"
                      ? "rounded-br-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white"
                      : "rounded-bl-lg bg-white border border-slate-100 text-slate-700"
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {sending && (
                <div className="flex justify-start">
                  <div className="mr-2 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md">
                    <HeartHandshake className="h-4 w-4"/>
                  </div>
                  <div className="rounded-3xl rounded-bl-lg bg-white border border-slate-100 px-5 py-4 shadow-sm">
                    <div className="flex gap-1.5">
                      {[0,1,2].map(i=><span key={i} className="h-2 w-2 rounded-full bg-emerald-400 animate-bounce" style={{animationDelay:`${i*0.15}s`}}/>)}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick prompts chips */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {PROMPTS.map(p => (
                <button key={p.label} onClick={() => sendMessage(p.text)}
                  className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition">
                  {p.icon} {p.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="mt-2 flex items-end gap-2">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
                placeholder="Em nhắn gì đó nhé..."
                rows={1}
                className="flex-1 resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-50 placeholder:text-slate-400 max-h-28 overflow-y-auto"
              />
              <button onClick={() => sendMessage(input)} disabled={!input.trim() || sending}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25 transition hover:scale-105 active:scale-95 disabled:opacity-40">
                <Send className="h-4 w-4"/>
              </button>
            </div>
          </div>
        )}

        {/* ════ ROLEPLAY TAB ════ */}
        {tab === "play" && (
          <div className="fade-up space-y-5">
            {/* Header */}
            <div className="rounded-3xl bg-gradient-to-br from-violet-500 to-purple-600 p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-widest opacity-75 mb-1">🎭 Luyện ứng xử</p>
              <h2 className="text-xl font-black leading-snug">Thử thách tình huống thực tế</h2>
              <p className="mt-1 text-sm opacity-75">Chọn phương án — nhận phản hồi ngay từ AI.</p>
            </div>

            {/* Scenario */}
            <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-violet-100 text-violet-600"><AlertCircle className="h-4 w-4"/></div>
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600">Tình huống</span>
              </div>
              <p className="text-base font-bold text-slate-800 leading-relaxed">{SCENARIO.title}</p>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {SCENARIO.options.map(opt => (
                <button key={opt.id} onClick={() => setChoice(opt.id)}
                  className={`w-full rounded-2xl border-2 p-4 text-left transition-all duration-200 ${
                    choice === opt.id
                      ? opt.id === "b" ? "border-emerald-400 bg-emerald-50" : "border-rose-300 bg-rose-50"
                      : "border-slate-100 bg-white hover:border-slate-200"}`}>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{opt.icon}</span>
                    <span className="text-sm font-semibold text-slate-800">{opt.text}</span>
                    {choice === opt.id && (
                      <div className="ml-auto">
                        {opt.id === "b" ? <Check className="h-5 w-5 text-emerald-600"/> : <X className="h-5 w-5 text-rose-500"/>}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Feedback */}
            {choice && (
              <div className={`rounded-3xl border p-5 space-y-2 ${SCENARIO.feedback[choice].ok ? "bg-emerald-50 border-emerald-200" : "bg-amber-50 border-amber-200"}`}>
                <div className="flex items-center gap-2">
                  <Sparkles className={`h-4 w-4 ${SCENARIO.feedback[choice].ok ? "text-emerald-600" : "text-amber-600"}`}/>
                  <span className={`text-xs font-bold uppercase tracking-wider ${SCENARIO.feedback[choice].ok ? "text-emerald-700" : "text-amber-700"}`}>
                    {SCENARIO.feedback[choice].ok ? "Tuyệt vời!" : "Chị có góp ý nhỏ"}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-700 leading-relaxed">{SCENARIO.feedback[choice].text}</p>
                <button onClick={() => setChoice(null)} className="mt-2 flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-700 transition">
                  <RefreshCw className="h-3.5 w-3.5"/> Thử lại
                </button>
              </div>
            )}

            {/* Tips box */}
            <div className="rounded-3xl bg-gradient-to-br from-sky-50 to-indigo-50 border border-sky-100 p-5">
              <p className="text-xs font-bold text-sky-600 mb-2 uppercase tracking-wider">💡 Mẹo sống xa nhà</p>
              <ul className="space-y-2">
                {["Luôn báo người thân khi ra ngoài buổi tối", "Không đi 1 mình sau 21h", "Lưu số cô giáo trong điện thoại"].map(t => (
                  <li key={t} className="flex items-start gap-2 text-sm text-slate-700">
                    <ShieldCheck className="h-4 w-4 text-sky-500 shrink-0 mt-0.5"/>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* ── BOTTOM NAVIGATION ── */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-white/80 bg-white/90 backdrop-blur-xl shadow-[0_-8px_30px_rgba(0,0,0,0.06)]">
        <div className="mx-auto flex max-w-md items-center px-6 py-3 gap-2">
          {[
            { id: "home", icon: Home,          label: "Trang chủ" },
            { id: "chat", icon: MessageCircle, label: "Chat AI"   },
            { id: "play", icon: Theater,       label: "Tình huống" },
          ].map(t => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`flex flex-1 flex-col items-center gap-1 rounded-2xl py-2.5 text-[11px] font-bold transition-all duration-200 ${
                  active
                    ? "bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25"
                    : "text-slate-400 hover:text-slate-600"}`}>
                <Icon className="h-5 w-5"/>
                {t.label}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
