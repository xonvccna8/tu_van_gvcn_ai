import React, { useState, useEffect } from "react";
import { seedClass11D3, STUDENTS_11D3 } from "./seedData.js";
import CounselingHistory from "./CounselingHistory.jsx";
import {
  School, Users, UserPlus, Plus, Trash2, Edit3, Search,
  TriangleAlert, CheckCircle2, AlertCircle, X, ChevronDown,
  Send, FileText, BarChart3, BookOpen, Phone, MapPin,
  GraduationCap, Heart, Zap, BrainCircuit, Save, FolderPlus,
  UsersRound, ArrowUpRight, Shield, Bell, TrendingUp, Eye,
  ChevronRight, Sparkles, Star, Award, ClipboardList, MessageCircleHeart
} from "lucide-react";

const STORAGE_KEY = "gvcn_classes";
const RISK_COLORS = {
  "Ổn định":     { bg: "bg-emerald-50",  border: "border-emerald-200", text: "text-emerald-700",  dot: "bg-emerald-500" },
  "Theo dõi":    { bg: "bg-amber-50",    border: "border-amber-200",   text: "text-amber-700",    dot: "bg-amber-500" },
  "Nguy cơ cao": { bg: "bg-rose-50",     border: "border-rose-200",    text: "text-rose-700",     dot: "bg-rose-500" },
  "Cần gặp riêng":{ bg:"bg-purple-50",  border: "border-purple-200",  text: "text-purple-700",   dot: "bg-purple-500" },
};
const ETHNICS = ["Dân tộc Thái", "Dân tộc Khơ Mú", "Dân tộc Đan Lai", "Dân tộc Kinh", "Dân tộc Mường", "Dân tộc Tày", "Khác"];
const STATUSES = ["Ở trọ", "Ký túc xá", "Ở nhà người thân", "Đi về hàng ngày"];
const MOODS = ["Vui vẻ", "Bình thường", "Nhớ nhà / Cô đơn", "Áp lực học tập", "Mâu thuẫn", "Mất phương hướng"];
const RISKS = ["Ổn định", "Theo dõi", "Nguy cơ cao", "Cần gặp riêng"];

const emptyStudent = { name: "", ethnic: ETHNICS[0], status: STATUSES[0], mood: MOODS[0], risk: RISKS[0], phone: "", note: "" };
const emptyClass   = { name: "", grade: "11", section: "", year: "2025-2026", students: [] };

function loadClasses() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
}
function saveClasses(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export default function TeacherDashboard({ teacher }) {
  const [classes, setClasses]           = useState(loadClasses);
  const [activeClassIdx, setActiveClassIdx] = useState(() => loadClasses().length > 0 ? 0 : null);
  const [view, setView]                 = useState(() => loadClasses().length > 0 ? "students" : "overview");
  const [search, setSearch]             = useState("");
  const [filterRisk, setFilterRisk]     = useState("Tất cả");
  const [studentForm, setStudentForm]   = useState(emptyStudent);
  const [editStudentIdx, setEditStudentIdx] = useState(null);
  const [classForm, setClassForm]       = useState(emptyClass);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [showClassDelete, setShowClassDelete]     = useState(null);
  const [letter, setLetter]             = useState("");
  const [toast, setToast]               = useState(null);
  const [showAccounts, setShowAccounts]  = useState(false);
  const [seedDone, setSeedDone]          = useState(false);

  // Auto-seed lần đầu nếu chưa có dữ liệu
  useEffect(() => {
    const existing = loadClasses();
    if (existing.length === 0) {
      const result = seedClass11D3();
      const seeded = loadClasses();
      setClasses(seeded);
      if (seeded.length > 0) {
        setActiveClassIdx(0);
        setView("students");
      }
      setSeedDone(true);
      setToast({ msg: `✅ Đã nhập ${result.total} HS lớp 11D3 · ${result.accountsAdded} tài khoản`, type: "success" });
    } else if (existing.length > 0 && activeClassIdx === null) {
      setActiveClassIdx(0);
      setView("students");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const activeClass = activeClassIdx !== null ? classes[activeClassIdx] : null;

  useEffect(() => { saveClasses(classes); }, [classes]);
  useEffect(() => {
    if (toast) { const t = setTimeout(() => setToast(null), 2500); return () => clearTimeout(t); }
  }, [toast]);

  const showToast = (msg, type = "success") => setToast({ msg, type });

  // ── Class operations ──
  const addClass = () => {
    if (!classForm.name.trim()) return;
    const newClass = { ...classForm, id: Date.now(), students: [] };
    const updated = [...classes, newClass];
    setClasses(updated);
    setActiveClassIdx(updated.length - 1);
    setClassForm(emptyClass);
    setView("students");
    showToast(`Tạo lớp "${newClass.name}" thành công`);
  };
  const deleteClass = (idx) => {
    const updated = classes.filter((_, i) => i !== idx);
    setClasses(updated);
    setActiveClassIdx(updated.length > 0 ? 0 : null);
    setShowClassDelete(null);
    setView("overview");
    showToast("Đã xóa lớp", "error");
  };
  const updateClass = (idx, patch) => {
    const updated = classes.map((c, i) => i === idx ? { ...c, ...patch } : c);
    setClasses(updated);
  };

  // ── Student operations ──
  const addOrEditStudent = () => {
    if (!studentForm.name.trim()) return;
    const updated = classes.map((c, i) => {
      if (i !== activeClassIdx) return c;
      const students = [...c.students];
      if (editStudentIdx !== null) students[editStudentIdx] = studentForm;
      else students.push({ ...studentForm, id: Date.now() });
      return { ...c, students };
    });
    setClasses(updated);
    setStudentForm(emptyStudent);
    setEditStudentIdx(null);
    setView("students");
    showToast(editStudentIdx !== null ? "Đã cập nhật học sinh" : "Đã thêm học sinh thành công");
  };
  const deleteStudent = (sIdx) => {
    const updated = classes.map((c, i) => {
      if (i !== activeClassIdx) return c;
      return { ...c, students: c.students.filter((_, si) => si !== sIdx) };
    });
    setClasses(updated);
    setShowDeleteConfirm(null);
    showToast("Đã xóa học sinh", "error");
  };
  const startEdit = (s, idx) => { setStudentForm({ ...s }); setEditStudentIdx(idx); setView("add-student"); };

  // ── Statistics ──
  const stats = activeClass ? {
    total: activeClass.students.length,
    risky: activeClass.students.filter(s => s.risk === "Nguy cơ cao").length,
    watchlist: activeClass.students.filter(s => s.risk === "Theo dõi").length,
    boarding: activeClass.students.filter(s => s.status === "Ở trọ" || s.status === "Ký túc xá").length,
    stable: activeClass.students.filter(s => s.risk === "Ổn định").length,
  } : {};

  const filteredStudents = (activeClass?.students || []).filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchRisk = filterRisk === "Tất cả" || s.risk === filterRisk;
    return matchSearch && matchRisk;
  });

  const generateLetter = () => {
    const risky = activeClass?.students.filter(s => s.risk === "Nguy cơ cao") || [];
    const text = `Kính gửi Quý Phụ huynh lớp ${activeClass?.name || ""},\n\nGiáo viên chủ nhiệm ${teacher?.name || "..."} trân trọng kính báo về tình hình lớp trong tuần này:\n\n📊 Thống kê:\n• Tổng sĩ số: ${stats.total} học sinh\n• Đang ổn định: ${stats.stable} em\n• Cần theo dõi thêm: ${stats.watchlist} em\n• Cần can thiệp sớm: ${stats.risky} em\n\n${risky.length > 0 ? `⚠️ Quý phụ huynh cần liên hệ trực tiếp với nhà trường về trường hợp của con em có diễn biến tâm lý cần hỗ trợ.\n\n` : ""}🌟 Đề nghị Quý phụ huynh:\n• Gọi điện hỏi thăm con em hàng ngày\n• Đảm bảo con ăn đủ bữa và ngủ đủ giấc\n• Động viên tinh thần, tránh tạo thêm áp lực học tập\n• Thông báo ngay cho giáo viên nếu phát hiện bất thường\n\nNhà trường và giáo viên chủ nhiệm luôn sẵn sàng đồng hành cùng gia đình.\n\nTrân trọng,\n${teacher?.name || "Giáo viên chủ nhiệm"}`;
    setLetter(text);
    setView("letter");
  };

  const InputField = ({ label, value, onChange, type = "text", placeholder, required }) => (
    <div>
      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">{label}{required && " *"}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 placeholder:text-slate-400"/>
    </div>
  );

  const SelectField = ({ label, value, onChange, options }) => (
    <div>
      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">{label}</label>
      <div className="relative">
        <select value={value} onChange={e => onChange(e.target.value)}
          className="w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50">
          {options.map(o => <option key={o}>{o}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/>
      </div>
    </div>
  );

  // ─────────── RENDER ───────────
  return (
    <div className="min-h-screen font-['Plus_Jakarta_Sans',sans-serif]">
      <style>{`
        @keyframes fadeSlide{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        @keyframes toastIn{from{opacity:0;transform:translateX(100%)}to{opacity:1;transform:translateX(0)}}
        .fade-slide{animation:fadeSlide 0.35s cubic-bezier(0.16,1,0.3,1) forwards}
        .toast-in{animation:toastIn 0.4s cubic-bezier(0.16,1,0.3,1) forwards}
        .card-hover{transition:all 0.25s;cursor:pointer}
        .card-hover:hover{transform:translateY(-3px);box-shadow:0 16px 40px rgba(99,102,241,0.12)}
      `}</style>

      {/* ── Toast notification ── */}
      {toast && (
        <div className={`toast-in fixed bottom-24 right-4 z-50 flex items-center gap-2.5 rounded-2xl px-5 py-3.5 text-sm font-bold text-white shadow-2xl lg:bottom-6 ${toast.type === "error" ? "bg-rose-500" : "bg-emerald-500"}`}>
          {toast.type === "error" ? <X className="h-4 w-4"/> : <CheckCircle2 className="h-4 w-4"/>}
          {toast.msg}
        </div>
      )}

      {/* ══════════════════════ OVERVIEW (no class selected) ══════════════════════ */}
      {!activeClass && view !== "add-class" && (
        <div className="fade-slide space-y-6 p-1">
          {/* Hero Banner */}
          <div className="relative overflow-hidden rounded-3xl p-6 text-white" style={{background:"linear-gradient(135deg,#4f46e5 0%,#7c3aed 50%,#0891b2 100%)"}}>
            <div className="absolute inset-0 opacity-10" style={{backgroundImage:"radial-gradient(circle at 20% 80%,#fff 1px,transparent 1px),radial-gradient(circle at 80% 20%,#fff 1px,transparent 1px)",backgroundSize:"40px 40px"}}/>
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-xs font-bold uppercase tracking-widest backdrop-blur-sm mb-4">
                <GraduationCap className="h-3.5 w-3.5"/> Dashboard GVCN
              </div>
              <h2 className="text-3xl font-black">Quản lý Lớp học<br/><span className="opacity-70 text-2xl font-semibold">Chào {teacher?.name || "Thầy/Cô"} 👋</span></h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed opacity-80">Tạo lớp học và thêm học sinh thật để theo dõi tâm lý, sinh hoạt và đồng hành cùng các em một cách khoa học.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button onClick={()=>{
                  const r = seedClass11D3();
                  const updated = loadClasses();
                  setClasses(updated);
                  if (updated.length > 0 && activeClassIdx === null) setActiveClassIdx(0);
                  showToast(`✅ Đã nhập 49 HS lớp 11D3 · ${r.accountsAdded} tài khoản mới`);
                }} className="flex items-center gap-2 rounded-2xl bg-white/20 px-5 py-2.5 text-sm font-bold backdrop-blur-sm hover:bg-white/30 transition">
                  <Zap className="h-4 w-4"/> Nhập ngay 49 HS lớp 11D3
                </button>
                <button onClick={()=>setShowAccounts(true)} className="flex items-center gap-2 rounded-2xl bg-white/10 px-5 py-2.5 text-sm font-bold backdrop-blur-sm hover:bg-white/20 transition">
                  <Eye className="h-4 w-4"/> Xem tài khoản HS
                </button>
              </div>
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-4">
            {[
              {icon:BookOpen,label:"Số lớp quản lý",value:classes.length,color:"from-indigo-500 to-purple-600"},
              {icon:UsersRound,label:"Tổng học sinh",value:classes.reduce((a,c)=>a+c.students.length,0),color:"from-emerald-500 to-cyan-600"},
              {icon:AlertCircle,label:"Cần theo dõi",value:classes.reduce((a,c)=>a+c.students.filter(s=>s.risk!=="Ổn định").length,0),color:"from-rose-500 to-pink-600"},
            ].map(it=>(
              <div key={it.label} className="rounded-3xl bg-white p-5 shadow-sm border border-slate-100">
                <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${it.color} shadow-md`}>
                  <it.icon className="h-5 w-5 text-white"/>
                </div>
                <p className="mt-4 text-3xl font-black text-slate-900">{it.value}</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-500">{it.label}</p>
              </div>
            ))}
          </div>

          {/* Class list */}
          {classes.length > 0 && (
            <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-black text-slate-900">Danh sách lớp</h3>
                <button onClick={()=>setView("add-class")} className="flex items-center gap-1.5 rounded-2xl bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-600 hover:bg-indigo-100 transition">
                  <Plus className="h-4 w-4"/> Thêm lớp
                </button>
              </div>
              <div className="space-y-3">
                {classes.map((cls, idx) => (
                  <div key={cls.id} className="card-hover group flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/60 p-4 hover:border-indigo-200 hover:bg-indigo-50/30" onClick={()=>{setActiveClassIdx(idx);setView("students");}}>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md">
                        <School className="h-6 w-6"/>
                      </div>
                      <div>
                        <p className="font-black text-slate-900">{cls.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{cls.students.length} học sinh · Năm học {cls.year}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {cls.students.filter(s=>s.risk==="Nguy cơ cao").length > 0 && (
                        <span className="flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-600">
                          <AlertCircle className="h-3 w-3"/> {cls.students.filter(s=>s.risk==="Nguy cơ cao").length}
                        </span>
                      )}
                      <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-indigo-400 transition"/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No classes yet */}
          {classes.length === 0 && (
            <div className="rounded-3xl border-2 border-dashed border-indigo-200 bg-indigo-50/30 p-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-indigo-100">
                <FolderPlus className="h-8 w-8 text-indigo-500"/>
              </div>
              <h3 className="text-lg font-black text-slate-800">Chưa có lớp nào</h3>
              <p className="mt-2 text-sm text-slate-500">Tạo lớp đầu tiên để bắt đầu quản lý học sinh</p>
              <button onClick={()=>setView("add-class")} className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:scale-105">
                <Plus className="h-4 w-4"/> Tạo lớp ngay
              </button>
            </div>
          )}
        </div>
      )}

      {/* ══════════════════════ ADD CLASS FORM ══════════════════════ */}
      {view === "add-class" && (
        <div className="fade-slide">
          <div className="mb-5 flex items-center gap-3">
            <button onClick={()=>setView("overview")} className="rounded-2xl bg-slate-100 p-2.5 text-slate-600 hover:bg-slate-200 transition"><X className="h-4 w-4"/></button>
            <div>
              <h3 className="text-lg font-black text-slate-900">Tạo lớp mới</h3>
              <p className="text-xs text-slate-500">Điền thông tin để thêm lớp vào hệ thống</p>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-100 space-y-4">
            <InputField label="Tên lớp" value={classForm.name} onChange={v=>setClassForm({...classForm,name:v})} placeholder="Ví dụ: 11D3" required/>
            <div className="grid grid-cols-2 gap-4">
              <InputField label="Khối" value={classForm.grade} onChange={v=>setClassForm({...classForm,grade:v})} placeholder="10, 11, 12"/>
              <InputField label="Năm học" value={classForm.year} onChange={v=>setClassForm({...classForm,year:v})} placeholder="2025-2026"/>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={()=>setView("overview")} className="flex-1 rounded-2xl border border-slate-200 py-3.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition">Huỷ</button>
              <button onClick={addClass} className="flex-1 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:scale-[1.02]">
                <span className="flex items-center justify-center gap-2"><FolderPlus className="h-4 w-4"/> Tạo lớp</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════ CLASS DETAIL (students) ══════════════════════ */}
      {activeClass && view === "students" && (
        <div className="fade-slide space-y-5">
          {/* Class header */}
          <div className="relative overflow-hidden rounded-3xl p-6 text-white" style={{background:"linear-gradient(135deg,#1e3a5f 0%,#1e40af 50%,#0e7490 100%)"}}>
            <div className="absolute inset-0 opacity-[0.07]" style={{backgroundImage:"linear-gradient(rgba(255,255,255,0.8) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.8) 1px,transparent 1px)",backgroundSize:"24px 24px"}}/>
            <div className="relative">
              <div className="flex items-start justify-between">
                <div>
                  <button onClick={()=>{setActiveClassIdx(null);setView("overview");}} className="mb-3 flex items-center gap-1.5 text-xs font-bold opacity-60 hover:opacity-100 transition">
                    ← Tất cả lớp
                  </button>
                  <h2 className="text-3xl font-black">Lớp {activeClass.name}</h2>
                  <p className="text-sm opacity-70 mt-1">Năm học {activeClass.year} · {activeClass.students.length} học sinh</p>
                </div>
                <button onClick={()=>setShowClassDelete(activeClassIdx)} className="rounded-2xl bg-white/10 p-2.5 hover:bg-rose-500/80 transition">
                  <Trash2 className="h-4 w-4"/>
                </button>
              </div>
              {/* Mini stats */}
              <div className="mt-5 grid grid-cols-4 gap-3">
                {[
                  {label:"Tổng",value:stats.total,c:"bg-white/15"},
                  {label:"Ổn định",value:stats.stable,c:"bg-emerald-500/30"},
                  {label:"Theo dõi",value:stats.watchlist,c:"bg-amber-500/30"},
                  {label:"Nguy cơ",value:stats.risky,c:`bg-rose-500/30 ${stats.risky>0?"animate-pulse":""}`},
                ].map(it=>(
                  <div key={it.label} className={`rounded-2xl ${it.c} px-3 py-3 text-center backdrop-blur-sm`}>
                    <p className="text-xl font-black">{it.value}</p>
                    <p className="text-[10px] opacity-70 mt-0.5 font-bold uppercase tracking-wider">{it.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[180px]">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Tìm kiếm học sinh..." className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm font-medium outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"/>
            </div>
            <div className="relative">
              <select value={filterRisk} onChange={e=>setFilterRisk(e.target.value)} className="appearance-none rounded-2xl border border-slate-200 bg-white px-4 py-3 pr-8 text-sm font-bold text-slate-700 outline-none focus:border-indigo-400">
                <option>Tất cả</option>
                {RISKS.map(r=><option key={r}>{r}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"/>
            </div>
            <button onClick={()=>{setStudentForm(emptyStudent);setEditStudentIdx(null);setView("add-student");}} className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-indigo-500/20 transition hover:scale-[1.02]">
              <UserPlus className="h-4 w-4"/> Thêm học sinh
            </button>
            <button onClick={generateLetter} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50">
              <FileText className="h-4 w-4"/> Soạn thư
            </button>
            <button onClick={()=>setView("history")} className="flex items-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100">
              <MessageCircleHeart className="h-4 w-4"/> Lịch sử tư vấn
            </button>
          </div>

          {/* Student list */}
          {filteredStudents.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-slate-200 py-12 text-center bg-slate-50/50">
              <UsersRound className="mx-auto h-10 w-10 text-slate-300 mb-3"/>
              <p className="text-sm font-semibold text-slate-400">{search ? "Không tìm thấy học sinh" : "Chưa có học sinh nào — Nhấn + Thêm để bắt đầu"}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredStudents.map((s, i) => {
                const realIdx = activeClass.students.findIndex(x => x === s || x.id === s.id);
                const rc = RISK_COLORS[s.risk] || RISK_COLORS["Ổn định"];
                return (
                  <div key={s.id || i} className="group rounded-3xl bg-white p-5 shadow-sm border border-slate-100 transition-all hover:border-indigo-200 hover:shadow-md">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-4 flex-1 min-w-0">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-black text-white text-lg shadow-md" style={{background:"linear-gradient(135deg,#6366f1,#8b5cf6)"}}>
                          {s.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-black text-slate-900 text-base">{s.name}</span>
                            <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${rc.bg} ${rc.border} ${rc.text}`}>
                              <span className={`h-1.5 w-1.5 rounded-full ${rc.dot}`}/>
                              {s.risk}
                            </span>
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-slate-500 font-medium">
                            <span>{s.ethnic}</span>
                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3"/>{s.status}</span>
                            {s.phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3"/>{s.phone}</span>}
                          </div>
                          <div className="mt-2 flex items-center gap-2">
                            <span className="text-xs font-semibold text-slate-400">Tâm trạng:</span>
                            <span className="text-xs font-bold text-indigo-600">{s.mood}</span>
                          </div>
                          {s.note && <p className="mt-1.5 text-xs text-slate-400 italic">"{s.note}"</p>}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={()=>startEdit(s, realIdx)} className="rounded-xl bg-indigo-50 p-2 text-indigo-600 hover:bg-indigo-100 transition"><Edit3 className="h-4 w-4"/></button>
                        <button onClick={()=>setShowDeleteConfirm(realIdx)} className="rounded-xl bg-rose-50 p-2 text-rose-600 hover:bg-rose-100 transition"><Trash2 className="h-4 w-4"/></button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ══════════════════════ COUNSELING HISTORY ══════════════════════ */}
      {view === "history" && (
        <div className="fade-slide">
          <CounselingHistory onBack={()=>setView(activeClass ? "students" : "overview")} />
        </div>
      )}

      {/* ══════════════════════ ADD / EDIT STUDENT FORM ══════════════════════ */}
      {activeClass && view === "add-student" && (
        <div className="fade-slide">
          <div className="mb-5 flex items-center gap-3">
            <button onClick={()=>{setStudentForm(emptyStudent);setEditStudentIdx(null);setView("students");}} className="rounded-2xl bg-slate-100 p-2.5 text-slate-600 hover:bg-slate-200 transition"><X className="h-4 w-4"/></button>
            <div>
              <h3 className="text-lg font-black text-slate-900">{editStudentIdx !== null ? "Cập nhật học sinh" : "Thêm học sinh mới"}</h3>
              <p className="text-xs text-slate-500">Nhập thông tin học sinh thực vào lớp {activeClass.name}</p>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-100 space-y-4">
            <InputField label="Họ và tên (*)" value={studentForm.name} onChange={v=>setStudentForm({...studentForm,name:v})} placeholder="Ví dụ: Lô Thị Hoa" required/>
            <div className="grid grid-cols-2 gap-4">
              <SelectField label="Dân tộc" value={studentForm.ethnic} onChange={v=>setStudentForm({...studentForm,ethnic:v})} options={ETHNICS}/>
              <SelectField label="Chỗ ở" value={studentForm.status} onChange={v=>setStudentForm({...studentForm,status:v})} options={STATUSES}/>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <SelectField label="Tâm trạng gần nhất" value={studentForm.mood} onChange={v=>setStudentForm({...studentForm,mood:v})} options={MOODS}/>
              <SelectField label="Mức độ theo dõi" value={studentForm.risk} onChange={v=>setStudentForm({...studentForm,risk:v})} options={RISKS}/>
            </div>
            <InputField label="SĐT phụ huynh" value={studentForm.phone} onChange={v=>setStudentForm({...studentForm,phone:v})} placeholder="0912 345 678" type="tel"/>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Ghi chú thêm</label>
              <textarea value={studentForm.note} onChange={e=>setStudentForm({...studentForm,note:e.target.value})} rows={3} placeholder="Hoàn cảnh gia đình, điểm đặc biệt cần lưu ý..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 placeholder:text-slate-400 resize-none"/>
            </div>

            {/* Risk preview */}
            {studentForm.risk && (
              <div className={`flex items-center gap-3 rounded-2xl border p-3.5 ${RISK_COLORS[studentForm.risk]?.bg} ${RISK_COLORS[studentForm.risk]?.border}`}>
                {studentForm.risk === "Ổn định" ? <CheckCircle2 className={`h-5 w-5 ${RISK_COLORS[studentForm.risk]?.text}`}/> :
                 studentForm.risk === "Nguy cơ cao" ? <AlertCircle className={`h-5 w-5 ${RISK_COLORS[studentForm.risk]?.text}`}/> :
                 <Bell className={`h-5 w-5 ${RISK_COLORS[studentForm.risk]?.text}`}/>}
                <p className={`text-xs font-bold ${RISK_COLORS[studentForm.risk]?.text}`}>
                  {studentForm.risk === "Ổn định" ? "Học sinh đang trong trạng thái ổn định." :
                   studentForm.risk === "Theo dõi" ? "Cần theo dõi thêm trong tuần tới." :
                   studentForm.risk === "Nguy cơ cao" ? "⚠️ Cần can thiệp sớm — liên hệ phụ huynh ngay." :
                   "Cần gặp riêng để trao đổi thêm."}
                </p>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button onClick={()=>{setStudentForm(emptyStudent);setEditStudentIdx(null);setView("students");}} className="flex-1 rounded-2xl border border-slate-200 py-3.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition">Huỷ</button>
              <button onClick={addOrEditStudent} disabled={!studentForm.name.trim()} className="flex-1 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed">
                <span className="flex items-center justify-center gap-2"><Save className="h-4 w-4"/> {editStudentIdx !== null ? "Lưu thay đổi" : "Thêm học sinh"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════ LETTER VIEW ══════════════════════ */}
      {view === "letter" && (
        <div className="fade-slide space-y-4">
          <div className="flex items-center gap-3">
            <button onClick={()=>setView("students")} className="rounded-2xl bg-slate-100 p-2.5 text-slate-600 hover:bg-slate-200 transition"><X className="h-4 w-4"/></button>
            <div>
              <h3 className="text-lg font-black text-slate-900">Thư gửi Phụ Huynh</h3>
              <p className="text-xs text-slate-500">AI hỗ trợ soạn · Sao chép vào Zalo để gửi</p>
            </div>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-bold text-indigo-600 mb-3">
              <Sparkles className="h-4 w-4"/> Thư soạn bởi AI
            </div>
            <textarea value={letter} onChange={e=>setLetter(e.target.value)} rows={14}
              className="w-full rounded-2xl border border-indigo-100 bg-white p-4 text-sm leading-relaxed text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 resize-none font-medium"/>
            <div className="mt-4 flex gap-3">
              <button onClick={()=>{navigator.clipboard.writeText(letter);showToast("Đã sao chép nội dung thư");}} className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 py-3.5 text-sm font-bold text-white shadow-md transition hover:scale-[1.02]">
                <ClipboardList className="h-4 w-4"/> Sao chép gửi Zalo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════ DELETE STUDENT CONFIRM ══════════════════════ */}
      {showDeleteConfirm !== null && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-sm px-4 pb-8 lg:items-center lg:pb-0">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-500 mb-4"><Trash2 className="h-7 w-7"/></div>
            <h3 className="text-lg font-black text-slate-900 text-center">Xóa học sinh?</h3>
            <p className="mt-2 text-sm text-slate-500 text-center">Dữ liệu sẽ bị xóa vĩnh viễn và không thể khôi phục.</p>
            <div className="mt-6 flex gap-3">
              <button onClick={()=>setShowDeleteConfirm(null)} className="flex-1 rounded-2xl border border-slate-200 py-3 text-sm font-bold text-slate-600">Huỷ</button>
              <button onClick={()=>deleteStudent(showDeleteConfirm)} className="flex-1 rounded-2xl bg-rose-500 py-3 text-sm font-bold text-white">Xóa ngay</button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════ DELETE CLASS CONFIRM ══════════════════════ */}
      {showClassDelete !== null && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-sm px-4 pb-8 lg:items-center lg:pb-0">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-500 mb-4"><TriangleAlert className="h-7 w-7"/></div>
            <h3 className="text-lg font-black text-slate-900 text-center">Xóa toàn bộ lớp?</h3>
            <p className="mt-2 text-sm text-slate-500 text-center">Lớp và toàn bộ <strong>{classes[showClassDelete]?.students.length}</strong> học sinh sẽ bị xóa.</p>
            <div className="mt-6 flex gap-3">
              <button onClick={()=>setShowClassDelete(null)} className="flex-1 rounded-2xl border py-3 text-sm font-bold text-slate-600">Huỷ</button>
              <button onClick={()=>deleteClass(showClassDelete)} className="flex-1 rounded-2xl bg-rose-500 py-3 text-sm font-bold text-white">Xóa lớp</button>
            </div>
          </div>
        </div>
      )}
      {/* ══ ACCOUNTS MODAL ══ */}
      {showAccounts && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h3 className="text-lg font-black text-slate-900">🔑 Tài khoản học sinh 11D3</h3>
                <p className="text-xs text-slate-500 mt-0.5">Mật khẩu mặc định: <strong>hs2026</strong> — HS đăng nhập để chat AI</p>
              </div>
              <button onClick={()=>setShowAccounts(false)} className="rounded-xl bg-slate-100 p-2 text-slate-500 hover:bg-slate-200"><X className="h-4 w-4"/></button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-4">
              <div className="grid gap-2 sm:grid-cols-2">
                {STUDENTS_11D3.map(s=>(
                  <div key={s.username} className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-xs font-black text-white shrink-0">{s.no}</div>
                      <div>
                        <p className="text-sm font-bold text-slate-800 leading-tight">{s.name}</p>
                        <p className="text-[11px] text-slate-400 font-medium">{s.username} / hs2026</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      s.risk==="Nguy cơ cao"?"bg-rose-100 text-rose-600":
                      s.risk==="Theo dõi"?"bg-amber-100 text-amber-700":
                      s.risk==="Cần gặp riêng"?"bg-purple-100 text-purple-700":
                      "bg-emerald-100 text-emerald-700"}`}>{s.risk}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-slate-100 px-6 py-4">
              <button onClick={()=>{const rows=STUDENTS_11D3.map(s=>`${s.no}. ${s.name}: ${s.username} / hs2026`).join('\n');navigator.clipboard.writeText(rows);showToast("Đã sao chép danh sách tài khoản!");}} className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 py-3.5 text-sm font-bold text-white shadow-md">
                <ClipboardList className="h-4 w-4"/> Sao chép danh sách tài khoản
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
