import React, { useState, useEffect } from 'react';
import { 
  Brain, Target, Cpu, Users, TrendingUp, ShieldAlert, Briefcase, GraduationCap, 
  Lightbulb, CheckCircle2, ChevronRight, Code2, Scale, MessageSquare, Globe, 
  Lock, Zap, BookOpen, ArrowRight, BarChart3, ExternalLink, AlertTriangle, 
  Award, History, MapPin, Search, Terminal, Activity, Eye, Layers, Database,
  Microscope, PieChart, FileText, Share2, Info, ChevronDown, ListChecks,
  Binary, Network, Rocket, Quote, Building2, Gavel, HeartHandshake, Compass,
  BookMarked, Sparkles, Filter, ShieldCheck, Microscope as MicroscopeIcon,
  RefreshCw, CheckCircle, HelpCircle, Laptop, Lightbulb as LightbulbIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Global Theme Styles ---
const theme = {
  primary: "#005596", // Hoa Sen Blue
  secondary: "#f37021", // Hoa Sen Orange
  dark: "#0f172a",
  light: "#f8fafc",
};

// --- Sub-components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/95 backdrop-blur-xl shadow-xl py-3' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-primary/30">
            <Brain size={22} />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-lg tracking-tighter text-slate-900 leading-none uppercase">AI RESEARCH</span>
            <span className="text-[9px] font-black text-primary tracking-[0.3em] mt-1">HSU · 2026</span>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-10 text-[10px] font-black uppercase tracking-widest">
          {['Tổng quan', 'Kỹ thuật', 'Khảo sát', 'Đạo đức', 'Giáo dục', 'Sự nghiệp', 'Việt Nam'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-slate-500 hover:text-primary transition-all relative group"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </a>
          ))}
          <button className="bg-primary text-white px-6 py-3 rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary/90 hover:scale-105 transition-all active:scale-95">
            BÁO CÁO FULL PDF
          </button>
        </div>
      </div>
    </nav>
  );
};

const SectionHeading = ({ badge, title, subtitle, centered = false, dark = false }) => (
  <div className={`mb-24 ${centered ? 'text-center' : ''}`}>
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-[10px] font-black tracking-[0.3em] uppercase rounded-xl border ${
        dark ? 'text-primary bg-primary/10 border-primary/20' : 'text-primary bg-primary/5 border-primary/10'
      }`}
    >
      <div className="w-1.5 h-1.5 bg-primary rounded-full animate-ping"></div>
      {badge}
    </motion.div>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={`text-5xl md:text-7xl font-black mb-10 leading-[1] tracking-tighter ${dark ? 'text-white' : 'text-slate-900'}`}
    >
      {title}
    </motion.h2>
    <motion.p 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
      className={`text-xl max-w-4xl mx-auto leading-relaxed font-medium tracking-tight ${dark ? 'text-white/40' : 'text-slate-400'}`}
    >
      {subtitle}
    </motion.p>
  </div>
);

const Card = ({ children, className = "", noPadding = false, glass = false }) => (
  <div className={`rounded-[3rem] border transition-all duration-700 overflow-hidden ${
    glass ? 'bg-white/5 backdrop-blur-xl border-white/10' : 'bg-white border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-primary/5'
  } ${noPadding ? '' : 'p-12'} ${className}`}>
    {children}
  </div>
);

const StatBar = ({ label, percentage, color = "primary", icon: Icon }) => (
  <div className="space-y-4">
    <div className="flex justify-between items-end">
      <div className="flex items-center gap-3">
        {Icon && <Icon size={18} className={`text-${color}`} />}
        <span className="text-xs font-black text-slate-600 uppercase tracking-widest">{label}</span>
      </div>
      <span className={`text-2xl font-black text-${color}`}>{percentage}%</span>
    </div>
    <div className="h-4 bg-slate-50 rounded-full overflow-hidden p-1 border border-slate-100 shadow-inner">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full bg-${color} rounded-full shadow-lg`}
      />
    </div>
  </div>
);

// --- Main App ---

function App() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-slate-900 selection:bg-primary selection:text-white overflow-x-hidden">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <header className="relative pt-56 pb-40 px-8 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[1200px] h-[1000px] bg-primary/[0.04] rounded-full blur-[180px] -translate-y-1/2 translate-x-1/4"></div>
          <div className="absolute bottom-0 left-0 w-[1000px] h-[800px] bg-secondary/[0.04] rounded-full blur-[150px] translate-y-1/4 -translate-x-1/4"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-6 py-2.5 bg-white rounded-2xl shadow-2xl shadow-slate-200/50 border border-slate-100 text-slate-500 text-[10px] font-black mb-16 uppercase tracking-[0.4em]"
          >
            <MicroscopeIcon size={16} className="text-primary" />
            <span>NGHIÊN CỨU KHOA HỌC SINH VIÊN 2025-2026</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-7xl md:text-[9.5rem] font-black leading-[0.85] mb-16 tracking-tighter"
          >
            AI BEYOND <br /> 
            <span className="text-primary italic">HUMAN</span> <br />
            <span className="text-secondary italic underline decoration-secondary/20 underline-offset-[12px]">CAPABILITIES</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-2xl md:text-3xl text-slate-400 mb-20 max-w-4xl mx-auto leading-relaxed font-medium tracking-tight"
          >
            Tác giả: Võ Duy Bình · MSSV: 22301500 <br />
            Đại học Hoa Sen · Tháng 3/2026
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex flex-wrap justify-center gap-10"
          >
            <a href="#tổng-quan" className="group bg-slate-900 text-white px-14 py-8 rounded-[2.5rem] font-black text-sm shadow-[0_30px_60px_-15px_rgba(15,23,42,0.3)] hover:bg-primary hover:-translate-y-3 transition-all duration-700 flex items-center gap-4">
              XEM FULL NGHIÊN CỨU <ChevronRight className="group-hover:translate-x-3 transition-transform duration-500" />
            </a>
            <div className="flex items-center gap-8 px-12 py-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-2xl shadow-slate-100/50">
              <div className="text-left border-r border-slate-100 pr-10">
                <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-3">Research Unit</div>
                <div className="text-xl font-black text-slate-800">IT Department</div>
              </div>
              <div className="text-left">
                <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-3">Status</div>
                <div className="text-xl font-black text-primary italic">Completed</div>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* --- CHAPTER 1: INTRODUCTION & SIGNIFICANCE --- */}
      <section id="tổng-quan" className="py-48 px-8 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            badge="Chapter 01"
            title="Mở Đầu Nghiên Cứu"
            subtitle="Giải quyết các câu hỏi nền tảng về sự bùng nổ trí tuệ và nhận thức thực tế tại Việt Nam."
            centered
          />
          
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-10">
              <Card className="h-full bg-slate-900 text-white border-none relative overflow-hidden group p-16">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-all duration-1000"></div>
                <h3 className="text-4xl font-black mb-16 flex items-center gap-6 relative z-10 tracking-tighter">
                  <FileText className="text-primary" /> Mục tiêu & Câu hỏi
                </h3>
                <div className="grid md:grid-cols-2 gap-12 relative z-10">
                  {[
                    { q: "AI hiện đại thực sự vượt con người trong lĩnh vực nào?", i: "01" },
                    { q: "Cơ chế nào giúp AI ngày càng thông minh hơn?", i: "02" },
                    { q: "Sinh viên IT nhận thức & phản ứng thế nào với AI?", i: "03" },
                    { q: "Lộ trình nào giúp sinh viên 'AI-Ready' trong 2026?", i: "04" }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-8 items-start group/item">
                      <div className="text-6xl font-black text-white/5 group-hover/item:text-primary/20 transition-colors leading-none">{item.i}</div>
                      <p className="text-xl font-bold text-slate-300 leading-tight group-hover/item:text-white transition-colors">{item.q}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-10">
              <Card className="bg-primary text-white border-none flex-1 flex flex-col justify-center relative overflow-hidden group p-10">
                <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/10 rounded-full blur-[60px]"></div>
                <h3 className="text-2xl font-black mb-8 relative z-10 tracking-tight">Tính cấp thiết</h3>
                <div className="space-y-6 relative z-10 text-center">
                  <div className="text-primary font-black bg-white inline-block px-6 py-2 rounded-2xl mb-4 uppercase text-[10px] tracking-widest shadow-xl">AI Bùng nổ</div>
                  <p className="text-white font-bold leading-relaxed text-sm">
                    GPT-4o, Claude 3.5, Gemini 1.5, Grok-2... phát triển vượt bậc và tác động trực tiếp đến nhóm sinh viên IT.
                  </p>
                </div>
              </Card>
              <Card className="bg-white border-slate-100 flex-1 flex flex-col justify-center p-10 shadow-2xl shadow-slate-100/50">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary"><Search size={20} /></div>
                  <h3 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Khoảng trống</h3>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed font-medium italic">
                  "Ít nghiên cứu kết hợp giữa phân tích kỹ thuật chuyên sâu và nhận thức xã hội thực tế tại Việt Nam."
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* --- CHAPTER 2: TECHNICAL ARCHITECTURE --- */}
      <section id="kỹ-thuật" className="py-48 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            badge="Chapter 02"
            title="Cơ Sở Lý Thuyết"
            subtitle="Hệ thống 3 tầng trí tuệ: Cơ chế cốt lõi giải thích tại sao AI ngày càng 'thông minh'."
          />

          <div className="grid lg:grid-cols-3 gap-12 mb-32">
            {[
              { 
                t: "Tầng 1: Scaling Laws", 
                d: "Mở rộng quy mô = Động cơ trí tuệ. Càng nhiều dữ liệu & tham số, AI càng mạnh.",
                sub: "Công thức: L(C) ≈ aC^-0.095",
                icon: Database,
                color: "primary"
              },
              { 
                t: "Tầng 2: Emergent Abilities", 
                d: "Khi trí tuệ bật công tắc. Năng lực mới xuất hiện đột ngột khi vượt ngưỡng quy mô.",
                sub: "Ngưỡng: 10^22 - 10^24 FLOPs",
                icon: Zap,
                color: "secondary"
              },
              { 
                t: "Tầng 3: Agentic AI", 
                d: "Từ suy luận sang hành động. AI tự lập kế hoạch và thực thi nhiệm vụ phức tạp qua CoT.",
                sub: "World Models & Execution",
                icon: Cpu,
                color: "green-500"
              }
            ].map((item, i) => (
              <Card key={i} className="group hover:-translate-y-4 transition-all duration-700 border-b-8" style={{ borderBottomColor: item.color }}>
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900 mb-10 group-hover:bg-slate-900 group-hover:text-white transition-all duration-500">
                  <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-black mb-6 tracking-tight text-slate-800">{item.t}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-10 font-medium h-20">{item.d}</p>
                <div className="pt-8 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-slate-300 tracking-widest">{item.sub}</span>
                  <ArrowRight size={16} className="text-slate-200 group-hover:translate-x-2 transition-transform" />
                </div>
              </Card>
            ))}
          </div>

          <Card className="bg-slate-50 border-none p-16">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <h3 className="text-3xl font-black mb-8 tracking-tighter uppercase italic">Kiến trúc Transformer</h3>
                <p className="text-slate-500 leading-relaxed mb-10 font-medium">
                  Nền tảng của các mô hình ngôn ngữ lớn (LLM) hiện đại như GPT, Gemini, Claude. 
                  Sử dụng cơ chế <span className="text-primary font-bold">Self-Attention</span> để hiểu ngữ cảnh dài và xử lý dữ liệu song song hiệu quả.
                </p>
                <div className="space-y-6">
                  {[
                    "Pattern Recognition (Nhận dạng mẫu)",
                    "Reasoning Chain (Chuỗi suy luận)",
                    "RLHF (Học tăng cường từ phản hồi người dùng)"
                  ].map((tech, idx) => (
                    <div key={idx} className="flex items-center gap-4 text-sm font-black text-slate-700 uppercase tracking-widest">
                      <CheckCircle className="text-primary" size={18} /> {tech}
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="aspect-square bg-white rounded-[2.5rem] shadow-xl p-8 flex flex-col justify-center items-center border border-slate-100">
                  <Layers className="text-primary mb-6" size={40} />
                  <div className="text-3xl font-black text-slate-900 mb-2">175B+</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Parameters</div>
                </div>
                <div className="aspect-square bg-slate-900 rounded-[2.5rem] shadow-xl p-8 flex flex-col justify-center items-center">
                  <Activity className="text-secondary mb-6" size={40} />
                  <div className="text-3xl font-black text-white mb-2">3.4 Mo</div>
                  <div className="text-[10px] font-black text-white/30 uppercase tracking-widest italic">Compute Doubling</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* --- CHAPTER 3: SURVEY & METHODOLOGY --- */}
      <section id="khảo-sát" className="py-48 px-8 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            badge="Chapter 03"
            title="Khảo Sát Thực Nghiệm"
            subtitle="Đánh giá nhận thức của 40 sinh viên CNTT tại Đại học Hoa Sen (HSU)."
            centered
          />

          <div className="grid lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-4">
              <Card className="h-full border-none shadow-2xl bg-white p-12">
                <div className="flex flex-col items-center text-center mb-12">
                  <div className="w-24 h-24 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary mb-8">
                    <Users size={48} />
                  </div>
                  <h3 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">N = 40</h3>
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-[0.2em]">Sinh viên IT Việt Nam</p>
                </div>
                <div className="space-y-8">
                  <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Độ tin cậy (Alpha)</div>
                    <div className="text-4xl font-black text-primary italic">0.78</div>
                    <div className="h-1 w-12 bg-primary mt-4 rounded-full"></div>
                  </div>
                  <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Phương pháp</div>
                    <div className="text-sm font-bold text-slate-700 leading-relaxed uppercase italic">Mixed-method: Phân tích kỹ thuật & Khảo sát định lượng.</div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-8">
              <Card className="h-full border-none shadow-2xl bg-slate-900 text-white p-16 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px]"></div>
                <h3 className="text-3xl font-black mb-16 tracking-tight italic flex items-center gap-6 relative z-10">
                  <BarChart3 className="text-primary" /> Key Findings (Kết quả khảo sát)
                </h3>
                <div className="grid gap-12 relative z-10">
                  <StatBar label="Lo ngại rủi ro xã hội (Tin giả, Việc làm)" percentage={85} color="primary" icon={AlertTriangle} />
                  <StatBar label="Tin tưởng AI có thể thay thế con người hoàn toàn" percentage={15} color="secondary" icon={HelpCircle} />
                  <StatBar label="Tin rằng AI có thể đạt tới ý thức (Consciousness)" percentage={30} color="green-500" icon={Brain} />
                  <StatBar label="Sử dụng AI thường xuyên trong học tập" percentage={92} color="blue-500" icon={Laptop} />
                </div>
                <div className="mt-16 pt-12 border-t border-white/5 flex items-center gap-6">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white/30 italic font-black">!</div>
                  <p className="text-sm text-white/40 leading-relaxed font-medium italic">
                    "Sinh viên lo ngại về rủi ro xã hội hơn là việc AI vượt qua ý thức con người."
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* --- CHAPTER 4: RISKS & ETHICS --- */}
      <section id="đạo-đức" className="py-48 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            badge="Chapter 04"
            title="Giới Hạn & Đạo Đức"
            subtitle="Dù mạnh mẽ, AI vẫn tồn tại những rào cản nền tảng về bản chất và pháp lý."
          />

          <div className="grid lg:grid-cols-2 gap-20">
            <div className="space-y-12">
              <h3 className="text-3xl font-black text-slate-900 tracking-tight uppercase italic underline decoration-secondary decoration-4 underline-offset-8 mb-12">Hạn chế của AI hiện nay</h3>
              <div className="grid gap-8">
                {[
                  { t: "Không có ý thức", d: "AI chỉ là thuật toán xác suất, không có cảm xúc hay ý thức thực sự.", icon: HeartHandshake },
                  { t: "Sự phụ thuộc dữ liệu", d: "Chất lượng đầu ra phụ thuộc hoàn toàn vào dữ liệu do con người tạo ra.", icon: Database },
                  { t: "Thiếu hiểu biết cảm xúc", d: "Không thể thay thế con người trong các công việc cần sự thấu cảm sâu sắc.", icon: Users }
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 items-center p-10 bg-slate-50 rounded-[3rem] border border-slate-100 group hover:bg-white hover:shadow-2xl transition-all duration-700">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-300 group-hover:text-secondary transition-all shadow-sm"><item.icon size={28} /></div>
                    <div>
                      <h4 className="font-black text-slate-800 text-xl mb-2 tracking-tight group-hover:text-secondary transition-colors uppercase italic">{item.t}</h4>
                      <p className="text-sm text-slate-400 leading-relaxed font-medium">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-12">
              <Card className="bg-slate-900 text-white border-none p-16 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-black mb-12 text-primary tracking-tight uppercase italic flex items-center gap-4">
                    <Gavel /> Quản trị & Pháp lý
                  </h3>
                  <div className="space-y-10">
                    <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 hover:bg-white/10 transition-all">
                      <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-4">Tiêu chuẩn quốc tế</div>
                      <div className="text-xl font-black text-white mb-2">EU AI Act</div>
                      <p className="text-xs text-white/40 leading-relaxed italic">Khung pháp lý đầu tiên trên thế giới về quản trị AI dựa trên rủi ro.</p>
                    </div>
                    <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 hover:bg-white/10 transition-all">
                      <div className="text-[10px] font-black text-secondary uppercase tracking-widest mb-4">Quy định tại HSU</div>
                      <div className="text-xl font-black text-white mb-2">QC-QLKH/0124/HSU</div>
                      <p className="text-xs text-white/40 leading-relaxed italic">Quy chế về liêm chính học thuật và sử dụng AI trong nghiên cứu tại Đại học Hoa Sen.</p>
                    </div>
                  </div>
                </div>
                <div className="mt-16 pt-10 border-t border-white/5">
                  <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] leading-relaxed">
                    Đề xuất: Cần khung đạo đức toàn cầu để kiểm soát AGI/ASI trong tương lai.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* --- CHAPTER 5: LEARNING REDEFINED --- */}
      <section id="giáo-dục" className="py-48 px-8 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            badge="Chapter 05"
            title="Tái Định Nghĩa Việc Học"
            subtitle="So sánh cách tiếp cận học tập truyền thống và hiện đại trong kỷ nguyên AI."
            centered
          />

          <div className="grid lg:grid-cols-2 gap-20 mb-32">
            <Card className="p-0 border-none shadow-2xl overflow-hidden group bg-white">
              <div className="bg-slate-900 p-12 text-white flex justify-between items-center border-b border-white/5">
                <div className="space-y-2">
                  <h3 className="text-3xl font-black tracking-tight italic">Học Code CŨ</h3>
                  <p className="text-[10px] font-black uppercase text-primary tracking-widest">Pre-AI Era</p>
                </div>
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-white/40 group-hover:text-white transition-colors shadow-inner"><History size={28} /></div>
              </div>
              <div className="p-12 space-y-12">
                {[
                  { l: "Trọng tâm", v: "Thuật toán, cấu trúc dữ liệu, viết từng dòng code thủ công.", icon: ListChecks },
                  { l: "Phương pháp", v: "Học lý thuyết → Viết code từ đầu → Debug từ đầu.", icon: RefreshCw },
                  { l: "Ví dụ", v: "Quicksort - phải hiểu từng bước, tự viết từng dòng logic.", icon: Binary }
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 items-start group/item">
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-300 group-hover/item:text-slate-900 transition-colors"><item.icon size={20} /></div>
                    <div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 italic">{item.l}</div>
                      <div className="text-slate-800 font-bold text-lg leading-snug">{item.v}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-0 border-none shadow-2xl overflow-hidden group bg-white">
              <div className="bg-primary p-12 text-white flex justify-between items-center border-b border-white/5">
                <div className="space-y-2">
                  <h3 className="text-3xl font-black tracking-tight italic">Học Code MỚI</h3>
                  <p className="text-[10px] font-black uppercase text-white/40 tracking-widest">AI Era (2026)</p>
                </div>
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white/60 group-hover:text-white transition-colors shadow-inner"><Rocket size={28} /></div>
              </div>
              <div className="p-12 space-y-12">
                {[
                  { l: "Trọng tâm", v: "Khái niệm, kiến trúc hệ thống, tích hợp AI & Xác minh code.", icon: Layers },
                  { l: "Phương pháp", v: "Hiểu khái niệm → Dùng AI triển khai → Xác minh & Tối ưu.", icon: Terminal },
                  { l: "Ví dụ", v: "Quicksort - hiểu ý tưởng, dùng AI tạo code, xác minh & tối ưu.", icon: Sparkles }
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 items-start group/item">
                    <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary/30 group-hover/item:text-primary transition-colors"><item.icon size={20} /></div>
                    <div>
                      <div className="text-[10px] font-black text-primary/40 uppercase tracking-widest mb-2 italic">{item.l}</div>
                      <div className="text-slate-900 font-bold text-lg leading-snug">{item.v}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {[
              { 
                step: "Beginner (Năm 1)", 
                t: "Fundamentals First", 
                d: "Nắm vững bản chất (vòng lặp, hàm). KHÔNG dùng AI tạo code để tránh rỗng kiến thức cơ bản.", 
                items: ["DSA thuần túy", "Logic tư duy", "No-AI coding"],
                icon: BookOpen,
                color: "slate-900"
              },
              { 
                step: "Intermediate (Năm 2-3)", 
                t: "AI-Assisted Dev", 
                d: "Dùng AI để hoàn thành code, refactor & giải thích khái niệm. Tập trung xác minh code do AI tạo.", 
                items: ["Prompt Mastery", "Code Verification", "Efficiency"],
                icon: Zap,
                color: "primary"
              },
              { 
                step: "Advanced (Năm 4+)", 
                t: "AI Orchestrator", 
                d: "Quản lý các Agent tự hành, thiết kế hệ thống phức tạp và lãnh đạo các dự án AI quy mô lớn.", 
                items: ["System Design", "Multi-Agent", "AI Ethics"],
                icon: Network,
                color: "secondary"
              }
            ].map((item, i) => (
              <Card key={i} className="flex flex-col h-full border-slate-100 group hover:bg-white hover:shadow-2xl transition-all p-12 relative overflow-hidden">
                <div className={`absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-1000 text-${item.color}`}><item.icon size={150} /></div>
                <div className="mb-12 relative z-10">
                  <div className={`text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 group-hover:text-${item.color} transition-colors`}>{item.step}</div>
                  <h4 className="text-3xl font-black text-slate-800 tracking-tighter leading-none mb-8">{item.t}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed font-medium mb-12">{item.d}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.items.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-400 text-[9px] font-black uppercase tracking-widest rounded-lg group-hover:bg-slate-900 group-hover:text-white transition-all">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="pt-10 border-t border-slate-100 flex justify-between items-center relative z-10">
                  <item.icon size={24} className={`text-${item.color}`} />
                  <div className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all"><ArrowRight size={18} /></div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-32">
            <Card className="bg-primary text-white border-none p-20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
              <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
                <div>
                  <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/10 rounded-xl mb-8 text-[10px] font-black tracking-widest uppercase">
                    <Users size={16} /> Human-AI Collaboration
                  </div>
                  <h3 className="text-5xl font-black mb-10 tracking-tighter italic">Mô hình Centaur</h3>
                  <p className="text-xl text-white/70 leading-relaxed mb-12 font-medium">
                    Lấy cảm hứng từ sinh vật thần thoại Nhân mã, mô hình này đề xuất sự kết hợp giữa <span className="text-white font-bold italic underline decoration-secondary decoration-4">Trực giác Con người</span> và <span className="text-white font-bold italic underline decoration-secondary decoration-4">Tốc độ xử lý của AI</span>.
                  </p>
                  <div className="grid grid-cols-2 gap-8">
                    <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10">
                      <div className="text-3xl font-black mb-2">50%</div>
                      <div className="text-[10px] font-black text-white/40 uppercase tracking-widest">Intuition</div>
                    </div>
                    <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10">
                      <div className="text-3xl font-black mb-2">50%</div>
                      <div className="text-[10px] font-black text-white/40 uppercase tracking-widest">AI Power</div>
                    </div>
                  </div>
                </div>
                <div className="bg-white/5 rounded-[3rem] p-12 border border-white/10 backdrop-blur-xl">
                  <h4 className="text-xl font-black mb-8 uppercase tracking-widest text-secondary italic">Chiến lược thực thi</h4>
                  <ul className="space-y-6">
                    {[
                      "AI đảm nhận các tác vụ lặp lại và xử lý dữ liệu lớn.",
                      "Con người tập trung vào đạo đức, sáng tạo và kiểm soát.",
                      "Tạo ra hiệu suất vượt xa khi làm việc độc lập."
                    ].map((item, idx) => (
                      <li key={idx} className="flex gap-6 items-start">
                        <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-secondary/20"><CheckCircle2 size={16} /></div>
                        <p className="text-sm font-bold text-white/80 leading-relaxed">{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* --- CHAPTER 6: CAREER PATHS --- */}
      <section id="sự-nghiệp" className="py-48 px-8 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeading 
            badge="Chapter 06"
            title="Lộ Trình Sự Nghiệp"
            subtitle="AI thay đổi bản chất công việc, không loại bỏ chúng. Định vị bản thân trong thị trường lao động mới."
            dark
          />

          <div className="grid lg:grid-cols-2 gap-24 items-start">
            <div className="space-y-16">
              <h3 className="text-4xl font-black tracking-tight text-white italic underline decoration-primary decoration-4 underline-offset-8 mb-16 uppercase">Job Exposure Map</h3>
              <div className="grid gap-8">
                {[
                  { n: "Junior Developer", r: "65%", d: "Bảo trì mã nguồn, viết Unit Test, Routine coding.", color: "primary" },
                  { n: "Data Entry", r: "65-75%", d: "Xử lý dữ liệu định dạng sẵn, nhập liệu lặp lại.", color: "secondary" },
                  { n: "Graphic Design", r: "70%", d: "Tạo assets dựa trên mô tả qua Midjourney/DALL-E.", color: "green-500" },
                  { n: "Customer Service", r: "85%", d: "Xử lý kịch bản hội thoại, giải đáp thắc mắc cơ bản.", color: "blue-500" }
                ].map((job, i) => (
                  <div key={i} className="group flex items-center gap-10 p-10 bg-white/5 rounded-[3rem] border border-white/5 hover:bg-white/10 transition-all duration-700">
                    <div className="text-center shrink-0">
                      <div className={`text-5xl font-black text-${job.color} mb-2 tracking-tighter group-hover:scale-110 transition-transform`}>{job.r}</div>
                      <div className="text-[9px] font-black uppercase text-white/30 tracking-[0.2em]">Risk Exposure</div>
                    </div>
                    <div>
                      <div className="text-2xl font-black text-white/90 mb-3 tracking-tight group-hover:text-white transition-colors">{job.n}</div>
                      <p className="text-sm text-white/50 leading-relaxed font-medium">{job.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-12">
              <Card glass className="p-16 relative overflow-hidden border-l-8 border-l-secondary">
                <h3 className="text-3xl font-black mb-12 text-secondary tracking-tight uppercase italic">Công Thức Thành Công</h3>
                <div className="text-center py-16 bg-white/5 rounded-[3rem] border border-white/10 mb-12 group hover:bg-white/10 transition-all">
                  <div className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tighter group-hover:scale-105 transition-transform">CODE + AI LITERACY</div>
                  <div className="text-secondary font-black text-2xl uppercase tracking-[0.4em] italic">= LẬP TRÌNH VIÊN AI-READY</div>
                </div>
                <div className="space-y-10">
                  <div className="flex gap-8 items-start group/item">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white/40 group-hover/item:bg-primary group-hover/item:text-white transition-all"><Sparkles size={24} /></div>
                    <p className="text-sm text-white/60 leading-relaxed font-medium">"Không phải 'thay thế bằng AI', mà là tìm lập trình viên 'biết làm việc với AI'."</p>
                  </div>
                  <div className="flex gap-8 items-start group/item">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white/40 group-hover/item:bg-secondary group-hover/item:text-white transition-all"><Briefcase size={24} /></div>
                    <p className="text-sm text-white/60 leading-relaxed font-medium">Lập trình viên Senior có kiến thức AI sẽ được trọng dụng và có mức lương hấp dẫn hơn 50-100%.</p>
                  </div>
                </div>
              </Card>
              <div className="p-10 bg-white/5 rounded-[3rem] border border-white/10 flex items-center gap-8 group hover:bg-white/10 transition-all">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"><Info size={32} className="text-primary" /></div>
                <p className="text-xs font-bold text-white/40 italic leading-relaxed uppercase tracking-widest">AI là cơ hội, không phải kẻ thay thế — Nếu biết cách quản trị và học tập đúng hướng.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CHAPTER 7: VIETNAM & CONCLUSIONS --- */}
      <section id="việt-nam" className="py-48 px-8 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-32 items-center mb-48">
            <div>
              <SectionHeading 
                badge="Chapter 07"
                title="Bối Cảnh Việt Nam"
                subtitle="Cơ hội và thách thức của nguồn nhân lực trẻ trong chiến lược AI Quốc gia 2030."
              />
              <div className="grid grid-cols-2 gap-8">
                <div className="p-12 bg-slate-50 rounded-[3rem] border border-slate-100 group hover:bg-white hover:shadow-2xl transition-all duration-700">
                  <div className="text-6xl font-black text-primary mb-4 tracking-tighter group-hover:scale-110 transition-transform origin-left">TOP 5</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">Mục tiêu ASEAN về năng lực phát triển AI 2030.</div>
                </div>
                <div className="p-12 bg-slate-50 rounded-[3rem] border border-slate-100 group hover:bg-white hover:shadow-2xl transition-all duration-700">
                  <div className="text-6xl font-black text-secondary mb-4 tracking-tighter group-hover:scale-110 transition-transform origin-left">100+</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">AI Startups đang hoạt động năng động tại Việt Nam.</div>
                </div>
              </div>
              <div className="mt-12 p-10 bg-primary/5 rounded-[3rem] border border-primary/10">
                <h4 className="text-xs font-black text-primary uppercase tracking-widest mb-6 italic">Case Study: Doanh nghiệp Việt</h4>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  FPT Software & VNG đã tích hợp AI vào 80% quy trình phát triển phần mềm, giúp tăng năng suất lao động lên 30-40% trong năm 2025.
                </p>
              </div>
            </div>
            <div className="space-y-10">
              {[
                { t: "Chiến lược 2030", d: "Chính phủ ban hành Chiến lược AI 2030, định vị Việt Nam thành trung tâm AI khu vực.", icon: MapPin },
                { t: "Giáo dục HSU", d: "Đại học Hoa Sen tiên phong tích hợp AI vào giảng dạy, tập trung vào AI Integration.", icon: GraduationCap },
                { t: "Thách thức", d: "Rủi ro chảy máu chất xám và chi phí hạ tầng công nghệ vẫn còn là rào cản lớn.", icon: ShieldAlert }
              ].map((item, i) => (
                <div key={i} className="flex gap-10 items-center p-10 rounded-[3rem] border border-slate-100 hover:shadow-2xl hover:border-primary/20 transition-all group bg-white">
                  <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center text-slate-300 group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-sm"><item.icon size={36} /></div>
                  <div>
                    <h4 className="font-black text-slate-800 text-2xl mb-2 tracking-tighter group-hover:text-primary transition-colors uppercase italic">{item.t}</h4>
                    <p className="text-sm text-slate-400 leading-relaxed font-medium">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* --- CHAPTER 08: RECOMMENDATIONS --- */}
          <div className="mt-48">
            <SectionHeading 
              badge="Chapter 08"
              title="Kiến Nghị & Hướng Đi"
              subtitle="Đề xuất các bước đi cụ thể để sinh viên và nhà trường thích nghi với kỷ nguyên AGI."
              centered
            />
            <div className="grid md:grid-cols-3 gap-12">
              {[
                { t: "Nâng cao AI Literacy", d: "Tích hợp kỹ năng Prompt Engineering và quản trị AI vào chương trình đào tạo chính quy.", icon: Lightbulb },
                { t: "Xây dựng khung đạo đức", d: "Phát triển các bộ quy tắc sử dụng AI có trách nhiệm trong môi trường học thuật.", icon: ShieldCheck },
                { t: "Thúc đẩy Centaur Model", d: "Khuyến khích sinh viên sử dụng AI như cộng sự, không phải công cụ thay thế tư duy.", icon: HeartHandshake }
              ].map((item, i) => (
                <div key={i} className="text-center p-12 bg-slate-50 rounded-[3rem] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all group">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-primary mx-auto mb-10 shadow-sm group-hover:bg-primary group-hover:text-white transition-all"><item.icon size={32} /></div>
                  <h4 className="text-2xl font-black text-slate-800 mb-6 tracking-tight uppercase italic">{item.t}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed font-medium">{item.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FINAL CTA */}
          <div className="bg-slate-900 rounded-[6rem] p-20 lg:p-40 text-white relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(15,23,42,0.4)]">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-secondary/40 mix-blend-overlay"></div>
            <div className="relative z-10 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-7xl md:text-[11rem] font-black mb-20 tracking-tighter leading-[0.8] uppercase italic">CO-EVOLUTION <br /><span className="text-primary">IS FUTURE</span></h2>
                <p className="text-2xl md:text-4xl text-white/50 mb-32 max-w-5xl mx-auto leading-relaxed font-medium tracking-tight italic">
                  "Nghiên cứu khẳng định: AI không thay thế con người, nó tái định nghĩa lại giá trị của chúng ta. Hãy là người điều phối trí tuệ thay vì chỉ là người thực thi."
                </p>
                <div className="flex flex-wrap justify-center gap-12">
                  <button className="bg-white text-slate-900 px-20 py-10 rounded-[3rem] font-black shadow-2xl hover:scale-105 hover:bg-primary hover:text-white transition-all active:scale-95 flex items-center gap-6 text-sm tracking-[0.3em]">
                    <Share2 size={24} /> CHIA SẺ ĐỀ TÀI
                  </button>
                  <button className="bg-white/5 text-white border border-white/20 backdrop-blur-xl px-20 py-10 rounded-[3rem] font-black hover:bg-white/20 transition-all flex items-center gap-6 text-sm tracking-[0.3em]">
                    <FileText size={24} /> XEM FULL BÁO CÁO
                  </button>
                </div>
              </motion.div>
            </div>
            <div className="absolute -bottom-40 -left-40 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[200px]"></div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-56 px-8 border-t border-slate-100 bg-[#FDFDFD]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-24">
          <div className="md:col-span-2 space-y-16">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-primary rounded-[1.5rem] flex items-center justify-center text-white font-bold shadow-2xl">AI</div>
              <span className="font-black text-4xl tracking-tighter text-slate-900 uppercase italic">Research 2026</span>
            </div>
            <p className="text-slate-400 text-xl max-w-lg leading-relaxed font-medium tracking-tight italic">
              Báo cáo Nghiên cứu Khoa học Sinh viên về tương lai Trí tuệ Nhân tạo và Giáo dục CNTT. <br />
              Trường Đại học quốc tế chuẩn 5 sao — Đại học Hoa Sen.
            </p>
            <div className="flex gap-12">
              {['Stanford AI Index 2025', 'OpenAI Whitepapers', 'McKinsey 2023'].map((doc, i) => (
                <div key={i} className="flex flex-col group cursor-pointer">
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-3 italic group-hover:text-primary transition-colors">Reference {i+1}</span>
                  <span className="text-sm font-black text-slate-500 group-hover:text-primary transition-colors underline underline-offset-8 decoration-slate-200 decoration-2">{doc}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-12">
            <span className="text-slate-900 text-[10px] font-black uppercase tracking-[0.5em] block italic">Tác giả & Đơn vị</span>
            <div className="space-y-12">
              <div className="flex flex-col group cursor-default">
                <span className="text-2xl font-black text-slate-800 group-hover:text-primary transition-colors tracking-tighter uppercase italic">Võ Duy Bình</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-3">MSSV: 22301500 · CNTT</span>
              </div>
              <div className="flex flex-col group cursor-default">
                <span className="text-2xl font-black text-slate-800 group-hover:text-secondary transition-colors tracking-tighter italic">Đại học Hoa Sen</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-3 italic">TP. Hồ Chí Minh, Việt Nam</span>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <span className="text-slate-900 text-[10px] font-black uppercase tracking-[0.5em] mb-12 block italic">Tài liệu tham khảo</span>
            <ul className="space-y-10 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">
              <li><a href="#" className="hover:text-primary transition-all flex items-center gap-4 hover:translate-x-2"><ExternalLink size={16} className="text-primary/40" /> Kaplan et al. (2020)</a></li>
              <li><a href="#" className="hover:text-primary transition-all flex items-center gap-4 hover:translate-x-2"><ExternalLink size={16} className="text-primary/40" /> Wei et al. (2022)</a></li>
              <li><a href="#" className="hover:text-primary transition-all flex items-center gap-4 hover:translate-x-2"><ExternalLink size={16} className="text-primary/40" /> Hoffmann et al. (2022)</a></li>
              <li><a href="#" className="hover:text-primary transition-all flex items-center gap-4 hover:translate-x-2"><ExternalLink size={16} className="text-primary/40" /> Stanford AI Report</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-48 pt-20 border-t border-slate-100 text-center">
          <p className="text-[10px] text-slate-300 font-black uppercase tracking-[0.8em] italic opacity-50">
            &copy; 2026 — DESIGNED FOR THE FUTURE OF INTELLIGENCE & HSU PRIDE
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
