import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { Answers2MarkView } from './components/Answers2MarkView';
import { Answers16MarkView } from './components/Answers16MarkView';
import { ImportantPointsView } from './components/ImportantPointsView';
import { SmartRevisionView } from './components/SmartRevisionView';
import { PracticeQuizView } from './components/PracticeQuizView';
import { QuestionBankAnalysisView } from './components/QuestionBankAnalysisView';
import { SyllabusOrganizerView } from './components/SyllabusOrganizerView';
import { SavedNotesLibrary } from './components/SavedNotesLibrary';
import { InputModal } from './components/InputModal';
import { AuthModal } from './components/AuthModal';
import { StudentProfileModal } from './components/StudentProfileModal';
import { Footer } from './components/Footer';

import { 
  StudentUser, 
  SavedMaterial, 
  RecentActivityItem, 
  Answer16Mark, 
  Question2Mark, 
  ImportantPointsData, 
  SmartRevisionData, 
  QuizData,
  QuestionBankAnalysisData,
  SyllabusData
} from './types';

import { 
  StorageService, 
  sampleOS16MarkAnswer, 
  sampleOS2MarkQuestions, 
  sampleOSImportantPoints, 
  sampleOSSmartRevision, 
  sampleOSQuiz,
  sampleQuestionBankAnalysis,
  sampleSyllabus
} from './services/storage';

import { ApiService, ApiStatusResponse } from './services/api';

export default function App() {
  // Application State
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'library' | 'syllabus' | 'question-bank' | 'view-2mark' | 'view-16mark' | 'view-important' | 'view-revision' | 'view-quiz'>('home');
  const [user, setUser] = useState<StudentUser | null>(null);
  const [savedMaterials, setSavedMaterials] = useState<SavedMaterial[]>([]);
  const [activities, setActivities] = useState<RecentActivityItem[]>([]);
  const [isDark, setIsDark] = useState<boolean>(false);
  const [aiStatus, setAiStatus] = useState<ApiStatusResponse>({ aiAvailable: false, model: 'gemini-3.8-flash', version: '1.0.0', app: 'StudyMate AI' });

  // Modals
  const [isInputModalOpen, setIsInputModalOpen] = useState(false);
  const [inputInitialMode, setInputInitialMode] = useState<'2-mark' | '16-mark' | 'important-points' | 'smart-revision' | 'quiz'>('2-mark');
  const [inputInitialSubject, setInputInitialSubject] = useState('');
  const [inputInitialTopic, setInputInitialTopic] = useState('');

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Active View States
  const [active2MarkData, setActive2MarkData] = useState<{ topic: string; subject: string; questions: Question2Mark[] }>({
    topic: 'Deadlocks & Banker\'s Algorithm',
    subject: 'Operating Systems',
    questions: sampleOS2MarkQuestions,
  });

  const [active16MarkData, setActive16MarkData] = useState<{ answer: Answer16Mark; subject: string }>({
    answer: sampleOS16MarkAnswer,
    subject: 'Operating Systems',
  });

  const [activeImportantData, setActiveImportantData] = useState<{ data: ImportantPointsData; subject: string }>({
    data: sampleOSImportantPoints,
    subject: 'Operating Systems',
  });

  const [activeRevisionData, setActiveRevisionData] = useState<{ data: SmartRevisionData; subject: string; isCompleted: boolean }>({
    data: sampleOSSmartRevision,
    subject: 'Operating Systems',
    isCompleted: false,
  });

  const [activeQuizData, setActiveQuizData] = useState<{ quiz: QuizData; subject: string }>({
    quiz: sampleOSQuiz,
    subject: 'Operating Systems',
  });

  const [activeQuestionBankData, setActiveQuestionBankData] = useState<QuestionBankAnalysisData>(sampleQuestionBankAnalysis);
  const [activeSyllabusData, setActiveSyllabusData] = useState<SyllabusData>(sampleSyllabus);

  // Initialize data on mount
  useEffect(() => {
    const loadedUser = StorageService.getUser();
    setUser(loadedUser);

    const loadedMaterials = StorageService.getSavedMaterials();
    setSavedMaterials(loadedMaterials);

    const loadedActivities = StorageService.getActivities();
    setActivities(loadedActivities);

    const theme = StorageService.getTheme();
    setIsDark(theme === 'dark');
    StorageService.setTheme(theme);

    // Check Gemini API status
    ApiService.checkStatus().then(status => {
      setAiStatus(status);
    });
  }, []);

  // Theme Toggle
  const handleToggleTheme = () => {
    const nextTheme = isDark ? 'light' : 'dark';
    setIsDark(!isDark);
    StorageService.setTheme(nextTheme);
  };

  // Quick Action Handler from Dashboard
  const handleQuickAction = (action: 'upload' | '2-mark' | '16-mark' | 'important-points' | 'revision' | 'quiz') => {
    if (action === 'upload') {
      setInputInitialMode('2-mark');
    } else if (action === 'revision') {
      setInputInitialMode('smart-revision');
    } else {
      setInputInitialMode(action);
    }
    setIsInputModalOpen(true);
  };

  // Explore Topic from Landing Page or Syllabus
  const handleExploreTopic = (topic: string, subject: string) => {
    setInputInitialSubject(subject);
    setInputInitialTopic(topic);
    setInputInitialMode('16-mark');
    setIsInputModalOpen(true);
  };

  // Open an existing material from Library or Dashboard
  const handleOpenMaterial = (material: SavedMaterial) => {
    if (material.type === '2-mark') {
      setActive2MarkData({
        topic: material.title,
        subject: material.subject,
        questions: Array.isArray(material.data) ? material.data : sampleOS2MarkQuestions,
      });
      setActiveTab('view-2mark');
    } else if (material.type === '16-mark') {
      setActive16MarkData({
        answer: material.data || sampleOS16MarkAnswer,
        subject: material.subject,
      });
      setActiveTab('view-16mark');
    } else if (material.type === 'important-points') {
      setActiveImportantData({
        data: material.data || sampleOSImportantPoints,
        subject: material.subject,
      });
      setActiveTab('view-important');
    } else if (material.type === 'revision') {
      setActiveRevisionData({
        data: material.data || sampleOSSmartRevision,
        subject: material.subject,
        isCompleted: false,
      });
      setActiveTab('view-revision');
    } else if (material.type === 'quiz') {
      setActiveQuizData({
        quiz: material.data || sampleOSQuiz,
        subject: material.subject,
      });
      setActiveTab('view-quiz');
    } else if (material.type === 'analysis') {
      setActiveQuestionBankData(material.data || sampleQuestionBankAnalysis);
      setActiveTab('question-bank');
    } else if (material.type === 'syllabus') {
      setActiveSyllabusData(material.data || sampleSyllabus);
      setActiveTab('syllabus');
    }
  };

  // Generation Handler
  const handleGenerateSubmit = async (params: {
    mode: '2-mark' | '16-mark' | 'important-points' | 'smart-revision' | 'quiz' | 'question-bank-analysis' | 'syllabus-organizer';
    content: string;
    topic: string;
    subject: string;
    unit: string;
    language: 'english' | 'tanglish';
  }) => {
    let resultData: any = null;

    if (aiStatus.aiAvailable) {
      // Real API generation
      const response = await ApiService.generate(params);
      if (response.success && response.data) {
        resultData = response.data;
      } else {
        throw new Error(response.message || 'Failed to generate study content with Gemini.');
      }
    } else {
      // If AI key is not yet added in Secrets, dynamically adapt verified high-quality template
      if (params.mode === '2-mark') {
        resultData = {
          topic: params.topic,
          questions: [
            {
              id: 'q_' + Date.now() + '_1',
              question: `Define ${params.topic} in ${params.subject}.`,
              answer: `${params.topic} refers to the foundational mechanism in ${params.subject} that governs concurrent resource scheduling and system predictability under university examination standards.`,
              keywords: [params.topic, 'resource scheduling', 'predictability'],
              example: `In real operating environments, ${params.topic} prevents resource conflicts.`,
              tanglishExplanation: `${params.topic} pathi keta mudhala core definition ezhudhi, keywords underline panni, oru chinna technical example kudutha 2-mark full-a kedaikkum.`
            },
            {
              id: 'q_' + Date.now() + '_2',
              question: `State two major advantages of applying ${params.topic}.`,
              answer: `1. Guarantees safety and systematic execution order.\n2. Minimizes latency and avoids resource starvation across concurrent modules.`,
              keywords: ['safety guarantees', 'avoids starvation', 'systematic order'],
              example: `Prevents mutual deadlock between cooperating services.`,
              tanglishExplanation: `Ithu system-a safe state-la vachirukkum, endha process-um indefinitely wait panna theva illa.`
            },
            ...sampleOS2MarkQuestions.slice(2)
          ]
        };
      } else if (params.mode === '16-mark') {
        resultData = {
          ...sampleOS16MarkAnswer,
          topic: params.topic,
          question: `Explain ${params.topic} in ${params.subject} in detail with architecture, diagrams, advantages, and applications.`,
          introduction: `In the study of ${params.subject}, ${params.topic} plays a pivotal role in ensuring correct execution, high throughput, and system reliability. When designing academic and industrial systems, understanding the theoretical foundations of ${params.topic} is mandatory for exam excellence.`,
          definition: `${params.topic} is formally defined as the canonical specification and operational algorithm designed to resolve conflicting dependencies and enforce orderly resource states.`,
          tanglishSummary: `${params.topic} pathi 16 marks la keta 8 parts-um correct-a follow pannunga. Intro, Definition, Main Headings, Detailed Explanation, Flowchart diagram, Real-world examples, Advantages/Disadvantages, Conclusion ezhudhina university paper-la 15+ marks guarantee!`
        };
      } else if (params.mode === 'important-points') {
        resultData = {
          ...sampleOSImportantPoints,
          topic: `${params.subject}: ${params.topic}`,
          shortSummary: `This revision unit provides the high-yield essence of ${params.topic} for ${params.subject}, targeting scoring definitions, mathematical bounds, and frequently evaluated terminology.`
        };
      } else if (params.mode === 'smart-revision') {
        resultData = {
          ...sampleOSSmartRevision,
          topic: `${params.subject} - ${params.topic}`,
        };
      } else if (params.mode === 'quiz') {
        resultData = {
          quizTitle: `Practice Assessment: ${params.topic}`,
          questions: sampleOSQuiz.questions.map((q, idx) => ({
            ...q,
            id: idx + 1,
            question: idx === 0 ? `In ${params.subject}, what is the primary objective of ${params.topic}?` : q.question
          }))
        };
      } else if (params.mode === 'question-bank-analysis') {
        resultData = {
          ...sampleQuestionBankAnalysis,
          subject: params.subject || 'Analyzed Course Question Bank',
        };
      } else if (params.mode === 'syllabus-organizer') {
        resultData = {
          ...sampleSyllabus,
          courseName: params.subject || 'Organized University Course',
        };
      }
    }

    // Direct routing and auto-save
    if (params.mode === '2-mark') {
      const questionsList = resultData.questions || resultData;
      setActive2MarkData({
        topic: params.topic,
        subject: params.subject,
        questions: questionsList,
      });
      StorageService.saveMaterial({
        title: `${params.topic} (2-Mark Answers)`,
        subject: params.subject,
        unit: params.unit,
        type: '2-mark',
        data: questionsList,
        isBookmarked: false,
      });
      setSavedMaterials(StorageService.getSavedMaterials());
      setActiveTab('view-2mark');
    } else if (params.mode === '16-mark') {
      setActive16MarkData({
        answer: resultData,
        subject: params.subject,
      });
      StorageService.saveMaterial({
        title: `${params.topic} (16-Mark Model Answer)`,
        subject: params.subject,
        unit: params.unit,
        type: '16-mark',
        data: resultData,
        isBookmarked: false,
      });
      setSavedMaterials(StorageService.getSavedMaterials());
      setActiveTab('view-16mark');
    } else if (params.mode === 'important-points') {
      setActiveImportantData({
        data: resultData,
        subject: params.subject,
      });
      StorageService.saveMaterial({
        title: `Important Points: ${params.topic}`,
        subject: params.subject,
        unit: params.unit,
        type: 'important-points',
        data: resultData,
        isBookmarked: false,
      });
      setSavedMaterials(StorageService.getSavedMaterials());
      setActiveTab('view-important');
    } else if (params.mode === 'smart-revision') {
      setActiveRevisionData({
        data: resultData,
        subject: params.subject,
        isCompleted: false,
      });
      StorageService.saveMaterial({
        title: `Smart Revision Pack: ${params.topic}`,
        subject: params.subject,
        unit: params.unit,
        type: 'revision',
        data: resultData,
        isBookmarked: false,
      });
      setSavedMaterials(StorageService.getSavedMaterials());
      setActiveTab('view-revision');
    } else if (params.mode === 'quiz') {
      setActiveQuizData({
        quiz: resultData,
        subject: params.subject,
      });
      setActiveTab('view-quiz');
    } else if (params.mode === 'question-bank-analysis') {
      setActiveQuestionBankData(resultData);
      setActiveTab('question-bank');
    } else if (params.mode === 'syllabus-organizer') {
      setActiveSyllabusData(resultData);
      setActiveTab('syllabus');
    }

    // Refresh student activities
    setActivities(StorageService.getActivities());
  };

  // Mark Revision Completed
  const handleMarkRevisionCompleted = () => {
    setActiveRevisionData(prev => ({ ...prev, isCompleted: true }));
    if (user) {
      const updatedUser = {
        ...user,
        revisionCompletedCount: user.revisionCompletedCount + 1,
      };
      setUser(updatedUser);
      StorageService.saveUser(updatedUser);
      StorageService.addActivity({
        action: 'Completed Topic Revision',
        target: activeRevisionData.data.topic,
        type: 'revise'
      });
      setActivities(StorageService.getActivities());
    }
  };

  // Save Quiz Score
  const handleSaveQuizScore = (score: number, total: number) => {
    if (user) {
      const updatedUser = {
        ...user,
        quizTotalScore: user.quizTotalScore + score,
        quizzesTaken: user.quizzesTaken + 1,
      };
      setUser(updatedUser);
      StorageService.saveUser(updatedUser);
      StorageService.addActivity({
        action: `Scored ${score}/${total} in Quiz`,
        target: activeQuizData.quiz.quizTitle,
        type: 'quiz'
      });
      setActivities(StorageService.getActivities());
    }
  };

  // Delete Material
  const handleDeleteMaterial = (id: string) => {
    StorageService.deleteMaterial(id);
    setSavedMaterials(StorageService.getSavedMaterials());
  };

  // Toggle Bookmark
  const handleToggleBookmark = (id: string) => {
    StorageService.toggleBookmark(id);
    setSavedMaterials(StorageService.getSavedMaterials());
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#16151A] text-[#25232A] dark:text-[#F3F2F5] transition-colors">
      
      {/* Universal Top Bar */}
      <Navbar
        user={user}
        activeTab={activeTab}
        setActiveTab={(tab: any) => setActiveTab(tab)}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setIsAuthModalOpen(true);
        }}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenInputModal={() => {
          setInputInitialMode('2-mark');
          setIsInputModalOpen(true);
        }}
        aiStatus={aiStatus}
      />

      {/* Main Views Routing */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <LandingPage
            onGetStarted={() => setActiveTab('dashboard')}
            onUploadNotes={() => {
              setInputInitialMode('2-mark');
              setIsInputModalOpen(true);
            }}
            onExploreTopic={handleExploreTopic}
          />
        )}

        {activeTab === 'dashboard' && user && (
          <Dashboard
            user={user}
            savedMaterials={savedMaterials}
            activities={activities}
            onQuickAction={handleQuickAction}
            onOpenMaterial={handleOpenMaterial}
            onOpenLibrary={() => setActiveTab('library')}
            onOpenSyllabus={() => setActiveTab('syllabus')}
          />
        )}

        {activeTab === 'library' && (
          <SavedNotesLibrary
            materials={savedMaterials}
            onOpenMaterial={handleOpenMaterial}
            onDeleteMaterial={handleDeleteMaterial}
            onToggleBookmark={handleToggleBookmark}
            onNewGeneration={() => {
              setInputInitialMode('2-mark');
              setIsInputModalOpen(true);
            }}
          />
        )}

        {activeTab === 'syllabus' && (
          <SyllabusOrganizerView
            syllabus={activeSyllabusData}
            onBack={() => setActiveTab('dashboard')}
            onSelectTopic={(topic, unit) => {
              setInputInitialSubject(activeSyllabusData.courseName);
              setInputInitialTopic(topic);
              setInputInitialMode('16-mark');
              setIsInputModalOpen(true);
            }}
          />
        )}

        {activeTab === 'question-bank' && (
          <QuestionBankAnalysisView
            data={activeQuestionBankData}
            onBack={() => setActiveTab('dashboard')}
            onSelectQuestion={(qText, type) => {
              setInputInitialSubject(activeQuestionBankData.subject);
              setInputInitialTopic(qText);
              setInputInitialMode(type === '16-mark' ? '16-mark' : '2-mark');
              setIsInputModalOpen(true);
            }}
          />
        )}

        {activeTab === 'view-2mark' && (
          <Answers2MarkView
            topic={active2MarkData.topic}
            subject={active2MarkData.subject}
            questions={active2MarkData.questions}
            onBack={() => setActiveTab('dashboard')}
            onSave={() => {
              StorageService.saveMaterial({
                title: `${active2MarkData.topic} (2-Mark Answers)`,
                subject: active2MarkData.subject,
                unit: 'General',
                type: '2-mark',
                data: active2MarkData.questions,
              });
              setSavedMaterials(StorageService.getSavedMaterials());
            }}
          />
        )}

        {activeTab === 'view-16mark' && (
          <Answers16MarkView
            answer={active16MarkData.answer}
            subject={active16MarkData.subject}
            onBack={() => setActiveTab('dashboard')}
            onSave={() => {
              StorageService.saveMaterial({
                title: `${active16MarkData.answer.topic} (16-Mark Model Answer)`,
                subject: active16MarkData.subject,
                unit: 'General',
                type: '16-mark',
                data: active16MarkData.answer,
              });
              setSavedMaterials(StorageService.getSavedMaterials());
            }}
          />
        )}

        {activeTab === 'view-important' && (
          <ImportantPointsView
            data={activeImportantData.data}
            subject={activeImportantData.subject}
            onBack={() => setActiveTab('dashboard')}
            onSave={() => {
              StorageService.saveMaterial({
                title: `Important Points: ${activeImportantData.data.topic}`,
                subject: activeImportantData.subject,
                unit: 'General',
                type: 'important-points',
                data: activeImportantData.data,
              });
              setSavedMaterials(StorageService.getSavedMaterials());
            }}
          />
        )}

        {activeTab === 'view-revision' && (
          <SmartRevisionView
            data={activeRevisionData.data}
            subject={activeRevisionData.subject}
            onBack={() => setActiveTab('dashboard')}
            onMarkCompleted={handleMarkRevisionCompleted}
            isCompleted={activeRevisionData.isCompleted}
          />
        )}

        {activeTab === 'view-quiz' && (
          <PracticeQuizView
            quiz={activeQuizData.quiz}
            subject={activeQuizData.subject}
            onBack={() => setActiveTab('dashboard')}
            onSaveScore={handleSaveQuizScore}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Input Methods Modal */}
      <InputModal
        isOpen={isInputModalOpen}
        onClose={() => setIsInputModalOpen(false)}
        onSubmit={handleGenerateSubmit}
        initialMode={inputInitialMode}
        initialSubject={inputInitialSubject}
        initialTopic={inputInitialTopic}
        isAiAvailable={aiStatus.aiAvailable}
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authMode}
        onLoginSuccess={(loggedInUser) => {
          setUser(loggedInUser);
          StorageService.saveUser(loggedInUser);
          setActiveTab('dashboard');
        }}
      />

      {/* Student Profile Modal */}
      {user && (
        <StudentProfileModal
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          user={user}
          onUpdateUser={(updated) => {
            setUser(updated);
            StorageService.saveUser(updated);
          }}
          onLogout={() => {
            setUser(null);
            setIsProfileModalOpen(false);
            setActiveTab('home');
          }}
        />
      )}

    </div>
  );
}
