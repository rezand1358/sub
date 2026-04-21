import React, { useState, useEffect, useRef } from 'react';

// Types and Interfaces
interface Grade {
  id: string;
  name: string;
  icon: string;
  color: string;
}

interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  chapters: Chapter[];
}

interface Chapter {
  id: string;
  title: string;
  content: string;
  videoUrl?: string;
  duration?: string;
}

interface Message {
  id: string;
  type: 'user' | 'teacher';
  content: string;
  timestamp: Date;
}

// Data
const grades: Grade[] = [
  { id: 'elementary', name: 'ابتدایی', icon: '🎒', color: '#FFB6C1' },
  { id: 'middle', name: 'متوسطه اول', icon: '📚', color: '#87CEEB' },
  { id: 'high', name: 'متوسطه دوم', icon: '🎓', color: '#98FB98' },
];

const subjectsData: Record<string, Subject[]> = {
  elementary: [
    {
      id: 'math',
      name: 'ریاضی',
      icon: '🔢',
      color: '#FF6B6B',
      chapters: [
        {
          id: 'ch1',
          title: 'فصل ۱: اعداد و شمارش',
          content: 'در این فصل با اعداد طبیعی، جمع و تفریق اعداد دو رقمی آشنا می‌شویم. اعداد طبیعی همان اعدادی هستند که برای شمارش استفاده می‌کنیم: ۱، ۲، ۳، ...',
          videoUrl: 'https://example.com/math-ch1.mp4',
          duration: '۱۵ دقیقه',
        },
        {
          id: 'ch2',
          title: 'فصل ۲: هندسه',
          content: 'در این فصل با اشکال هندسی مانند مربع، مستطیل، مثلث و دایره آشنا می‌شویم. هر شکل ویژگی‌های خاص خود را دارد.',
          videoUrl: 'https://example.com/math-ch2.mp4',
          duration: '۲۰ دقیقه',
        },
      ],
    },
    {
      id: 'science',
      name: 'علوم',
      icon: '🔬',
      color: '#4ECDC4',
      chapters: [
        {
          id: 'ch1',
          title: 'فصل ۱: دنیای جانوران',
          content: 'جانوران موجودات زنده‌ای هستند که می‌توانند حرکت کنند. آن‌ها به گروه‌های مختلفی مانند پستانداران، پرندگان، خزندگان و ماهی‌ها تقسیم می‌شوند.',
          videoUrl: 'https://example.com/science-ch1.mp4',
          duration: '۱۸ دقیقه',
        },
      ],
    },
    {
      id: 'persian',
      name: 'فارسی',
      icon: '📖',
      color: '#FFE66D',
      chapters: [
        {
          id: 'ch1',
          title: 'فصل ۱: داستان‌های شیرین',
          content: 'در این فصل با داستان‌های زیبای فارسی آشنا می‌شویم. داستان‌ها به ما کمک می‌کنند تا بهتر فکر کنیم و تخیل خود را تقویت کنیم.',
          videoUrl: 'https://example.com/persian-ch1.mp4',
          duration: '۱۲ دقیقه',
        },
      ],
    },
    {
      id: 'english',
      name: 'زبان انگلیسی',
      icon: '🌍',
      color: '#A8E6CF',
      chapters: [
        {
          id: 'ch1',
          title: 'Chapter 1: Greetings',
          content: 'In this chapter, we learn how to greet people in English. Hello, Hi, Good morning are common greetings.',
          videoUrl: 'https://example.com/english-ch1.mp4',
          duration: '۱۰ دقیقه',
        },
      ],
    },
  ],
  middle: [
    {
      id: 'math',
      name: 'ریاضی',
      icon: '📐',
      color: '#FF6B6B',
      chapters: [
        {
          id: 'ch1',
          title: 'فصل ۱: جبر و معادله',
          content: 'جبر شاخه‌ای از ریاضیات است که در آن از حروف برای نشان دادن اعداد استفاده می‌کنیم. معادله رابطه‌ای است که برابری دو عبارت را نشان می‌دهد.',
          videoUrl: 'https://example.com/middle-math-ch1.mp4',
          duration: '۲۵ دقیقه',
        },
        {
          id: 'ch2',
          title: 'فصل ۲: نسبت و تناسب',
          content: 'نسبت مقایسه دو کمیت با هم است. تناسب برابری دو نسبت است و در حل مسائل زیادی کاربرد دارد.',
          videoUrl: 'https://example.com/middle-math-ch2.mp4',
          duration: '۲۲ دقیقه',
        },
      ],
    },
    {
      id: 'science',
      name: 'علوم',
      icon: '⚗️',
      color: '#4ECDC4',
      chapters: [
        {
          id: 'ch1',
          title: 'فصل ۱: ماده و تغییرات آن',
          content: 'ماده هر چیزی است که جرم دارد و فضا اشغال می‌کند. مواد می‌توانند تغییرات فیزیکی یا شیمیایی داشته باشند.',
          videoUrl: 'https://example.com/middle-science-ch1.mp4',
          duration: '۲۰ دقیقه',
        },
      ],
    },
    {
      id: 'persian',
      name: 'فارسی',
      icon: '✍️',
      color: '#FFE66D',
      chapters: [
        {
          id: 'ch1',
          title: 'فصل ۱: شعر و شاعر',
          content: 'شعر یکی از زیباترین گونه‌های ادبیات فارسی است. شاعران بزرگ ایران مانند حافظ، سعدی و فردوسی آثار ماندگاری خلق کرده‌اند.',
          videoUrl: 'https://example.com/middle-persian-ch1.mp4',
          duration: '۱۸ دقیقه',
        },
      ],
    },
    {
      id: 'english',
      name: 'زبان انگلیسی',
      icon: '🗣️',
      color: '#A8E6CF',
      chapters: [
        {
          id: 'ch1',
          title: 'Chapter 1: Present Simple',
          content: 'The present simple tense is used for habits, facts, and general truths. For example: I study every day.',
          videoUrl: 'https://example.com/middle-english-ch1.mp4',
          duration: '۱۵ دقیقه',
        },
      ],
    },
  ],
  high: [
    {
      id: 'math',
      name: 'ریاضی',
      icon: '∫',
      color: '#FF6B6B',
      chapters: [
        {
          id: 'ch1',
          title: 'فصل ۱: تابع',
          content: 'تابع رابطه‌ای بین دو مجموعه است که به هر عضو از مجموعه اول، دقیقاً یک عضو از مجموعه دوم را نسبت می‌دهد.',
          videoUrl: 'https://example.com/high-math-ch1.mp4',
          duration: '۳۰ دقیقه',
        },
        {
          id: 'ch2',
          title: 'فصل ۲: حد و پیوستگی',
          content: 'حد مفهوم بنیادی در حساب دیفرانسیل و انتگرال است. پیوستگی تابع به معنای عدم وجود پرش در نمودار آن است.',
          videoUrl: 'https://example.com/high-math-ch2.mp4',
          duration: '۳۵ دقیقه',
        },
      ],
    },
    {
      id: 'physics',
      name: 'فیزیک',
      icon: '⚛️',
      color: '#DDA0DD',
      chapters: [
        {
          id: 'ch1',
          title: 'فصل ۱: حرکت‌شناسی',
          content: 'حرکت‌شناسی شاخه‌ای از فیزیک است که به مطالعه حرکت اجسام بدون توجه به علت حرکت می‌پردازد.',
          videoUrl: 'https://example.com/high-physics-ch1.mp4',
          duration: '۲۸ دقیقه',
        },
      ],
    },
    {
      id: 'chemistry',
      name: 'شیمی',
      icon: '🧪',
      color: '#F0E68C',
      chapters: [
        {
          id: 'ch1',
          title: 'فصل ۱: ساختار اتم',
          content: 'اتم کوچک‌ترین واحد تشکیل‌دهنده ماده است. اتم از پروتون، نوترون و الکترون تشکیل شده است.',
          videoUrl: 'https://example.com/high-chemistry-ch1.mp4',
          duration: '۲۵ دقیقه',
        },
      ],
    },
    {
      id: 'persian',
      name: 'فارسی',
      icon: '📜',
      color: '#FFE66D',
      chapters: [
        {
          id: 'ch1',
          title: 'فصل ۱: سبک‌شناسی',
          content: 'سبک‌شناسی به بررسی ویژگی‌های زبانی و ادبی متون مختلف می‌پردازد. سبک‌های مختلف شامل سبک خراسانی، عراقی و هندی هستند.',
          videoUrl: 'https://example.com/high-persian-ch1.mp4',
          duration: '۲۲ دقیقه',
        },
      ],
    },
    {
      id: 'english',
      name: 'زبان انگلیسی',
      icon: '📝',
      color: '#A8E6CF',
      chapters: [
        {
          id: 'ch1',
          title: 'Chapter 1: Advanced Grammar',
          content: 'Advanced grammar includes complex sentence structures, passive voice, and conditional sentences.',
          videoUrl: 'https://example.com/high-english-ch1.mp4',
          duration: '۲۰ دقیقه',
        },
      ],
    },
  ],
};

// Virtual Teacher Component
const VirtualTeacher: React.FC<{ isSpeaking: boolean; emotion: 'happy' | 'thinking' | 'explaining' }> = ({ 
  isSpeaking, 
  emotion 
}) => {
  return (
    <div className="relative w-48 h-48 mx-auto mb-4">
      {/* Body */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-24 bg-gradient-to-b from-blue-400 to-blue-600 rounded-t-full shadow-lg" />
      
      {/* Head */}
      <div className={`absolute bottom-20 left-1/2 transform -translate-x-1/2 w-28 h-28 bg-gradient-to-b from-amber-200 to-amber-300 rounded-full shadow-xl ${isSpeaking ? 'animate-pulse' : ''}`}>
        {/* Hair */}
        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-32 h-16 bg-gradient-to-b from-amber-800 to-amber-900 rounded-t-full" />
        
        {/* Eyes */}
        <div className="absolute top-10 left-6 w-4 h-4 bg-white rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-gray-800 rounded-full animate-blink" />
        </div>
        <div className="absolute top-10 right-6 w-4 h-4 bg-white rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-gray-800 rounded-full animate-blink" />
        </div>
        
        {/* Mouth */}
        <div className={`absolute bottom-6 left-1/2 transform -translate-x-1/2 w-8 h-4 ${emotion === 'happy' || isSpeaking ? 'bg-red-400' : 'bg-red-300'} rounded-b-full transition-all duration-300 ${isSpeaking ? 'animate-talk' : ''}`} />
        
        {/* Glasses */}
        <div className="absolute top-9 left-4 w-20 h-8 border-2 border-gray-600 rounded-lg opacity-60" />
        
        {/* Smile lines when happy */}
        {emotion === 'happy' && (
          <>
            <div className="absolute top-8 left-4 w-2 h-1 bg-amber-400 rounded-full transform rotate-12" />
            <div className="absolute top-8 right-4 w-2 h-1 bg-amber-400 rounded-full transform -rotate-12" />
          </>
        )}
      </div>
      
      {/* Hands */}
      <div className={`absolute bottom-4 left-8 w-8 h-12 bg-gradient-to-b from-amber-200 to-amber-300 rounded-full shadow-md transform transition-all duration-300 ${isSpeaking ? 'rotate-12 translate-y-[-10px]' : ''}`} />
      <div className={`absolute bottom-4 right-8 w-8 h-12 bg-gradient-to-b from-amber-200 to-amber-300 rounded-full shadow-md transform transition-all duration-300 ${isSpeaking ? '-rotate-12 translate-y-[-10px]' : ''}`} />
      
      {/* Speech bubble indicator */}
      {isSpeaking && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      )}
    </div>
  );
};

// Main Component
const EducationalPlatform: React.FC = () => {
  const [selectedGrade, setSelectedGrade] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<string | null>(null);
  const [currentContent, setCurrentContent] = useState<Chapter | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTeacherSpeaking, setIsTeacherSpeaking] = useState(false);
  const [teacherEmotion, setTeacherEmotion] = useState<'happy' | 'thinking' | 'explaining'>('happy');
  const [showVideo, setShowVideo] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Get available subjects based on selected grade
  const availableSubjects = selectedGrade ? subjectsData[selectedGrade] : [];
  const currentSubject = availableSubjects.find(s => s.id === selectedSubject);
  const currentChapter = currentSubject?.chapters.find(c => c.id === selectedChapter);

  // Handle grade selection
  const handleGradeSelect = (gradeId: string) => {
    setSelectedGrade(gradeId);
    setSelectedSubject(null);
    setSelectedChapter(null);
    setCurrentContent(null);
    setMessages([]);
    setTeacherEmotion('happy');
  };

  // Handle subject selection
  const handleSubjectSelect = (subjectId: string) => {
    setSelectedSubject(subjectId);
    setSelectedChapter(null);
    setCurrentContent(null);
    setMessages([]);
    setTeacherEmotion('happy');
  };

  // Handle chapter selection
  const handleChapterSelect = (chapter: Chapter) => {
    setSelectedChapter(chapter.id);
    setCurrentContent(chapter);
    setTeacherEmotion('thinking');
    
    // Add initial teacher message
    setTimeout(() => {
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        type: 'teacher',
        content: `سلام! من معلم هوشمند شما هستم. امروز می‌خواهیم "${chapter.title}" را با هم یاد بگیریم. آماده‌ای؟`,
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
      setIsTeacherSpeaking(true);
      setTeacherEmotion('explaining');
      
      setTimeout(() => {
        setIsTeacherSpeaking(false);
      }, 3000);
    }, 500);
  };

  // Simulate AI response
  const generateAIResponse = (question: string): string => {
    const responses = [
      "سوال خیلی خوبی پرسیدی! بذار بیشتر توضیح بدم...",
      "آفرین که سوال می‌پرسی! این نشونه‌ی یادگیری عمیقه.",
      "ببین، اگر دقت کنی متوجه می‌شی که...",
      "عالیه! بذار با یه مثال ساده‌تر برات توضیح بدم.",
      "این مبحث کمی پیچیده‌ست، اما با هم یادش می‌گیریم!",
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    return `${randomResponse}\n\n${currentContent?.content || 'محتوای آموزشی در حال بارگذاری...'}`;
  };

  // Handle chat message
  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: chatInput,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsTeacherSpeaking(true);
    setTeacherEmotion('thinking');

    // Simulate AI thinking and response
    setTimeout(() => {
      setTeacherEmotion('explaining');
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'teacher',
        content: generateAIResponse(chatInput),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
      
      setTimeout(() => {
        setIsTeacherSpeaking(false);
        setTeacherEmotion('happy');
      }, 3000);
    }, 1500);
  };

  // Handle video play
  const handlePlayVideo = () => {
    setShowVideo(true);
    setTeacherEmotion('explaining');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 p-4">
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes talk {
          0%, 100% { height: 4px; }
          50% { height: 8px; }
        }
        .animate-blink {
          animation: blink 3s infinite;
        }
        .animate-talk {
          animation: talk 0.3s infinite;
        }
      `}</style>

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
          🎓 مدرسه هوشمند من
        </h1>
        <p className="text-gray-600 text-lg">یادگیری با معلم مجازی هوشمند</p>
      </div>

      {/* Virtual Teacher */}
      <div className="bg-white rounded-3xl shadow-2xl p-6 mb-6 max-w-md mx-auto">
        <VirtualTeacher isSpeaking={isTeacherSpeaking} emotion={teacherEmotion} />
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-800">معلم هوشمند شما</h3>
          <p className="text-gray-500 text-sm">همیشه آماده پاسخ به سوالات شما</p>
        </div>
      </div>

      {/* Grade Selection */}
      {!selectedGrade && (
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
            📚 مقطع تحصیلی خود را انتخاب کنید
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {grades.map((grade) => (
              <button
                key={grade.id}
                onClick={() => handleGradeSelect(grade.id)}
                className="transform hover:scale-105 transition-all duration-300 bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl cursor-pointer border-4 border-transparent hover:border-purple-400"
                style={{ backgroundColor: grade.color }}
              >
                <div className="text-6xl mb-4">{grade.icon}</div>
                <h3 className="text-2xl font-bold text-gray-800">{grade.name}</h3>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Subject Selection */}
      {selectedGrade && !selectedSubject && (
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setSelectedGrade(null)}
            className="mb-4 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
          >
            ← بازگشت
          </button>
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
            📖 درس مورد نظر را انتخاب کنید
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {availableSubjects.map((subject) => (
              <button
                key={subject.id}
                onClick={() => handleSubjectSelect(subject.id)}
                className="transform hover:scale-105 transition-all duration-300 bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl cursor-pointer"
              >
                <div className="text-4xl mb-2">{subject.icon}</div>
                <h3 className="text-lg font-bold text-gray-800">{subject.name}</h3>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chapter Selection */}
      {selectedGrade && selectedSubject && !selectedChapter && (
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setSelectedSubject(null)}
            className="mb-4 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
          >
            ← بازگشت
          </button>
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
            📝 فصل را انتخاب کنید
          </h2>
          <div className="space-y-4">
            {currentSubject?.chapters.map((chapter) => (
              <button
                key={chapter.id}
                onClick={() => handleChapterSelect(chapter)}
                className="w-full bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 text-right hover:bg-blue-50"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-2">{chapter.title}</h3>
                {chapter.videoUrl && (
                  <span className="inline-block bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
                    🎥 ویدئو آموزشی ({chapter.duration})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Content Display */}
      {selectedGrade && selectedSubject && selectedChapter && currentContent && (
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Content */}
          <div className="space-y-6">
            <button
              onClick={() => setSelectedChapter(null)}
              className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
            >
              ← بازگشت به فصل‌ها
            </button>

            {/* Video Player */}
            {currentContent.videoUrl && (
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">🎥 ویدئو آموزشی</h3>
                {!showVideo ? (
                  <button
                    onClick={handlePlayVideo}
                    className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-8 rounded-xl text-2xl font-bold hover:from-red-600 hover:to-red-700 transition-all transform hover:scale-105"
                  >
                    ▶️ پخش ویدئو ({currentContent.duration})
                  </button>
                ) : (
                  <div className="aspect-video bg-gray-900 rounded-xl flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="text-6xl mb-4">🎬</div>
                      <p>ویدئو در حال پخش...</p>
                      <button
                        onClick={() => setShowVideo(false)}
                        className="mt-4 px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600"
                      >
                        بستن ویدئو
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Lesson Content */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                📖 {currentContent.title}
              </h3>
              <div className="text-gray-700 leading-loose text-lg whitespace-pre-line">
                {currentContent.content}
              </div>
            </div>
          </div>

          {/* Right Column - Chat */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4">
              <h3 className="text-xl font-bold text-white">💬 گفتگو با معلم هوشمند</h3>
              <p className="text-white text-sm opacity-90">هر سوالی داری بپرس!</p>
            </div>
            
            {/* Messages */}
            <div className="h-96 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <p className="whitespace-pre-line">{message.content}</p>
                    <span className={`text-xs mt-2 block ${message.type === 'user' ? 'text-white opacity-70' : 'text-gray-500'}`}>
                      {message.timestamp.toLocaleTimeString('fa-IR')}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2 space-x-reverse">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="سوال خود را بنویسید..."
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                  dir="rtl"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!chatInput.trim()}
                  className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                >
                  ارسال
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="text-center mt-12 text-gray-500">
        <p>🌟 یادگیری هوشمند با تکنولوژی هوش مصنوعی 🌟</p>
      </div>
    </div>
  );
};

export default EducationalPlatform;
