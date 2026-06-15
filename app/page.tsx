'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  User, 
  Brain, 
  Target, 
  Palette, 
  BarChart3, 
  Trash2, 
  RefreshCcw, 
  ShieldCheck, 
  Printer, 
  ChevronRight, 
  ChevronLeft,
  Trophy,
  Heart,
  Globe,
  Youtube,
  History,
  Zap,
  Star,
  Book,
  Map,
  Compass,
  Upload
} from 'lucide-react';

// --- Types ---
interface Avatar {
  body: string;
  color: string;
  item: string;
  imageUrl?: string;
}

interface Answers {
  hobby: string;
  freeTimeStyle: string;
  absorbingActivity: string;
  moneyStyle: string;
  youtubeSearch: string;
  coreValue: string;
  proudestMoment: string;
  futureDay: string;
  worldProblem: string;
  rememberMe: string;
  tryAnyway: string;
  selectedStrengths: string[];
}

interface Metrics {
  mbti: { ei: number; sn: number; tf: number; jp: number };
  riasec: { R: number; I: number; A: number; S: number; E: number; C: number };
}

interface AIReport {
  characterClass: string;
  strengths: string[];
  careers: { name: string; reason: string }[];
  kruDenMessage: string;
}

interface StudentRecord {
  id: string;
  name: string;
  school: string;
  grade: string;
  timestamp: string;
  avatar: Avatar;
  answers: Answers;
  metrics: Metrics;
  aiReport: AIReport;
}

interface GroupAnalysis {
  cohortInsight: string;
  dominantArchetype: string;
  coachingActivities: {
    title: string;
    duration: string;
    objective: string;
    stepByStep: string[];
    guidingQuestions: string[];
  }[];
  kruDenLetter: string;
}

// --- Constants ---
const STRENGTH_OPTIONS = [
  'วิเคราะห์ข้อมูล', 'การสื่อสาร', 'ความคิดสร้างสรรค์', 'ความเป็นผู้นำ', 
  'การแก้ปัญหา', 'การทำงานเป็นทีม', 'ความละเอียดรอบคอบ', 'ความกล้าหาญ',
  'ความเห็นอกเห็นใจ', 'การวางแผน', 'เทคโนโลยี', 'ภาษาศาสตร์'
];

const AVATAR_BODIES = ['Star', 'Circle', 'Triangle', 'Diamond'];
const AVATAR_COLORS = ['#6366f1', '#a855f7', '#ec4899', '#f59e0b', '#10b981'];
const AVATAR_ITEMS = ['Book', 'Sword', 'Shield', 'Wand', 'Clover'];

export default function Home() {
  const [activeTab, setActiveTab] = useState<'quest' | 'admin'>('quest');
  const [step, setStep] = useState(1);
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState('');

  // --- Student Form State ---
  const [name, setName] = useState('');
  const [school, setSchool] = useState('');
  const [grade, setGrade] = useState('');
  const [avatar, setAvatar] = useState<Avatar>({ body: 'Star', color: '#6366f1', item: 'Book' });
  const [answers, setAnswers] = useState<Answers>({
    hobby: '', freeTimeStyle: '', absorbingActivity: '', moneyStyle: '',
    youtubeSearch: '', coreValue: '', proudestMoment: '', futureDay: '',
    worldProblem: '', rememberMe: '', tryAnyway: '', selectedStrengths: []
  });
  const [metrics, setMetrics] = useState<Metrics>({
    mbti: { ei: 50, sn: 50, tf: 50, jp: 50 },
    riasec: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<StudentRecord | null>(null);

  // --- Admin State ---
  const [studentsList, setStudentsList] = useState<StudentRecord[]>([]);
  const [isLoadingStudents, setIsLoadingStudents] = useState(false);
  const [groupAnalysis, setGroupAnalysis] = useState<GroupAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (isAdmin) fetchStudents();
  }, [isAdmin]);

  const [isUploading, setIsUploading] = useState(false);

  const fetchStudents = async () => {
    setIsLoadingStudents(true);
    try {
      const res = await fetch('/api/students/list');
      const data = await res.json();
      if (data.success) {
        setStudentsList(data.students || []);
      }
    } catch (err) {
      console.error("การเชื่อมต่อระบบเซิร์ฟเวอร์รายชื่อล้มเหลว", err);
    } finally {
      setIsLoadingStudents(false);
    }
  };

  const handleAdminLogin = () => {
    if (password === 'kruden123') {
      setIsAdmin(true);
    } else {
      alert('รหัสผ่านครูแนะแนวไม่ถูกต้องจ้ะ');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      // 1. Request presigned URL
      const preRes = await fetch('/api/upload/presigned', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: file.name, contentType: file.type }),
      });
      const preData = await preRes.json();
      
      if (!preData.success) {
        throw new Error(preData.error || 'Failed to get upload URL');
      }

      // 2. Upload file directly to R2
      await fetch(preData.uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': file.type },
        body: file,
      });

      // 3. Update avatar state with the public URL
      setAvatar({ ...avatar, imageUrl: preData.publicUrl });
      alert('อัปโหลดรูปโปรไฟล์สำเร็จจ้ะ');
    } catch (error) {
      console.error('Upload Error:', error);
      alert('เกิดข้อผิดพลาดในการอัปโหลดรูปภาพจ้ะ');
    } finally {
      setIsUploading(false);
    }
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const toggleStrength = (strength: string) => {
    setAnswers(prev => ({
      ...prev,
      selectedStrengths: prev.selectedStrengths.includes(strength)
        ? prev.selectedStrengths.filter(s => s !== strength)
        : [...prev.selectedStrengths, strength]
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // 1. Get AI Analysis
      const recRes = await fetch('/api/recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, school, grade, answers, metrics }),
      });
      const aiReport = await recRes.json();

      // 2. Save Record
      const saveRes = await fetch('/api/students/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, school, grade, avatar, answers, metrics,
          aiReport
        }),
      });
      const saveResData = await saveRes.json();
      if (saveResData.success) setResult(saveResData.student);
    } catch (error) {
      alert('เกิดข้อผิดพลาดในการประมวลผล');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGroupAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/students/group-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: password }),
      });
      const data = await res.json();
      if (data.success) setGroupAnalysis(data.analysis);
    } catch (error) {
      alert('วิเคราะห์กลุ่มไม่สำเร็จ');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = async () => {
    if (!confirm('ยืนยันการลบข้อมูลทั้งหมด?')) return;
    await fetch('/api/students/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    setStudentsList([]);
    alert('รีเซ็ตฐานข้อมูลสำเร็จ');
  };

  const getJobDisplay = (riasec: Metrics['riasec']) => {
    return Object.entries(riasec).sort((a,b) => b[1]-a[1])[0]?.[0] || 'S';
  };

  return (
    <main className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <header className="text-center mb-12">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-indigo-100 text-indigo-700 mb-4"
        >
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">My Future Quest | Grade 9 Guidance System</span>
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-black star-gradient bg-clip-text text-transparent mb-4">
          บอร์ดวิเคราะห์พลังดวงดาว
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          ร่วมเดินทางค้นหาตัวตนที่แท้จริงผ่านแบบทดสอบจิตวิทยา MBTI & RIASEC 
          พร้อมการวิเคราะห์ด้วย AI เพื่อเส้นทางอนาคตที่เหมาะสมที่สุด
        </p>
      </header>

      {/* Tabs */}
      <div className="flex justify-center mb-8 no-print">
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl shadow-inner">
          <button
            onClick={() => setActiveTab('quest')}
            className={`px-8 py-2 rounded-xl transition-all ${activeTab === 'quest' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 font-bold' : 'text-slate-500'}`}
          >
            ทำเควส (Quest)
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-8 py-2 rounded-xl transition-all ${activeTab === 'admin' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 font-bold' : 'text-slate-500'}`}
          >
            แอดมินครูเด่น
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'quest' ? (
          <motion.div key="quest" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {!result ? (
              <div className="glass p-8 rounded-[2.5rem] border border-white/50 shadow-2xl">
                {/* Stepper Progress */}
                <div className="flex justify-between mb-12 px-4">
                  {[1, 2, 3, 4].map(s => (
                    <div key={s} className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition-all ${step >= s ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                        {s}
                      </div>
                      <span className="text-[10px] uppercase font-bold text-slate-400">{s === 1 ? 'ข้อมูล' : s === 2 ? 'อวตาร' : s === 3 ? 'คำถาม' : 'จิตวิทยา'}</span>
                    </div>
                  ))}
                </div>

                {/* Step 1: Basic Info */}
                {step === 1 && (
                  <motion.div initial={{ x: 20 }} animate={{ x: 0 }} className="space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-2"><User className="text-indigo-500" /> ข้อมูลพื้นฐานนักสำรวจ</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold mb-1">ชื่อ-นามสกุล</label>
                        <input className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200" value={name} onChange={e => setName(e.target.value)} placeholder="เด็กชาย อนาคต ไกล" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-1">ชื่อโรงเรียน</label>
                        <input className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200" value={school} onChange={e => setSchool(e.target.value)} placeholder="โรงเรียนเตรียมอนาคต" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-1">ชั้นเรียน (เช่น ม.3/1)</label>
                      <input className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200" value={grade} onChange={e => setGrade(e.target.value)} placeholder="ม.3/1" />
                    </div>
                    <button onClick={nextStep} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 flex items-center justify-center gap-2">
                      ถัดไป <ChevronRight className="w-5 h-5" />
                    </button>
                  </motion.div>
                )}

                {/* Step 2: Avatar Customization */}
                {step === 2 && (
                  <motion.div initial={{ x: 20 }} animate={{ x: 0 }} className="space-y-8">
                    <h2 className="text-2xl font-bold flex items-center gap-2"><Palette className="text-indigo-500" /> สร้างตัวตนในโลกดวงดาว</h2>
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                      <div className="w-48 h-48 rounded-[2rem] flex items-center justify-center text-white text-6xl shadow-inner relative overflow-hidden" style={{ backgroundColor: avatar.color }}>
                         {avatar.imageUrl ? (
                           <img src={avatar.imageUrl} alt="Avatar" className="w-full h-full object-cover" />
                         ) : (
                           <>
                             {avatar.body === 'Star' && '★'}
                             {avatar.body === 'Circle' && '●'}
                             {avatar.body === 'Triangle' && '▲'}
                             {avatar.body === 'Diamond' && '◆'}
                           </>
                         )}
                         <div className="absolute -top-4 -right-4 bg-white p-3 rounded-2xl shadow-xl text-indigo-600 text-2xl z-10">
                           {avatar.item === 'Book' && '📖'}
                           {avatar.item === 'Sword' && '⚔️'}
                           {avatar.item === 'Shield' && '🛡️'}
                           {avatar.item === 'Wand' && '🪄'}
                           {avatar.item === 'Clover' && '🍀'}
                         </div>
                      </div>
                      <div className="flex-1 space-y-6 w-full">
                        <div>
                          <label className="block text-sm font-bold mb-2">อัปโหลดรูปภาพ (เลือกรูปภาพของตนเอง)</label>
                          <div className="flex items-center gap-4">
                            <label className={`cursor-pointer px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-md ${isUploading ? 'bg-slate-200 text-slate-500' : 'bg-white border border-indigo-100 text-indigo-600 hover:bg-indigo-50'}`}>
                              {isUploading ? <RefreshCcw className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
                              {isUploading ? 'กำลังอัปโหลด...' : 'เลือกรูปภาพ'}
                              <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} disabled={isUploading} />
                            </label>
                            {avatar.imageUrl && (
                               <button 
                                 onClick={() => setAvatar({ ...avatar, imageUrl: undefined })}
                                 className="text-sm text-red-500 hover:underline"
                               >
                                 ลบรูปภาพ
                               </button>
                            )}
                          </div>
                        </div>

                        {!avatar.imageUrl && (
                          <>
                            <div>
                              <label className="block text-sm font-bold mb-2">สีประจำตัว (กรณีไม่อัปโหลดรูป)</label>
                              <div className="flex gap-3">
                                {AVATAR_COLORS.map(c => (
                                  <button key={c} onClick={() => setAvatar({...avatar, color: c})} className={`w-10 h-10 rounded-full border-4 ${avatar.color === c ? 'border-indigo-600' : 'border-transparent'}`} style={{ backgroundColor: c }} />
                                ))}
                              </div>
                            </div>
                            <div>
                              <label className="block text-sm font-bold mb-2">รูปร่าง</label>
                              <div className="flex gap-2">
                                {AVATAR_BODIES.map(b => (
                                  <button key={b} onClick={() => setAvatar({...avatar, body: b})} className={`px-4 py-2 rounded-xl text-xs font-bold border ${avatar.body === b ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 border-slate-200'}`}>{b}</button>
                                ))}
                              </div>
                            </div>
                          </>
                        )}
                        <div>
                          <label className="block text-sm font-bold mb-2">ไอเทมวิเศษ</label>
                          <div className="flex gap-2">
                            {AVATAR_ITEMS.map(i => (
                              <button key={i} onClick={() => setAvatar({...avatar, item: i})} className={`px-4 py-2 rounded-xl text-xs font-bold border ${avatar.item === i ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 border-slate-200'}`}>{i}</button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button onClick={prevStep} className="flex-1 py-4 bg-slate-100 rounded-2xl font-bold flex items-center justify-center gap-2"><ChevronLeft className="w-5 h-5" /> กลับ</button>
                      <button onClick={nextStep} className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2">ถัดไป <ChevronRight className="w-5 h-5" /></button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Questionnaire */}
                {step === 3 && (
                  <motion.div initial={{ x: 20 }} animate={{ x: 0 }} className="space-y-6 max-h-[60vh] overflow-y-auto pr-2 scrollbar-hide">
                    <h2 className="text-2xl font-bold flex items-center gap-2"><Brain className="text-indigo-500" /> ค้นหาความหลงใหล</h2>
                    <div className="grid gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold flex items-center gap-2"><Heart className="w-4 h-4 text-pink-500" /> งานอดิเรกหรืองานที่ชอบทำยามว่างที่สุดคืออะไร?</label>
                        <textarea className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 outline-none focus:ring-2 ring-indigo-500" rows={2} value={answers.hobby} onChange={e => setAnswers({...answers, hobby: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold flex items-center gap-2"><Zap className="w-4 h-4 text-amber-500" /> กิจกรรมอะไรที่คุณทำแล้วรู้สึก "ลืมเวลา" (Flow state)?</label>
                        <textarea className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200" rows={2} value={answers.absorbingActivity} onChange={e => setAnswers({...answers, absorbingActivity: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold flex items-center gap-2"><Youtube className="w-4 h-4 text-red-500" /> ปกติแล้วคุณมักจะค้นหาหรือดูเนื้อหาอะไรใน YouTube/TikTok?</label>
                        <input className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200" value={answers.youtubeSearch} onChange={e => setAnswers({...answers, youtubeSearch: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold flex items-center gap-2"><Trophy className="w-4 h-4 text-indigo-500" /> เรื่องอะไรที่คุณรู้สึก "ภูมิใจ" ที่สุดในชีวิตจนถึงตอนนี้?</label>
                        <textarea className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200" rows={2} value={answers.proudestMoment} onChange={e => setAnswers({...answers, proudestMoment: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold flex items-center gap-2"><Globe className="w-4 h-4 text-cyan-500" /> หากแก้ปัญหาของโลกได้ 1 อย่าง คุณอยากแก้เรื่องอะไร?</label>
                        <input className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200" value={answers.worldProblem} onChange={e => setAnswers({...answers, worldProblem: e.target.value})} />
                      </div>
                      <div className="space-y-4">
                        <label className="text-sm font-bold">เลือกจุดแข็งที่คิดว่าตรงกับตัวคุณที่สุด (เลือกได้หลายอย่าง)</label>
                        <div className="flex flex-wrap gap-2">
                          {STRENGTH_OPTIONS.map(s => (
                            <button key={s} onClick={() => toggleStrength(s)} className={`px-4 py-2 rounded-full text-sm transition-all border ${answers.selectedStrengths.includes(s) ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-300'}`}>
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4 pt-6">
                      <button onClick={prevStep} className="flex-1 py-4 bg-slate-100 rounded-2xl font-bold flex items-center justify-center gap-2"><ChevronLeft className="w-5 h-5" /> กลับ</button>
                      <button onClick={nextStep} className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2">ถัดไป <ChevronRight className="w-5 h-5" /></button>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Psychometrics (MBTI & RIASEC) */}
                {step === 4 && (
                  <motion.div initial={{ x: 20 }} animate={{ x: 0 }} className="space-y-8 max-h-[60vh] overflow-y-auto pr-2 scrollbar-hide">
                    <h2 className="text-2xl font-bold flex items-center gap-2"><Target className="text-indigo-500" /> มิติจิตวิทยาพลังดวงดาว</h2>
                    
                    {/* MBTI Sliders */}
                    <div className="bg-slate-50 p-6 rounded-[2rem] space-y-6">
                      <h3 className="font-bold text-sm text-indigo-600 uppercase tracking-widest">MBTI Metrics (ตัวตนของคุณ)</h3>
                      {[
                        { label: 'E (พลังภายนอก) vs I (พลังภายใน)', key: 'ei', left: 'Introvert', right: 'Extrovert' },
                        { label: 'S (เน้นความจริง) vs N (เน้นจินตนาการ)', key: 'sn', left: 'Sensing', right: 'Intuition' },
                        { label: 'T (ตรรกะเหตุผล) vs F (ความรู้สึก)', key: 'tf', left: 'Thinking', right: 'Feeling' },
                        { label: 'J (วางแผนระเบียบ) vs P (ยืดหยุ่น)', key: 'jp', left: 'Judging', right: 'Perception' },
                      ].map(m => (
                        <div key={m.key} className="space-y-2">
                           <div className="flex justify-between text-[10px] font-black text-slate-400">
                             <span>{m.left}</span>
                             <span>{m.right}</span>
                           </div>
                           <input type="range" min="0" max="100" value={(metrics.mbti as any)[m.key]} onChange={e => setMetrics({...metrics, mbti: {...metrics.mbti, [m.key]: parseInt(e.target.value)}})} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
                        </div>
                      ))}
                    </div>

                    {/* RIASEC Sliders */}
                    <div className="bg-slate-50 p-6 rounded-[2rem] space-y-6">
                       <h3 className="font-bold text-sm text-indigo-600 uppercase tracking-widest">RIASEC Metrics (ความถนัดและอาชีพ)</h3>
                       <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                         {[
                           { key: 'R', name: 'Realistic (นักลงมือทำ)', icon: '🛠️' },
                           { key: 'I', name: 'Investigative (นักคิด/วิจัย)', icon: '🔬' },
                           { key: 'A', name: 'Artistic (นักสร้างสรรค์)', icon: '🎨' },
                           { key: 'S', name: 'Social (นักบริการ/สังคม)', icon: '🤝' },
                           { key: 'E', name: 'Enterprising (นักบริหาร)', icon: '📈' },
                           { key: 'C', name: 'Conventional (นักจัดการ)', icon: '📊' },
                         ].map(r => (
                           <div key={r.key} className="space-y-2">
                             <div className="flex justify-between items-center">
                               <span className="text-xs font-bold">{r.icon} {r.name}</span>
                               <span className="text-xs font-bold text-indigo-600">{(metrics.riasec as any)[r.key]}%</span>
                             </div>
                             <input type="range" min="0" max="100" value={(metrics.riasec as any)[r.key]} onChange={e => setMetrics({...metrics, riasec: {...metrics.riasec, [r.key]: parseInt(e.target.value)}})} className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
                           </div>
                         ))}
                       </div>
                    </div>

                    <div className="flex gap-4">
                      <button onClick={prevStep} className="flex-1 py-4 bg-slate-100 rounded-2xl font-bold flex items-center justify-center gap-2"><ChevronLeft className="w-5 h-5" /> กลับ</button>
                      <button 
                        onClick={handleSubmit} 
                        disabled={isSubmitting}
                        className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
                      >
                        {isSubmitting ? <RefreshCcw className="w-5 h-5 animate-spin" /> : <ChevronRight className="w-5 h-5" />}
                        วิเคราะห์และบันทึกดวงดาว
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            ) : (
              /* --- Result View --- */
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="print-card glass p-8 md:p-12 rounded-[3rem] border border-white/50 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 star-gradient" />
                
                <div className="flex flex-col md:flex-row gap-12">
                  {/* Left Column: Profile */}
                  <div className="md:w-1/3 space-y-8">
                    <div className="text-center">
                      <div className="w-40 h-40 mx-auto rounded-[2.5rem] flex items-center justify-center text-white text-5xl shadow-2xl relative mb-6 overflow-hidden" style={{ backgroundColor: result.avatar.color }}>
                         {result.avatar.imageUrl ? (
                           <img src={result.avatar.imageUrl} alt="Avatar" className="w-full h-full object-cover" />
                         ) : (
                           <>
                             {result.avatar.body === 'Star' && '★'}
                             {result.avatar.body === 'Circle' && '●'}
                             {result.avatar.body === 'Triangle' && '▲'}
                             {result.avatar.body === 'Diamond' && '◆'}
                           </>
                         )}
                         <div className="absolute -top-4 -right-4 bg-white p-3 rounded-2xl shadow-xl text-indigo-600 text-2xl z-10">
                           {result.avatar.item === 'Book' && '📖'}
                           {result.avatar.item === 'Sword' && '⚔️'}
                           {result.avatar.item === 'Shield' && '🛡️'}
                           {result.avatar.item === 'Wand' && '🪄'}
                           {result.avatar.item === 'Clover' && '🍀'}
                         </div>
                      </div>
                      <h2 className="text-3xl font-black">{result.name}</h2>
                      <p className="text-indigo-600 font-bold">ชั้น {result.grade} | {result.school}</p>
                      <div className="mt-4 px-4 py-2 rounded-full bg-indigo-600 text-white font-black text-sm inline-block">
                         คลาส: {result.aiReport.characterClass}
                      </div>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">MBTI Profile</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { label: 'E/I', val: result.metrics.mbti.ei > 50 ? 'E' : 'I' },
                          { label: 'S/N', val: result.metrics.mbti.sn > 50 ? 'N' : 'S' },
                          { label: 'T/F', val: result.metrics.mbti.tf > 50 ? 'F' : 'T' },
                          { label: 'J/P', val: result.metrics.mbti.jp > 50 ? 'P' : 'J' },
                        ].map(m => (
                          <div key={m.label} className="bg-white p-3 rounded-xl text-center border border-slate-100">
                            <div className="text-[10px] text-slate-400 font-bold">{m.label}</div>
                            <div className="text-xl font-black text-indigo-600">{m.val}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                       <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">จุดแข็งของคุณ</h3>
                       <div className="flex flex-wrap gap-2">
                          {result.aiReport.strengths.map(s => (
                            <span key={s} className="px-3 py-1 bg-white border border-indigo-100 rounded-full text-xs font-bold text-indigo-700">
                              {s}
                            </span>
                          ))}
                       </div>
                    </div>
                  </div>

                  {/* Right Column: AI Analysis & RIASEC */}
                  <div className="flex-1 space-y-8">
                     <div className="space-y-4">
                        <h3 className="text-2xl font-black flex items-center gap-2"><Heart className="text-indigo-500" /> ข้อความจาก "ครูเด่น"</h3>
                        <div className="bg-white/80 p-8 rounded-[2rem] border border-indigo-100 leading-relaxed text-slate-700 shadow-sm relative italic">
                          "{result.aiReport.kruDenMessage}"
                        </div>
                     </div>

                     <div className="space-y-4">
                        <h3 className="text-xl font-black flex items-center gap-2"><Target className="text-indigo-500" /> เส้นทางอาชีพที่เหมาะสม</h3>
                        <div className="grid gap-4">
                           {result.aiReport.careers.map((c, idx) => (
                             <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex gap-4">
                               <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold flex-shrink-0">{idx+1}</div>
                               <div>
                                 <div className="font-black text-indigo-900">{c.name}</div>
                                 <div className="text-sm text-slate-600 mt-1">{c.reason}</div>
                               </div>
                             </div>
                           ))}
                        </div>
                     </div>

                     <div className="space-y-4">
                        <h3 className="text-xl font-black flex items-center gap-2"><BarChart3 className="text-indigo-500" /> RIASEC Metrics</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {Object.entries(result.metrics.riasec).map(([key, val]) => (
                            <div key={key} className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                              <div className="text-[10px] font-bold text-slate-400 uppercase">{key}</div>
                              <div className="text-lg font-black text-indigo-600">{val}%</div>
                              <div className="w-full h-1 bg-slate-200 rounded-full mt-2">
                                <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${val}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>
                     </div>
                  </div>
                </div>

                <div className="mt-12 flex justify-center gap-4 no-print">
                   <button onClick={() => window.print()} className="px-8 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-200 transition-all"><Printer className="w-5 h-5" /> พิมพ์ใบรายงานดวงดาว</button>
                   <button onClick={() => setResult(null)} className="px-8 py-3 text-indigo-600 font-bold hover:underline">ทำแบบสำรวจใหม่</button>
                </div>
              </motion.div>
            )}
          </motion.div>
        ) : (
          /* --- Admin View --- */
          <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
            {!isAdmin ? (
              <div className="max-w-md mx-auto glass p-10 rounded-[2.5rem] border border-white/50 text-center">
                <ShieldCheck className="w-16 h-16 text-indigo-500 mx-auto mb-6" />
                <h2 className="text-2xl font-black mb-2">เข้าสู่ห้องแอดมินครูเด่น</h2>
                <p className="text-slate-500 mb-8 text-sm">กรุณากรอกรหัสผ่านเพื่อจัดการฐานข้อมูลพลังดวงดาว</p>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-4 rounded-2xl bg-white border border-slate-200 mb-6 outline-none focus:ring-2 ring-indigo-500 text-center" placeholder="Admin Password" />
                <button onClick={handleAdminLogin} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg">ยืนยันตัวตน</button>
              </div>
            ) : (
              <div className="space-y-8">
                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <h2 className="text-3xl font-black flex items-center gap-2"><BarChart3 className="text-indigo-500" /> ทำเนียบนักสำรวจ ({studentsList.length} คน)</h2>
                    <div className="flex gap-2">
                       <button onClick={handleGroupAnalyze} disabled={isAnalyzing} className="px-6 py-3 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-indigo-200 transition-all">
                         {isAnalyzing ? <RefreshCcw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />} วิเคราะห์กลุ่ม (AI)
                       </button>
                       <button onClick={handleReset} className="px-6 py-3 bg-red-100 text-red-700 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-red-200 transition-all">
                         <Trash2 className="w-4 h-4" /> ล้างบอร์ด
                       </button>
                    </div>
                 </div>

                 {groupAnalysis && (
                   <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-indigo-50 p-8 rounded-[2rem] border border-indigo-100">
                           <h3 className="text-xl font-black text-indigo-900 mb-4 flex items-center gap-2"><Brain className="w-6 h-6" /> บทวิเคราะห์พลังกลุ่ม</h3>
                           <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{groupAnalysis.cohortInsight}</p>
                           <div className="mt-6 inline-block px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold">
                             ลักษณะเด่นของกลุ่ม: {groupAnalysis.dominantArchetype}
                           </div>
                        </div>
                        <div className="bg-amber-50 p-8 rounded-[2rem] border border-amber-100 italic">
                           <h3 className="text-xl font-black text-amber-900 mb-4 flex items-center gap-2"><Heart className="w-6 h-6" /> สาส์นจากครูเด่นถึงลูกๆ</h3>
                           <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">"{groupAnalysis.kruDenLetter}"</p>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <h3 className="text-2xl font-black flex items-center gap-2"><Map className="w-8 h-8 text-indigo-500" /> แผนกิจกรรมโฮมรูม (50 นาที)</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                           {groupAnalysis.coachingActivities.map((act, idx) => (
                             <div key={idx} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm space-y-4">
                                <div className="flex justify-between items-start">
                                  <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">{idx+1}</div>
                                  <span className="text-xs font-black text-indigo-400 uppercase tracking-tighter">{act.duration}</span>
                                </div>
                                <h4 className="font-black text-indigo-900 leading-tight">{act.title}</h4>
                                <div className="text-xs text-slate-500">เป้าหมาย: {act.objective}</div>
                                <div className="space-y-2">
                                  <div className="text-[10px] font-black text-slate-300 uppercase">ขั้นตอน</div>
                                  {act.stepByStep.map((step, sIdx) => (
                                    <div key={sIdx} className="text-xs text-slate-600 flex gap-2">
                                      <span className="text-indigo-300">•</span> {step}
                                    </div>
                                  ))}
                                </div>
                             </div>
                           ))}
                        </div>
                      </div>
                   </motion.div>
                 )}

                 <div className="glass rounded-[2rem] border border-white/50 overflow-hidden shadow-xl">
                   {isLoadingStudents ? (
                     <div className="p-20 text-center text-slate-400 flex flex-col items-center gap-4">
                        <RefreshCcw className="w-8 h-8 animate-spin text-indigo-500" />
                        กำลังเรียกข้อมูลจากหมู่ดาว...
                     </div>
                   ) : (
                     <>
                       <table className="w-full text-left">
                         <thead className="bg-slate-50">
                           <tr>
                             <th className="px-8 py-5 font-black text-xs uppercase text-slate-400">นักเรียน</th>
                             <th className="px-8 py-5 font-black text-xs uppercase text-slate-400">คลาสอาชีพ</th>
                             <th className="px-8 py-5 font-black text-xs uppercase text-slate-400">บุคลิกภาพ</th>
                             <th className="px-8 py-5 text-right font-black text-xs uppercase text-slate-400">จัดการ</th>
                           </tr>
                         </thead>
                         <tbody className="divide-y divide-slate-100">
                           {studentsList.map(s => (
                             <tr key={s.id} className="hover:bg-white/50 transition-all">
                               <td className="px-8 py-5 flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs overflow-hidden" style={{ backgroundColor: s.avatar.color }}>
                                    {s.avatar.imageUrl ? (
                                      <img src={s.avatar.imageUrl} alt="Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                      '★'
                                    )}
                                  </div>
                                  <div>
                                    <div className="font-bold">{s.name}</div>
                                    <div className="text-[10px] text-slate-400">{s.school} | ม.{s.grade}</div>
                                  </div>
                               </td>
                               <td className="px-8 py-5">
                                  <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-lg text-[10px] font-black uppercase">
                                    {s.aiReport?.characterClass || "นักสำรวจ"}
                                  </span>
                               </td>
                               <td className="px-8 py-5">
                                  <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-black">
                                    {s.metrics.mbti.ei > 50 ? 'E' : 'I'}
                                    {s.metrics.mbti.sn > 50 ? 'N' : 'S'}
                                    {s.metrics.mbti.tf > 50 ? 'F' : 'T'}
                                    {s.metrics.mbti.jp > 50 ? 'P' : 'J'}
                                    | {getJobDisplay(s.metrics.riasec)}
                                  </span>
                               </td>
                               <td className="px-8 py-5 text-right">
                                  <button onClick={async () => {
                                    if (!confirm('ลบข้อมูลนักเรียนรายนี้?')) return;
                                    await fetch('/api/students/delete', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: s.id, passcode: password }) });
                                    fetchStudents();
                                  }} className="p-2 text-red-300 hover:text-red-500 transition-all"><Trash2 className="w-5 h-5" /></button>
                               </td>
                             </tr>
                           ))}
                         </tbody>
                       </table>
                       {studentsList.length === 0 && <div className="p-20 text-center text-slate-400">ยังไม่มีข้อมูลนักสำรวจในระบบ</div>}
                     </>
                   )}
                 </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mt-20 text-center text-slate-400 text-xs no-print">
        © 2026 My Future Quest by CAP-Vision Institute. "เพราะทุกดวงดาวมีเส้นทางของตัวเอง"
      </footer>
    </main>
  );
}
