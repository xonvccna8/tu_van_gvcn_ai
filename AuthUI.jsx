import React, { useState } from "react";
import {
  HeartHandshake,
  ShieldCheck,
  Smile,
  School,
  GraduationCap,
  MessageCircleHeart,
  UsersRound,
  BrainCircuit,
  TriangleAlert,
} from "lucide-react";

export default function AuthUI({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [registerData, setRegisterData] = useState({ username: "", password: "", name: "", role: "student" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAuth = (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("app_users") || "[]");
      if (isLogin) {
        const user = users.find((u) => u.username === username && u.password === password);
        if (user) onLogin(user);
        else { setError("Sai tên đăng nhập hoặc mật khẩu."); setIsLoading(false); }
      } else {
        if (!registerData.username || !registerData.password || !registerData.name) { setError("Vui lòng nhập đủ thông tin."); setIsLoading(false); return; }
        if (users.find((u) => u.username === registerData.username)) { setError("Tên đăng nhập đã tồn tại."); setIsLoading(false); return; }
        const newUser = { ...registerData };
        users.push(newUser);
        localStorage.setItem("app_users", JSON.stringify(users));
        onLogin(newUser);
      }
    }, 600);
  };

  const quickLogin = (u, p) => { setUsername(u); setPassword(p); setIsLogin(true); };

  return (
    <div
      className="relative flex min-h-screen overflow-hidden"
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        background: "linear-gradient(135deg,#060b18 0%,#0c1230 30%,#160d2e 60%,#060b18 100%)",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        @keyframes aBlob1{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(40px,-60px) scale(1.15)}66%{transform:translate(-25px,30px) scale(0.88)}}
        @keyframes aBlob2{0%,100%{transform:translate(0,0) scale(1)}40%{transform:translate(-50px,40px) scale(0.9)}70%{transform:translate(60px,-20px) scale(1.1)}}
        @keyframes aBlob3{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(20px,40px) scale(1.08)}}
        @keyframes slideUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideRight{from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:translateX(0)}}
        @keyframes slideLeft{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:translateX(0)}}
        @keyframes authFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes neonPulse{0%,100%{box-shadow:0 0 20px rgba(99,102,241,0.4),0 0 0 1px rgba(99,102,241,0.3)}50%{box-shadow:0 0 50px rgba(99,102,241,0.7),0 0 0 2px rgba(99,102,241,0.5),0 0 100px rgba(139,92,246,0.2)}}
        @keyframes greenPulse{0%,100%{box-shadow:0 0 20px rgba(16,185,129,0.4),0 0 0 1px rgba(16,185,129,0.3)}50%{box-shadow:0 0 50px rgba(16,185,129,0.7),0 0 0 2px rgba(16,185,129,0.5)}}
        @keyframes spinSlow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes shimmerFlow{0%{background-position:-200% 0}100%{background-position:200% 0}}
        @keyframes loadDot{0%,80%,100%{transform:scale(0);opacity:0.5}40%{transform:scale(1);opacity:1}}
        .blob1{animation:aBlob1 12s ease-in-out infinite}
        .blob2{animation:aBlob2 15s ease-in-out infinite}
        .blob3{animation:aBlob3 10s ease-in-out infinite}
        .slideUp{animation:slideUp 0.65s cubic-bezier(0.16,1,0.3,1) forwards}
        .slideRight{animation:slideRight 0.75s cubic-bezier(0.16,1,0.3,1) forwards}
        .slideLeft{animation:slideLeft 0.75s cubic-bezier(0.16,1,0.3,1) forwards}
        .authFloat{animation:authFloat 5s ease-in-out infinite}
        .neonGlow{animation:neonPulse 3s ease-in-out infinite}
        .greenGlow{animation:greenPulse 3s ease-in-out infinite}
        .spinSlow{animation:spinSlow 25s linear infinite}
        .spinSlowRev{animation:spinSlow 18s linear infinite reverse}
        .shimmerBtn{background:linear-gradient(90deg,#4f46e5,#7c3aed,#06b6d4,#4f46e5);background-size:300% auto;animation:shimmerFlow 3s linear infinite}
        .shimmerGreen{background:linear-gradient(90deg,#059669,#0891b2,#10b981,#059669);background-size:300% auto;animation:shimmerFlow 3s linear infinite}
        .authInput{background:rgba(255,255,255,0.07);border:1.5px solid rgba(255,255,255,0.12);color:white;border-radius:1rem;padding:1rem 1.25rem;width:100%;font-size:0.875rem;font-weight:600;transition:all 0.3s;outline:none;backdrop-filter:blur(8px)}
        .authInput::placeholder{color:rgba(255,255,255,0.35)}
        .authInput:focus{background:rgba(255,255,255,0.12);border-color:#6366f1;box-shadow:0 0 0 4px rgba(99,102,241,0.15),0 0 30px rgba(99,102,241,0.1)}
        .glassCard{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px)}
        .dot1{animation:loadDot 1.4s ease-in-out 0s infinite}
        .dot2{animation:loadDot 1.4s ease-in-out 0.2s infinite}
        .dot3{animation:loadDot 1.4s ease-in-out 0.4s infinite}
      `}</style>

      {/* ── Background ── */}
      <div className="pointer-events-none absolute inset-0">
        <div className="blob1 absolute -left-48 -top-48 h-[700px] w-[700px] rounded-full opacity-25" style={{background:"radial-gradient(circle,#6366f1 0%,transparent 70%)"}}/>
        <div className="blob2 absolute bottom-0 right-0 h-[600px] w-[600px] rounded-full opacity-20" style={{background:"radial-gradient(circle,#06b6d4 0%,transparent 70%)"}}/>
        <div className="blob3 absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15" style={{background:"radial-gradient(circle,#8b5cf6 0%,transparent 70%)"}}/>
        <div className="absolute inset-0" style={{backgroundImage:"linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)",backgroundSize:"48px 48px"}}/>
      </div>

      {/* ════════════════════════ DESKTOP 3-COLUMN LAYOUT ════════════════════════ */}
      <div className="relative z-10 flex w-full">

        {/* ── LEFT: Teacher Panel ── */}
        <div className="slideRight relative hidden flex-col items-center justify-center overflow-hidden lg:flex" style={{width:"360px",flexShrink:0,borderRight:"1px solid rgba(255,255,255,0.06)"}}>
          <div className="spinSlow absolute h-[550px] w-[550px] rounded-full" style={{border:"1px solid rgba(99,102,241,0.08)"}}/>
          <div className="spinSlowRev absolute h-[380px] w-[380px] rounded-full" style={{border:"1px solid rgba(139,92,246,0.1)"}}/>
          <div className="spinSlow absolute h-[220px] w-[220px] rounded-full" style={{border:"1px dashed rgba(99,102,241,0.15)",animationDuration:"10s"}}/>

          <div className="relative z-10 max-w-xs px-8 text-center">
            <div className="authFloat neonGlow mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-[2.5rem]" style={{background:"linear-gradient(135deg,#4f46e5 0%,#7c3aed 50%,#0891b2 100%)",boxShadow:"0 30px 60px rgba(99,102,241,0.4)"}}>
              <GraduationCap className="h-16 w-16 text-white" style={{filter:"drop-shadow(0 4px 8px rgba(0,0,0,0.3))"}}/>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5" style={{background:"rgba(99,102,241,0.15)",border:"1px solid rgba(99,102,241,0.3)"}}>
              <span className="h-2 w-2 rounded-full bg-emerald-400" style={{boxShadow:"0 0 10px rgba(52,211,153,1)"}}/>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-indigo-300">Giáo Viên Chủ Nhiệm</span>
            </div>
            <h2 className="text-3xl font-black leading-tight text-white">Dashboard<br/>
              <span style={{background:"linear-gradient(90deg,#a5b4fc,#67e8f9,#a78bfa)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Quản lý 11D3</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">Trên máy tính. Theo dõi tâm lý, quản lý <strong className="text-slate-200">45 học sinh</strong> dân tộc thiểu số ở trọ vùng cao Con Cuông.</p>
            <div className="mt-7 grid grid-cols-3 gap-2.5">
              {[
                {I:UsersRound,l:"45 HS",s:"Theo dõi",g:"linear-gradient(135deg,#4f46e5,#7c3aed)"},
                {I:BrainCircuit,l:"AI 24/7",s:"Phân tích",g:"linear-gradient(135deg,#7c3aed,#0891b2)"},
                {I:ShieldCheck,l:"Bảo mật",s:"Riêng tư",g:"linear-gradient(135deg,#0891b2,#059669)"},
              ].map(it=>(
                <div key={it.l} className="glassCard rounded-2xl p-3.5 text-center transition-all hover:bg-white/10">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl shadow-lg" style={{background:it.g}}>
                    <it.I className="h-5 w-5 text-white"/>
                  </div>
                  <p className="mt-2 text-sm font-black text-white">{it.l}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{it.s}</p>
                </div>
              ))}
            </div>
            <button onClick={()=>quickLogin("giaovien","123")} className="shimmerBtn mt-7 w-full rounded-2xl py-4 text-sm font-black text-white transition hover:scale-[1.03] active:scale-[0.97]" style={{boxShadow:"0 15px 40px rgba(99,102,241,0.45)"}}>
              ⚡ Đăng nhập GVCN ngay
            </button>
            <p className="mt-2 text-[11px] text-slate-600">giaovien / 123</p>
          </div>
        </div>

        {/* ── MIDDLE: Auth Form ── */}
        <div className="flex flex-1 flex-col items-center justify-center px-5 py-12 lg:px-12">

          {/* Mobile logo */}
          <div className="mb-7 flex flex-col items-center lg:hidden">
            <div className="neonGlow flex h-20 w-20 items-center justify-center rounded-[1.5rem]" style={{background:"linear-gradient(135deg,#4f46e5,#7c3aed)"}}>
              <HeartHandshake className="h-10 w-10 text-white"/>
            </div>
            <h1 className="mt-3 text-2xl font-black text-white">Người Bạn Đồng Hành</h1>
            <p className="text-xs text-slate-400 mt-1">Trạm tâm lý học đường 11D3</p>
          </div>

          <div className="slideUp w-full max-w-[420px]">
            {/* Tab switcher */}
            <div className="mb-6 flex rounded-2xl p-1" style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.08)"}}>
              {[{id:true,label:"🔐 Đăng nhập"},{id:false,label:"✨ Đăng ký"}].map(tab=>(
                <button key={String(tab.id)} onClick={()=>{setIsLogin(tab.id);setError("");}} style={isLogin===tab.id?{background:"rgba(255,255,255,0.15)",borderRadius:"0.75rem"}:{}} className={`flex-1 py-3 text-sm font-bold transition-all ${isLogin===tab.id?"text-white shadow-sm":"text-slate-500 hover:text-slate-300"}`}>
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="glassCard rounded-[2rem] p-7 lg:p-8" style={{boxShadow:"0 0 0 1px rgba(99,102,241,0.2),0 40px 80px rgba(0,0,0,0.4)"}}>
              {/* Desktop brand */}
              <div className="mb-6 hidden items-center gap-3.5 lg:flex">
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl" style={{background:"linear-gradient(135deg,#4f46e5,#7c3aed)",boxShadow:"0 8px 24px rgba(99,102,241,0.4)"}}>
                  <HeartHandshake className="h-7 w-7 text-white"/>
                </div>
                <div>
                  <h1 className="text-xl font-black text-white">Người Bạn Đồng Hành</h1>
                  <p className="text-xs text-slate-400 mt-0.5">Trạm tâm lý học đường 11D3 · Con Cuông, NA</p>
                </div>
              </div>

              <h2 className="text-xl font-black text-white">{isLogin?"Chào mừng trở lại 👋":"Tạo tài khoản mới ✨"}</h2>
              <p className="mt-1 text-sm text-slate-400">{isLogin?"Đăng nhập để tiếp tục hành trình đồng hành.":"Gia nhập cộng đồng hỗ trợ tâm lý 11D3."}</p>

              {error&&(
                <div className="mt-4 flex items-center gap-2.5 rounded-xl border p-3.5 text-sm font-semibold" style={{background:"rgba(239,68,68,0.1)",borderColor:"rgba(239,68,68,0.3)",color:"#fca5a5"}}>
                  <TriangleAlert className="h-4 w-4 shrink-0"/>{error}
                </div>
              )}

              <form onSubmit={handleAuth} className="mt-6 space-y-3">
                {!isLogin&&<input type="text" className="authInput" placeholder="👤  Họ và tên đầy đủ" value={registerData.name} onChange={e=>setRegisterData({...registerData,name:e.target.value})} required/>}

                <input type="text" className="authInput" placeholder="📧  Tên đăng nhập" value={isLogin?username:registerData.username} onChange={e=>isLogin?setUsername(e.target.value):setRegisterData({...registerData,username:e.target.value})} required/>

                <input type="password" className="authInput" placeholder="🔒  Mật khẩu" value={isLogin?password:registerData.password} onChange={e=>isLogin?setPassword(e.target.value):setRegisterData({...registerData,password:e.target.value})} required/>

                {!isLogin&&(
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    {[
                      {role:"student",icon:Smile,label:"Học sinh",sub:"Chat AI · Mobile 📱",active:"border-cyan-500 bg-cyan-500/15 text-cyan-300",glow:"0 0 25px rgba(6,182,212,0.3)"},
                      {role:"teacher",icon:GraduationCap,label:"Giáo viên",sub:"Dashboard · PC 💻",active:"border-emerald-500 bg-emerald-500/15 text-emerald-300",glow:"0 0 25px rgba(16,185,129,0.3)"},
                    ].map(opt=>{
                      const sel=registerData.role===opt.role;
                      return(
                        <button key={opt.role} type="button" onClick={()=>setRegisterData({...registerData,role:opt.role})} className={`flex flex-col items-center gap-2 rounded-2xl border-2 py-5 text-sm font-bold transition-all hover:scale-[1.02] ${sel?opt.active:"border-white/10 text-slate-400 hover:border-white/20 hover:text-white"}`} style={sel?{boxShadow:opt.glow}:{}}>
                          <opt.icon className="h-7 w-7"/>{opt.label}<span className="text-[10px] opacity-70 font-medium">{opt.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <button type="submit" disabled={isLoading} className="shimmerBtn mt-3 flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-sm font-black text-white transition hover:scale-[1.02] active:scale-[0.97] disabled:opacity-70 disabled:cursor-not-allowed" style={{boxShadow:"0 14px 40px rgba(99,102,241,0.4)"}}>
                  {isLoading?(
                    <span className="flex items-center gap-1">
                      <span className="dot1 inline-block h-2.5 w-2.5 rounded-full bg-white"/>
                      <span className="dot2 inline-block h-2.5 w-2.5 rounded-full bg-white"/>
                      <span className="dot3 inline-block h-2.5 w-2.5 rounded-full bg-white"/>
                    </span>
                  ):(isLogin?"🚀 Đăng nhập ngay":"✨ Tạo tài khoản")}
                </button>
              </form>

              <div className="mt-6 border-t pt-5" style={{borderColor:"rgba(255,255,255,0.08)"}}>
                <p className="mb-3 text-center text-[11px] font-black uppercase tracking-[0.25em] text-slate-600">⚡ Demo tức thì</p>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={()=>quickLogin("giaovien","123")} className="flex flex-col items-center gap-1.5 rounded-xl py-3.5 text-xs font-bold transition-all hover:scale-[1.02]" style={{background:"rgba(16,185,129,0.08)",border:"1px solid rgba(16,185,129,0.25)",color:"#6ee7b7"}}>
                    <School className="h-5 w-5"/><span>GVCN</span><span className="opacity-55 font-medium">giaovien/123</span>
                  </button>
                  <button onClick={()=>quickLogin("lothia","123")} className="flex flex-col items-center gap-1.5 rounded-xl py-3.5 text-xs font-bold transition-all hover:scale-[1.02]" style={{background:"rgba(6,182,212,0.08)",border:"1px solid rgba(6,182,212,0.25)",color:"#67e8f9"}}>
                    <Smile className="h-5 w-5"/><span>Học sinh</span><span className="opacity-55 font-medium">lothia/123</span>
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-5 text-center text-sm" style={{color:"rgba(148,163,184,0.7)"}}>
              {isLogin?"Chưa có tài khoản? ":"Đã có tài khoản? "}
              <button onClick={()=>{setIsLogin(!isLogin);setError("");}} className="font-bold transition hover:underline" style={{color:"#818cf8"}}>
                {isLogin?"Đăng ký ngay →":"← Quay lại"}
              </button>
            </p>
          </div>
        </div>

        {/* ── RIGHT: Student Panel ── */}
        <div className="slideLeft relative hidden flex-col items-center justify-center overflow-hidden xl:flex" style={{width:"320px",flexShrink:0,borderLeft:"1px solid rgba(255,255,255,0.06)"}}>
          <div className="spinSlow absolute h-[480px] w-[480px] rounded-full" style={{border:"1px solid rgba(6,182,212,0.07)"}}/>
          <div className="spinSlowRev absolute h-[300px] w-[300px] rounded-full" style={{border:"1px dashed rgba(16,185,129,0.12)",animationDuration:"12s"}}/>

          <div className="authFloat relative z-10 max-w-xs px-7 text-center">
            <div className="greenGlow mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-[2rem]" style={{background:"linear-gradient(135deg,#059669 0%,#0891b2 60%,#3b82f6 100%)",boxShadow:"0 25px 60px rgba(5,150,105,0.4)"}}>
              <MessageCircleHeart className="h-14 w-14 text-white" style={{filter:"drop-shadow(0 4px 8px rgba(0,0,0,0.3))"}}/> 
            </div>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5" style={{background:"rgba(16,185,129,0.12)",border:"1px solid rgba(16,185,129,0.3)"}}>
              <span className="h-2 w-2 rounded-full bg-emerald-400" style={{boxShadow:"0 0 10px rgba(52,211,153,1)"}}/>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-emerald-300">Học Sinh · 24/7</span>
            </div>
            <h3 className="text-2xl font-black leading-tight text-white">AI Lắng Nghe<br/>
              <span style={{background:"linear-gradient(90deg,#6ee7b7,#67e8f9,#93c5fd)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Mọi Lúc</span>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">Trên điện thoại. Chia sẻ cảm xúc an toàn, kín đáo — AI đồng hành bất kể khuya hay sáng.</p>

            <div className="mt-6 space-y-2.5">
              {[
                {e:"💬",t:"Chat riêng tư, không phán xét"},
                {e:"🧠",t:"AI phân tích tâm lý tức thì"},
                {e:"🌙",t:"Hỗ trợ buổi tối ở khu trọ"},
                {e:"📊",t:"Khảo sát cảm xúc định kỳ"},
              ].map(it=>(
                <div key={it.t} className="flex items-center gap-3 rounded-xl px-4 py-3 text-left" style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.07)"}}>
                  <span className="text-xl">{it.e}</span>
                  <span className="text-sm font-semibold text-slate-300">{it.t}</span>
                </div>
              ))}
            </div>
            <button onClick={()=>quickLogin("lothia","123")} className="shimmerGreen mt-7 w-full rounded-2xl py-4 text-sm font-black text-white transition hover:scale-[1.03] active:scale-[0.97]" style={{boxShadow:"0 15px 40px rgba(5,150,105,0.45)"}}>
              📱 Demo Học sinh ngay
            </button>
            <p className="mt-2 text-[11px] text-slate-600">lothia / 123</p>
          </div>
        </div>
      </div>
    </div>
  );
}
