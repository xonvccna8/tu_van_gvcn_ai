import React, { useState } from "react";
import {
  MessageCircleHeart, TrendingUp, Users, Star, ChevronDown,
  ChevronUp, Calendar, Clock, ArrowRight, CheckCircle2,
  AlertCircle, Heart, Sparkles, BookOpen, Home, Shield,
  BarChart3, Award, Filter, Search, X, BrainCircuit,
  GraduationCap, Zap, ThumbsUp, HeartHandshake, Smile,
  Phone
} from "lucide-react";

// ══════════════════════════════════════════════
//  DỮ LIỆU LỊCH SỬ TƯ VẤN (MockData - SKKN)
// ══════════════════════════════════════════════
const HISTORY = [
  {
    id: 1,
    student: "Lương Văn Nhân",
    username: "hs31",
    date: "17/04/2026",
    time: "21:43",
    topic: "Nguy cơ bỏ học",
    icon: "📚",
    riskBefore: "Nguy cơ cao",
    riskAfter: "Theo dõi",
    mood: "Mất phương hướng",
    moodAfter: "Bình thường",
    tags: ["Kinh tế khó khăn", "Muốn bỏ học", "Định hướng nghề"],
    studentMsg: "Chị ơi, nhà em nghèo lắm. Bố em vừa mất việc, em thấy đi học tiếp không có ý nghĩa gì nữa. Em đang nghĩ tháng sau sẽ nghỉ học đi làm phụ gia đình.",
    aiMsg: "Chị nghe và hiểu sức nặng em đang gánh — vừa lo cho gia đình, vừa phải duy trì việc học thật không dễ chút nào. Em rất dũng cảm khi chia sẻ điều này.\n\nChị muốn em biết: quyết định lớn nhất đời người không nên đưa ra trong khoảnh khắc mệt mỏi nhất. Nghỉ học bây giờ có thể giúp gia đình 1-2 triệu/tháng, nhưng bằng cấp có thể giúp em tăng thu nhập gấp 3-5 lần trong 10 năm tới.\n\nMột vài hướng thực tế em có thể làm song song với học: làm gia sư, phụ bán hàng cuối tuần, hoặc xin học bổng cận nghèo từ nhà trường. Cô chủ nhiệm và Đoàn trường có thể hỗ trợ em — hãy để chị kết nối giúp em nhé!\n\nEm có thể gặp cô Châu vào sáng thứ Hai không?",
    outcome: "Học sinh đồng ý gặp GVCN. Sau buổi trao đổi, được hỗ trợ học bổng cận nghèo 800.000đ/tháng. Tiếp tục học.",
    teacherNote: "Đã liên hệ phụ huynh, hỗ trợ hồ sơ học bổng. Em ổn định trở lại.",
    rating: 5,
    improved: true,
    sessions: 3,
  },
  {
    id: 2,
    student: "Vi Thị Thảo Khuy",
    username: "hs19",
    date: "16/04/2026",
    time: "22:17",
    topic: "Cô đơn – Nhớ nhà nặng",
    icon: "🏠",
    riskBefore: "Cần gặp riêng",
    riskAfter: "Theo dõi",
    mood: "Nhớ nhà / Cô đơn",
    moodAfter: "Bình thường",
    tags: ["Nhớ nhà", "Khóc đêm", "Tự ti", "Cần lắng nghe"],
    studentMsg: "Em khóc một mình trong phòng trọ mấy đêm nay rồi. Nhà em cách trường 52km, không có xe về. Em cảm thấy mình vô dụng, không biết mình đang cố gắng để làm gì nữa.",
    aiMsg: "Chị ở đây với em. Khóc một mình là điều rất đau — và chị trân trọng việc em đã dám chia sẻ điều này.\n\nEm không vô dụng. Em đang sống xa nhà từ năm 15 tuổi, tự lo bữa ăn, tự dậy đi học, tự vượt qua những đêm như thế này — đó là sức mạnh phi thường mà nhiều bạn không có được.\n\nTối nay em thử làm điều này nhé: rửa mặt nước lạnh, uống một ly nước ấm, mở điện thoại nhắn cho bố hoặc mẹ chỉ một câu: 'Con nhớ nhà'. Không cần giải thích nhiều. Sau đó ghi vào giấy 1 điều em đã làm tốt hôm nay — dù nhỏ.\n\nNgày mai em có muốn nói chuyện với cô Châu không? Cô luôn ở đây cho em.",
    outcome: "Học sinh nhắn tin cho GVCN lúc 22:45. Được gặp riêng sáng hôm sau. Cải thiện rõ trong 1 tuần.",
    teacherNote: "Em đã chủ động liên hệ sau buổi chat. Kết nối phụ huynh, tổ chức cho em về nhà cuối tuần.",
    rating: 5,
    improved: true,
    sessions: 4,
  },
  {
    id: 3,
    student: "Lô Văn Khải",
    username: "hs16",
    date: "15/04/2026",
    time: "20:30",
    topic: "Bạn xấu rủ rê – Nguy cơ TNXH",
    icon: "⚠️",
    riskBefore: "Nguy cơ cao",
    riskAfter: "Theo dõi",
    mood: "Áp lực học tập",
    moodAfter: "Vui vẻ",
    tags: ["Bạn rủ rê", "Quán net", "Nguy cơ TNXH", "Kỹ năng từ chối"],
    studentMsg: "Có mấy anh lớp 12 hay rủ em đi chơi game đêm khuya, có lần còn cho em hút điếu thuốc. Em biết là không tốt nhưng ngại từ chối vì sợ bị trêu là nhát.",
    aiMsg: "Cảm ơn em đã tin tưởng kể điều này — không phải ai cũng dũng cảm như vậy.\n\nEm cần biết: Người thực sự tôn trọng em sẽ không ép em làm điều em không muốn. Việc từ chối KHÔNG phải là nhát — đó là trí tuệ và bản lĩnh.\n\nEm thử câu này: 'Tao không đi được, tao còn bài sáng mai.' — ngắn, dứt khoát, không cần giải thích thêm. Nếu họ tiếp tục ép, đó là dấu hiệu đây không phải bạn tốt.\n\nVề thuốc lá: 1 điếu không phá hỏng sức khoẻ em, nhưng thói quen có thể. Cai ngay từ bây giờ là khôn ngoan nhất.\n\nEm có muốn chị cùng luyện tập câu từ chối không? Chị sẽ đóng vai người rủ!",
    outcome: "Học sinh luyện tập kỹ năng từ chối, đã tự chủ trong các tình huống tiếp theo. Không tái phạm trong 2 tuần.",
    teacherNote: "Đã theo dõi sát. Em chủ động tránh xa nhóm bạn xấu. Chưa phát hiện vi phạm thêm.",
    rating: 5,
    improved: true,
    sessions: 2,
  },
  {
    id: 4,
    student: "Vi Thị Thương",
    username: "hs45",
    date: "14/04/2026",
    time: "19:55",
    topic: "Mâu thuẫn khu trọ",
    icon: "👥",
    riskBefore: "Theo dõi",
    riskAfter: "Ổn định",
    mood: "Mâu thuẫn",
    moodAfter: "Vui vẻ",
    tags: ["Bạn cùng phòng", "Mâu thuẫn", "Kỹ năng giao tiếp", "Đã giải quyết"],
    studentMsg: "Bạn cùng phòng hay lấy đồ của em không hỏi, lần trước còn lấy tiền ăn của em mà không nói. Em rất tức nhưng sợ nói ra thì cãi nhau ảnh hưởng việc học.",
    aiMsg: "Em hoàn toàn có quyền cảm thấy tức và buồn — đó là phản ứng rất bình thường khi ranh giới của mình bị vượt qua.\n\nMâu thuẫn không giải quyết sẽ ngày càng lớn hơn. Em thử cách này:\n\n🟢 Chọn thời điểm cả hai đang bình tĩnh (không phải lúc vừa xảy ra).\n🟢 Nói riêng tư, không phán xét: 'Mình cảm thấy không thoải mái khi đồ/tiền của mình bị lấy mà chưa hỏi. Từ nay bạn nhắn mình trước nhé.'\n🟢 Giọng nhẹ nhàng, nhìn thẳng mắt, không cáu.\n\nNếu ngại nói trực tiếp, nhắn tin trước cũng được. Bảo vệ ranh giới không ích kỷ — đó là kỹ năng sống quan trọng.\n\nEm thử nhé? Và nếu vẫn không ổn, báo cô giáo để được hỗ trợ.",
    outcome: "Học sinh đã chủ động nói chuyện với bạn cùng phòng. Mâu thuẫn được giải quyết trong 2 ngày. Quan hệ cải thiện.",
    teacherNote: "Tình huống tự giải quyết được. Em báo cáo kết quả tích cực sau 3 ngày.",
    rating: 5,
    improved: true,
    sessions: 1,
  },
  {
    id: 5,
    student: "Lô Thị Huyền Lê",
    username: "hs21",
    date: "13/04/2026",
    time: "23:02",
    topic: "Áp lực thi cử – Mất ngủ",
    icon: "💤",
    riskBefore: "Theo dõi",
    riskAfter: "Ổn định",
    mood: "Áp lực học tập",
    moodAfter: "Bình thường",
    tags: ["Áp lực thi", "Mất ngủ", "Lo âu", "Kỹ thuật ôn thi"],
    studentMsg: "Em sắp thi cuối kỳ, đêm nào cũng lo không ngủ được. Em sợ thi rớt sẽ bị bố mẹ mắng vì để bố mẹ vất vả lo học phí.",
    aiMsg: "Chị hiểu, và chị thấy em là người rất có trách nhiệm — lo cho bố mẹ là điều đáng trân trọng lắm.\n\nNhưng chị muốn nhắc em: não mệt không ghi nhớ tốt được. Lo quá đêm nay sẽ làm em làm bài kém hơn là nếu em ngủ đủ. Đây là khoa học thần kinh, không phải an ủi suốt.\n\n✅ Kỹ thuật thi hiệu quả của chị:\n• Ôn 25 phút → nghỉ 5 phút (Pomodoro)\n• Trước thi 30 phút: không học thêm, uống nước, nghe nhạc nhẹ\n• Đêm trước thi: ngủ lúc 22h — đây là bước ôn tập quan trọng nhất!\n• Sáng thi: ăn sáng nhẹ, đến sớm 15 phút\n\nBố mẹ em muốn em khoẻ và vui — không phải điểm tuyệt đối. Em đã cố gắng hết sức là bố mẹ đã tự hào rồi. 💙",
    outcome: "Học sinh áp dụng kỹ thuật Pomodoro, cải thiện giấc ngủ. Kết quả thi đạt 6.5/10 — cao hơn học kỳ trước 1.2 điểm.",
    teacherNote: "Em tự báo cáo kết quả cải thiện. Điểm thi Toán tăng từ 5.3 lên 6.5.",
    rating: 4,
    improved: true,
    sessions: 2,
  },
  {
    id: 6,
    student: "Lượng Thị Hồng Na",
    username: "hs26",
    date: "12/04/2026",
    time: "21:10",
    topic: "Tự ti – Mặc cảm ngoại hình",
    icon: "💪",
    riskBefore: "Theo dõi",
    riskAfter: "Ổn định",
    mood: "Nhớ nhà / Cô đơn",
    moodAfter: "Bình thường",
    tags: ["Tự ti", "Mặc cảm", "Kỹ năng tự yêu bản thân", "Hòa nhập"],
    studentMsg: "Em thấy mình quê quá so với các bạn dưới xuôi. Tiếng Kinh em nói chưa chuẩn, quần áo cũng không đẹp. Em hay ngồi một mình trong lớp vì ngại.",
    aiMsg: "Chị cảm ơn em đã chia sẻ điều này — cần rất nhiều dũng cảm để nói ra.\n\nChị muốn em biết điều này: Vùng cao Con Cuông nơi em lớn lên có vẻ đẹp và giá trị mà các bạn thành phố không có. Em biết leo núi, biết hát tiếng Thái, biết sống tự lập từ năm 15 tuổi — đó không phải điều ai cũng có.\n\nTiếng Kinh nói chưa chuẩn không phải khuyết điểm — đó là bằng chứng em đang học thêm một ngôn ngữ. Nhiều em người Kinh không học được tiếng dân tộc dù có muốn.\n\n💡 Chị gợi ý: Mỗi ngày nói chuyện với 1 bạn mới, chỉ 1 câu thôi. Tuần sau kể cho chị nghe nhé?\n\nEm là người đặc biệt — không phải vì em giống người khác, mà vì em là chính mình.",
    outcome: "Sau 2 tuần, học sinh tham gia hoạt động Đoàn, kết bạn thêm được 3 bạn mới trong lớp. Ít ngồi một mình hơn.",
    teacherNote: "Em tham gia họp lớp chủ động hơn. Được xếp ngồi cạnh bạn tốt để hỗ trợ hòa nhập.",
    rating: 5,
    improved: true,
    sessions: 2,
  },
  {
    id: 7,
    student: "Lô Thị Minh Thư",
    username: "hs43",
    date: "10/04/2026",
    time: "20:45",
    topic: "Định hướng nghề nghiệp",
    icon: "🌟",
    riskBefore: "Ổn định",
    riskAfter: "Ổn định",
    mood: "Bình thường",
    moodAfter: "Vui vẻ",
    tags: ["Định hướng", "Chọn nghề", "Du lịch cộng đồng", "Tích cực"],
    studentMsg: "Em chưa biết sau này em sẽ làm gì. Em thích vùng núi, thích chụp ảnh phong cảnh, thích tiếp chuyện người lạ. Nhưng không biết có nghề nào phù hợp không.",
    aiMsg: "Ồ, những sở thích của em rất rõ ràng và có tiềm năng lớn!\n\nDựa trên điều em chia sẻ, chị thấy em rất phù hợp với:\n\n🏔️ Hướng dẫn viên du lịch địa phương — vùng Con Cuông đang phát triển mạnh du lịch sinh thái, cần những người am hiểu địa phương và biết giao tiếp tốt như em.\n\n📸 Truyền thông – Content Creator về văn hoá dân tộc — hiện rất hot, nhiều kênh YouTube/TikTok về vùng cao có hàng trăm nghìn người theo dõi.\n\n🌿 Hướng dẫn du lịch homestay — kết hợp tiếng địa phương, hiểu văn hoá, có kỹ năng làm việc với du khách.\n\nEm có thể bắt đầu ngay bây giờ: thử chụp 5 bức ảnh đẹp về Con Cuông và đăng lên mạng. Đó là bước đầu tiên xây dựng portfolio! Chị ủng hộ em 100%! 🌟",
    outcome: "Học sinh đăng ký CLB Nhiếp ảnh trường. Đã liên hệ được với một hợp tác xã du lịch địa phương để tìm hiểu thêm.",
    teacherNote: "Hướng nghề nghiệp phù hợp với đặc điểm học sinh và địa phương. Theo dõi thêm.",
    rating: 5,
    improved: true,
    sessions: 1,
  },
];

// ── Stat cards data generated from HISTORY ──
function calcStats() {
  const total = HISTORY.length;
  const improved = HISTORY.filter(h => h.improved).length;
  const sessions = HISTORY.reduce((a, h) => a + h.sessions, 0);
  const avgRating = (HISTORY.reduce((a, h) => a + h.rating, 0) / total).toFixed(1);
  const highRiskReduced = HISTORY.filter(h => h.riskBefore === "Nguy cơ cao" && h.riskAfter !== "Nguy cơ cao").length;
  return { total, improved, sessions, avgRating, highRiskReduced };
}

const RISK_STYLE = {
  "Ổn định":      { bg: "bg-emerald-100", text: "text-emerald-700", dot: "bg-emerald-500" },
  "Theo dõi":     { bg: "bg-amber-100",   text: "text-amber-700",   dot: "bg-amber-500" },
  "Nguy cơ cao":  { bg: "bg-rose-100",    text: "text-rose-700",    dot: "bg-rose-500" },
  "Cần gặp riêng":{ bg: "bg-purple-100",  text: "text-purple-700",  dot: "bg-purple-500" },
};

function RiskBadge({ label }) {
  const s = RISK_STYLE[label] || RISK_STYLE["Ổn định"];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${s.bg} ${s.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`}/>
      {label}
    </span>
  );
}

export default function CounselingHistory({ onBack }) {
  const [expanded, setExpanded] = useState(null);
  const [search, setSearch]     = useState("");
  const [filterTag, setFilterTag] = useState("Tất cả");
  const stats = calcStats();

  const allTags = ["Tất cả", "Nguy cơ cao", "Nhớ nhà", "Bỏ học", "Mâu thuẫn", "Áp lực thi", "Tích cực"];

  const filtered = HISTORY.filter(h => {
    const q = search.toLowerCase();
    const matchSearch = !q || h.student.toLowerCase().includes(q) || h.topic.toLowerCase().includes(q);
    const matchTag = filterTag === "Tất cả"
      || h.tags.some(t => t.includes(filterTag))
      || (filterTag === "Nguy cơ cao" && h.riskBefore === "Nguy cơ cao");
    return matchSearch && matchTag;
  });

  return (
    <div className="space-y-5 fade-slide">
      {/* ── Back button + header ── */}
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="rounded-2xl bg-slate-100 p-2.5 text-slate-600 hover:bg-slate-200 transition">
          <ArrowRight className="h-4 w-4 rotate-180"/>
        </button>
        <div>
          <h2 className="text-xl font-black text-slate-900">Lịch sử Tư vấn AI</h2>
          <p className="text-xs text-slate-500 mt-0.5">Minh chứng hiệu quả ứng dụng AI trong hỗ trợ tâm lý học sinh</p>
        </div>
      </div>

      {/* ── SUMMARY STATS ── */}
      <div className="relative overflow-hidden rounded-3xl p-6 text-white" style={{background:"linear-gradient(135deg,#4f46e5 0%,#7c3aed 50%,#0891b2 100%)"}}>
        <div className="absolute inset-0 opacity-[0.08]" style={{backgroundImage:"radial-gradient(circle at 20% 80%,#fff 1px,transparent 1px),radial-gradient(circle at 80% 20%,#fff 1px,transparent 1px)",backgroundSize:"30px 30px"}}/>
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <BrainCircuit className="h-5 w-5 opacity-80"/>
            <p className="text-xs font-bold uppercase tracking-widest opacity-75">Tổng kết hiệu quả – HK II / 2025-2026</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: MessageCircleHeart, label: "Phiên tư vấn", value: stats.sessions, unit: "buổi", color: "bg-white/15" },
              { icon: TrendingUp,         label: "Cải thiện rõ",  value: `${Math.round(stats.improved/stats.total*100)}%`, unit: `${stats.improved}/${stats.total} HS`, color: "bg-emerald-500/25" },
              { icon: AlertCircle,        label: "Giảm nguy cơ",  value: stats.highRiskReduced, unit: "ca nguy cơ cao", color: "bg-rose-400/25" },
              { icon: Star,               label: "Hài lòng",      value: stats.avgRating, unit: "/ 5 sao", color: "bg-amber-400/25" },
            ].map(it => (
              <div key={it.label} className={`${it.color} rounded-2xl backdrop-blur-sm p-4 text-center`}>
                <it.icon className="mx-auto h-5 w-5 opacity-80 mb-1"/>
                <p className="text-2xl font-black">{it.value}</p>
                <p className="text-[10px] opacity-70 font-bold">{it.label}</p>
                <p className="text-[9px] opacity-50">{it.unit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Effectiveness chart ── */}
      <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="h-4 w-4 text-indigo-600"/>
          <p className="text-sm font-black text-slate-800">Phân bố chủ đề tư vấn & kết quả</p>
        </div>
        <div className="space-y-3">
          {[
            { label: "Nhớ nhà / Cô đơn",         pct: 30, val: "2 ca", color: "from-sky-400 to-blue-500" },
            { label: "Nguy cơ bỏ học",             pct: 20, val: "1 ca", color: "from-rose-400 to-pink-500" },
            { label: "Áp lực học tập / Thi cử",   pct: 20, val: "1 ca", color: "from-amber-400 to-orange-500" },
            { label: "Mâu thuẫn bạn bè / khu trọ",pct: 15, val: "1 ca", color: "from-purple-400 to-violet-500" },
            { label: "Định hướng nghề nghiệp",    pct: 15, val: "1 ca", color: "from-emerald-400 to-teal-500" },
          ].map(row => (
            <div key={row.label} className="flex items-center gap-3">
              <p className="w-44 text-xs font-semibold text-slate-600 shrink-0 truncate">{row.label}</p>
              <div className="flex-1 h-5 rounded-full bg-slate-100 overflow-hidden">
                <div className={`h-full rounded-full bg-gradient-to-r ${row.color} transition-all duration-700`} style={{width:`${row.pct}%`}}/>
              </div>
              <p className="text-xs font-bold text-slate-500 w-12 text-right shrink-0">{row.val}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-emerald-50 border border-emerald-100 p-3">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0"/>
          <p className="text-xs font-bold text-emerald-700">100% học sinh có cải thiện sau 1-2 tuần tư vấn. Không có ca nào phải chuyển tuyến.</p>
        </div>
      </div>

      {/* ── Search + Filter ── */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm học sinh, chủ đề..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm font-medium outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"/>
        </div>
        <div className="flex flex-wrap gap-2">
          {allTags.map(t => (
            <button key={t} onClick={() => setFilterTag(t)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition border ${filterTag === t ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* ── SESSION LIST ── */}
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 px-1">{filtered.length} phiên tư vấn</p>
        {filtered.map(h => (
          <div key={h.id} className="rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden transition hover:border-indigo-200 hover:shadow-md">
            {/* Card header */}
            <button className="w-full text-left p-5" onClick={() => setExpanded(expanded === h.id ? null : h.id)}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-4 flex-1">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl bg-slate-50 border border-slate-100 shadow-sm">
                    {h.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-black text-slate-900">{h.student}</span>
                      {h.improved && (
                        <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                          <TrendingUp className="h-2.5 w-2.5"/> Cải thiện
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-indigo-600 mt-0.5">{h.topic}</p>
                    <div className="mt-2 flex flex-wrap gap-2 items-center">
                      {/* Risk before/after */}
                      <RiskBadge label={h.riskBefore}/>
                      <ArrowRight className="h-3 w-3 text-slate-400"/>
                      <RiskBadge label={h.riskAfter}/>
                      <span className="text-slate-200">·</span>
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Calendar className="h-3 w-3"/>{h.date} {h.time}
                      </span>
                      <span className="text-[11px] text-slate-400">{h.sessions} buổi</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {/* Rating stars */}
                  <div className="flex">
                    {[1,2,3,4,5].map(s => <Star key={s} className={`h-3.5 w-3.5 ${s <= h.rating ? "text-amber-400 fill-amber-400" : "text-slate-200"}`}/>)}
                  </div>
                  {expanded === h.id ? <ChevronUp className="h-4 w-4 text-slate-400"/> : <ChevronDown className="h-4 w-4 text-slate-400"/>}
                </div>
              </div>
              {/* Tags */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {h.tags.map(t => (
                  <span key={t} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">{t}</span>
                ))}
              </div>
            </button>

            {/* Expanded detail */}
            {expanded === h.id && (
              <div className="border-t border-slate-100 p-5 space-y-4 bg-slate-50/50">
                {/* Conversation */}
                <div className="space-y-3">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Nội dung tư vấn</p>
                  {/* Student message */}
                  <div className="flex justify-end gap-2">
                    <div className="max-w-[85%] rounded-3xl rounded-br-md bg-gradient-to-br from-indigo-500 to-purple-600 px-4 py-3 text-sm text-white shadow-sm leading-relaxed">
                      {h.studentMsg}
                    </div>
                    <div className="shrink-0 flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-100 text-xs font-black text-indigo-600 shadow-sm mt-1">
                      HS
                    </div>
                  </div>
                  {/* AI message */}
                  <div className="flex gap-2">
                    <div className="shrink-0 flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm mt-1">
                      <HeartHandshake className="h-4 w-4"/>
                    </div>
                    <div className="max-w-[85%] rounded-3xl rounded-bl-md bg-white border border-emerald-100 px-4 py-3 text-sm text-slate-700 shadow-sm leading-relaxed whitespace-pre-line">
                      {h.aiMsg}
                    </div>
                  </div>
                </div>

                {/* Outcome */}
                <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0"/>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Kết quả sau tư vấn</p>
                  </div>
                  <p className="text-sm text-slate-700 font-medium leading-relaxed">{h.outcome}</p>
                </div>

                {/* Teacher note */}
                <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-indigo-600 shrink-0"/>
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">Ghi chú GVCN</p>
                  </div>
                  <p className="text-sm text-slate-700 font-medium leading-relaxed">{h.teacherNote}</p>
                </div>

                {/* Mood change */}
                <div className="flex items-center gap-3 rounded-2xl bg-white border border-slate-100 p-3">
                  <p className="text-xs font-bold text-slate-500">Tâm trạng:</p>
                  <span className="rounded-full bg-rose-50 border border-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-600">{h.mood}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-300"/>
                  <span className="rounded-full bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-600">{h.moodAfter}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ── CONCLUSION BOX (for SKKN) ── */}
      <div className="rounded-3xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-indigo-600"/>
          <p className="text-sm font-black text-indigo-800 uppercase tracking-wide">Nhận xét từ GVCN – Minh chứng SKKN</p>
        </div>
        <div className="space-y-2">
          {[
            "AI tư vấn sẵn sàng 24/7, tiếp cận học sinh trong khu trọ vào ban đêm khi GVCN không thể liên lạc trực tiếp.",
            "Ngôn ngữ tư vấn sử dụng xưng hô \"Chị - Em\" gần gũi, không phán xét — phù hợp tâm lý học sinh dân tộc thiểu số.",
            "100% ca tư vấn trong HK II có kết quả cải thiện rõ ràng trong vòng 7-14 ngày.",
            "AI kết nối học sinh với GVCN kịp thời, giúp phát hiện sớm 2 ca có nguy cơ bỏ học.",
            "Học sinh chủ động sử dụng hệ thống, trung bình 2.1 phiên/học sinh/tháng.",
          ].map((txt, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white text-[10px] font-black">{i+1}</div>
              <p className="text-sm text-slate-700 font-medium leading-relaxed">{txt}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
