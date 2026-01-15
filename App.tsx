
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  Layers, 
  Clock, 
  Award, 
  Monitor, 
  ChevronRight, 
  MessageCircle, 
  X, 
  Send,
  Loader2,
  Calendar,
  Code,
  PieChart as PieIcon,
  Info
} from 'lucide-react';
import { COURSE_INFO, SYLLABUS } from './constants';
import { Chapter, Message } from './types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { GoogleGenAI } from "@google/genai";

// Chat Assistant Component
const CourseAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '你好！我是你的《数字特效合成》课程助手。你可以问我关于课程内容、先修课程或者学分安排的问题。' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `你是一个《数字特效合成》课程助手。
        以下是课程大纲信息：
        课程名称：${COURSE_INFO.name}
        先修课程：${COURSE_INFO.prerequisites.join('、')}
        学分学时：${COURSE_INFO.credits}学分，总${COURSE_INFO.totalHours}学时（含${COURSE_INFO.labHours}实验学时）
        章节信息：${SYLLABUS.map(s => `第${s.id}章 ${s.title}`).join(', ')}
        
        用户的问题是：${userMsg}`,
        config: {
          systemInstruction: "你是一个友好且专业的助教。回答要简洁、准确。如果用户问到大纲中没有的信息，你可以根据常识回答，但要注明建议参考具体教材。",
        }
      });

      setMessages(prev => [...prev, { role: 'model', text: response.text || '抱歉，我暂时无法回答这个问题。' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: '连接助手失败，请稍后再试。' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="flex flex-col w-80 md:w-96 h-[500px] bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="bg-indigo-600 p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <MessageCircle size={20} />
              <span className="font-semibold">课程助手</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-indigo-500 p-1 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  m.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2">
                  <Loader2 className="animate-spin text-indigo-600" size={16} />
                  <span className="text-xs text-gray-400 italic">正在思考...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="请输入您的问题..."
              className="flex-1 bg-gray-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
            />
            <button 
              onClick={handleSend}
              disabled={loading}
              className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 hover:scale-110 transition-all flex items-center gap-2"
        >
          <MessageCircle size={24} />
          <span className="hidden md:inline font-medium">课程咨询</span>
        </button>
      )}
    </div>
  );
};

const ChapterCard: React.FC<{ chapter: Chapter, index: number }> = ({ chapter, index }) => {
  const [isExpanded, setIsExpanded] = useState(index === 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md">
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-5 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-4 text-left">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">
            {chapter.id}
          </div>
          <div>
            <h3 className="font-bold text-gray-800">{chapter.title}</h3>
            <p className="text-sm text-gray-500">{chapter.theoryHours + chapter.labHours} 学时</p>
          </div>
        </div>
        <ChevronRight className={`text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
      </button>

      {isExpanded && (
        <div className="px-5 pb-5 pt-2 border-t border-gray-50 space-y-4 animate-in fade-in slide-in-from-top-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-wider flex items-center gap-1">
                <Info size={14} /> 核心内容
              </h4>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 pl-1">
                {chapter.content.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-wider flex items-center gap-1">
                <Award size={14} /> 重点与难点
              </h4>
              <p className="text-sm text-gray-600"><span className="font-semibold text-gray-800">重点：</span>{chapter.focus}</p>
              <p className="text-sm text-gray-600"><span className="font-semibold text-gray-800">难点：</span>{chapter.difficulty}</p>
            </div>
          </div>
          <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100">
            <h4 className="text-xs font-bold text-indigo-700 mb-1">基本要求</h4>
            <p className="text-sm text-indigo-900 leading-relaxed">{chapter.requirements}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  const chartData = useMemo(() => [
    { name: '理论学时', value: COURSE_INFO.totalHours - COURSE_INFO.labHours, color: '#4f46e5' },
    { name: '实验学时', value: COURSE_INFO.labHours, color: '#a855f7' },
  ], []);

  return (
    <div className="min-h-screen pb-20">
      {/* Header / Hero */}
      <header className="bg-indigo-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-1/2 h-full bg-indigo-500 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-1/2 h-full bg-purple-500 blur-[120px] rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-indigo-800/50 border border-indigo-400/30 px-4 py-1.5 rounded-full text-indigo-200 text-sm font-medium">
                <Monitor size={16} /> 文华学院 · 数字媒体艺术
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
                《{COURSE_INFO.name}》
                <span className="block text-indigo-400 mt-2">课程教学大纲</span>
              </h1>
              <p className="text-lg text-indigo-100 max-w-2xl leading-relaxed">
                本课程旨在让学生掌握 Adobe After Effects 的核心技能。从视觉特效设计到运动图形设计，全方位构建影视后期专业素养，为职业生涯奠定坚实的技术基础。
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
                <a href="#syllabus" className="bg-white text-indigo-900 px-8 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-all shadow-lg hover:scale-105">
                  浏览教学内容
                </a>
                <div className="flex -space-x-3 overflow-hidden">
                  {[1,2,3].map(i => (
                    <img key={i} className="inline-block h-10 w-10 rounded-full ring-2 ring-indigo-900" src={`https://picsum.photos/100/100?random=${i}`} alt="Student" />
                  ))}
                  <div className="flex items-center justify-center h-10 w-10 rounded-full ring-2 ring-indigo-900 bg-indigo-800 text-xs text-indigo-200 font-bold">
                    +48
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full max-w-sm">
              <div className="glass-card p-6 rounded-3xl shadow-xl space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/40 rounded-2xl border border-white/40">
                    <BookOpen className="text-indigo-600 mb-2" size={20} />
                    <p className="text-xs text-gray-500">学分</p>
                    <p className="text-xl font-bold text-gray-800">{COURSE_INFO.credits}</p>
                  </div>
                  <div className="p-4 bg-white/40 rounded-2xl border border-white/40">
                    <Clock className="text-indigo-600 mb-2" size={20} />
                    <p className="text-xs text-gray-500">总学时</p>
                    <p className="text-xl font-bold text-gray-800">{COURSE_INFO.totalHours}</p>
                  </div>
                  <div className="p-4 bg-white/40 rounded-2xl border border-white/40">
                    <Calendar className="text-indigo-600 mb-2" size={20} />
                    <p className="text-xs text-gray-500">开课学期</p>
                    <p className="text-lg font-bold text-gray-800">第五学期</p>
                  </div>
                  <div className="p-4 bg-white/40 rounded-2xl border border-white/40">
                    <Code className="text-indigo-600 mb-2" size={20} />
                    <p className="text-xs text-gray-500">先修课程</p>
                    <p className="text-xs font-bold text-gray-800">视觉/三维/摄影</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-400 mb-3 text-center uppercase tracking-widest font-bold">学时分布比例</p>
                  <div className="h-32 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={chartData}
                          innerRadius={30}
                          outerRadius={50}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-4 text-xs mt-2">
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-indigo-600" /> 理论</div>
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-purple-500" /> 实验</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Syllabus Section */}
          <div id="syllabus" className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                <Layers className="text-indigo-600" />
                课程章节内容
              </h2>
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">共 10 章</span>
            </div>
            
            <div className="space-y-4">
              {SYLLABUS.map((chapter, index) => (
                <ChapterCard key={chapter.id} chapter={chapter} index={index} />
              ))}
            </div>
          </div>

          {/* Sidebar Section */}
          <div className="space-y-8">
            {/* Target Major */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Award className="text-yellow-500" />
                适用对象
              </h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                  <Monitor size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-800">{COURSE_INFO.targetMajor}</p>
                  <p className="text-sm text-gray-500">本科 · 三年级</p>
                </div>
              </div>
            </section>

            {/* Prerequisites */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Code className="text-blue-500" />
                先修要求
              </h3>
              <div className="space-y-3">
                {COURSE_INFO.prerequisites.map((p, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl group hover:bg-indigo-50 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-indigo-400 group-hover:scale-125 transition-transform" />
                    <span className="text-sm font-medium text-gray-700">{p}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Grading */}
            <section className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl shadow-lg p-6 text-white">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <PieIcon size={20} />
                成绩考核
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-indigo-100 text-sm">平时成绩</span>
                  <span className="font-bold text-xl">70%</span>
                </div>
                <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                  <div className="bg-white h-full" style={{ width: '70%' }} />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-indigo-100 text-sm">期末考核</span>
                  <span className="font-bold text-xl">30%</span>
                </div>
                <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                  <div className="bg-white/60 h-full" style={{ width: '30%' }} />
                </div>
                <p className="text-xs text-indigo-200 italic pt-2">
                  * 平时成绩包括课堂表现、作业及实验任务。
                </p>
              </div>
            </section>

            {/* Textbooks */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">使用教材</h3>
              <div className="space-y-4">
                <div className="text-sm">
                  <p className="font-bold text-gray-800">《Adobe After Effects CC 经典教程》</p>
                  <p className="text-gray-500">丽莎·弗里斯玛 著 | 人民邮电出版社</p>
                </div>
                <div className="text-sm border-t border-gray-50 pt-3">
                  <p className="font-bold text-gray-800">《After Effects 特效合成完全攻略》</p>
                  <p className="text-gray-500">董浩 编著 | 清华大学出版社</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-12 border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-400 text-sm">
          <p>© 2024 文华学院 数字媒体艺术专业</p>
          <p className="mt-1">由《数字特效合成》课程教学组制订 · 韩洋 / 晏定</p>
        </div>
      </footer>

      {/* AI Assistant FAB */}
      <CourseAssistant />
    </div>
  );
};

export default App;
