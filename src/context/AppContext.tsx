import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, ChatMessage, QuizResult, SubjectName, ClassLevel, Language } from '../types';
import { INITIAL_CHAT_MESSAGES } from '../data/mockData';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Rohan Sharma',
  selectedClass: 'Class 10',
  preferredLanguage: 'Hinglish',
  subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'],
  board: 'CBSE Board',
  streak: 5,
  questionsAttempted: 42,
  accuracy: 88,
  isOnboarded: true,
  isAuthenticated: true,
  authMethod: 'google',
  email: 'rohan.sharma@gmail.com',
};

interface AppContextType {
  userProfile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  completeOnboarding: (data: { selectedClass: ClassLevel; preferredLanguage: Language; subjects: SubjectName[]; name?: string }) => void;
  chatMessages: ChatMessage[];
  addChatMessage: (msg: ChatMessage) => void;
  clearChat: () => void;
  activeSubject: SubjectName;
  setActiveSubject: (subject: SubjectName) => void;
  activeClass: ClassLevel;
  setActiveClass: (cls: ClassLevel) => void;
  activeLanguage: Language;
  setActiveLanguage: (lang: Language) => void;
  bookmarks: string[];
  toggleBookmark: (id: string) => void;
  quizHistory: QuizResult[];
  addQuizResult: (result: QuizResult) => void;
  incrementStreak: () => void;
  resetApp: () => void;
  
  // Auth extensions
  loginWithGoogle: (mockEmail?: string, mockName?: string) => Promise<{ isNewUser: boolean }>;
  sendPhoneOtp: (phone: string, countryCode: string) => Promise<boolean>;
  verifyPhoneOtp: (otp: string, phone: string) => Promise<{ isNewUser: boolean }>;
  completeProfileSetup: (data: { name: string; selectedClass: ClassLevel; preferredLanguage: Language; subjects: SubjectName[]; board?: string }) => void;
  logout: () => void;
  pendingPhone?: { phone: string; countryCode: string };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PROFILE: '@studysolve_profile_v2',
  CHAT: '@studysolve_chat_v2',
  BOOKMARKS: '@studysolve_bookmarks_v2',
  QUIZ: '@studysolve_quiz_v2',
  AUTH: '@studysolve_auth_v2',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [activeSubject, setActiveSubject] = useState<SubjectName>('Mathematics');
  const [activeClass, setActiveClass] = useState<ClassLevel>('Class 10');
  const [activeLanguage, setActiveLanguage] = useState<Language>('Hinglish');
  const [bookmarks, setBookmarks] = useState<string[]>(['math-sol-1', 'pq-1']);
  const [pendingPhone, setPendingPhone] = useState<{ phone: string; countryCode: string } | undefined>(undefined);
  const [quizHistory, setQuizHistory] = useState<QuizResult[]>([
    {
      date: 'Today',
      subject: 'Mathematics',
      topic: 'Quadratic Equations',
      score: 4,
      total: 5,
      accuracy: 80,
      weakTopics: ['Formula Signs'],
    },
    {
      date: 'Yesterday',
      subject: 'Physics',
      topic: 'Electricity',
      score: 5,
      total: 5,
      accuracy: 100,
      weakTopics: [],
    }
  ]);

  // Load stored state on mount
  useEffect(() => {
    const loadState = async () => {
      try {
        const storedProfile = await AsyncStorage.getItem(STORAGE_KEYS.PROFILE);
        if (storedProfile) {
          const parsed = JSON.parse(storedProfile);
          setUserProfile(parsed);
          if (parsed.selectedClass) setActiveClass(parsed.selectedClass);
          if (parsed.preferredLanguage) setActiveLanguage(parsed.preferredLanguage);
        }

        const storedChat = await AsyncStorage.getItem(STORAGE_KEYS.CHAT);
        if (storedChat) {
          const parsedChat = JSON.parse(storedChat);
          if (Array.isArray(parsedChat) && parsedChat.length > 0) {
            setChatMessages(parsedChat);
          }
        }

        const storedBookmarks = await AsyncStorage.getItem(STORAGE_KEYS.BOOKMARKS);
        if (storedBookmarks) {
          setBookmarks(JSON.parse(storedBookmarks));
        }

        const storedQuiz = await AsyncStorage.getItem(STORAGE_KEYS.QUIZ);
        if (storedQuiz) {
          setQuizHistory(JSON.parse(storedQuiz));
        }
      } catch (e) {
        console.warn('Error loading local storage state', e);
      }
    };
    loadState();
  }, []);

  const saveProfile = async (newProfile: UserProfile) => {
    setUserProfile(newProfile);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(newProfile));
    } catch (e) {
      console.error(e);
    }
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    const updated = { ...userProfile, ...updates };
    saveProfile(updated);
  };

  const completeOnboarding = (data: { selectedClass: ClassLevel; preferredLanguage: Language; subjects: SubjectName[]; name?: string }) => {
    const updated: UserProfile = {
      ...userProfile,
      name: data.name && data.name.trim() ? data.name : userProfile.name,
      selectedClass: data.selectedClass,
      preferredLanguage: data.preferredLanguage,
      subjects: data.subjects.length > 0 ? data.subjects : userProfile.subjects,
      isOnboarded: true,
      isAuthenticated: true,
    };
    setActiveClass(data.selectedClass);
    setActiveLanguage(data.preferredLanguage);
    saveProfile(updated);
  };

  // AUTH METHODS
  const loginWithGoogle = async (mockEmail = 'rohan.sharma@gmail.com', mockName = 'Rohan Sharma') => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const isNewUser = false; // demo login existing user or set preferences
    const updatedProfile: UserProfile = {
      ...userProfile,
      name: mockName,
      email: mockEmail,
      authMethod: 'google',
      isAuthenticated: true,
      isOnboarded: true,
    };
    await saveProfile(updatedProfile);
    return { isNewUser };
  };

  const sendPhoneOtp = async (phone: string, countryCode: string) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    setPendingPhone({ phone, countryCode });
    return true;
  };

  const verifyPhoneOtp = async (otp: string, phone: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // Check demo OTP (accept any 6-digit number or 123456)
    if (otp.length !== 6) {
      throw new Error('Please enter a 6-digit OTP code');
    }
    const isNewUser = false;
    const updatedProfile: UserProfile = {
      ...userProfile,
      phoneNumber: `${pendingPhone?.countryCode || '+91'} ${phone}`,
      authMethod: 'phone',
      isAuthenticated: true,
      isOnboarded: true,
    };
    await saveProfile(updatedProfile);
    return { isNewUser };
  };

  const completeProfileSetup = (data: { name: string; selectedClass: ClassLevel; preferredLanguage: Language; subjects: SubjectName[]; board?: string }) => {
    const updatedProfile: UserProfile = {
      ...userProfile,
      name: data.name,
      selectedClass: data.selectedClass,
      preferredLanguage: data.preferredLanguage,
      subjects: data.subjects,
      board: data.board || 'CBSE Board',
      isAuthenticated: true,
      isOnboarded: true,
    };
    setActiveClass(data.selectedClass);
    setActiveLanguage(data.preferredLanguage);
    saveProfile(updatedProfile);
  };

  const logout = async () => {
    const loggedOut: UserProfile = {
      ...userProfile,
      isAuthenticated: false,
    };
    await saveProfile(loggedOut);
  };

  const addChatMessage = (msg: ChatMessage) => {
    setChatMessages((prev) => {
      const next = [...prev, msg];
      AsyncStorage.setItem(STORAGE_KEYS.CHAT, JSON.stringify(next)).catch(() => {});
      return next;
    });
    
    if (msg.sender === 'student') {
      setUserProfile((prev) => {
        const updated = { ...prev, questionsAttempted: prev.questionsAttempted + 1 };
        AsyncStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(updated)).catch(() => {});
        return updated;
      });
    }
  };

  const clearChat = () => {
    setChatMessages(INITIAL_CHAT_MESSAGES);
    AsyncStorage.removeItem(STORAGE_KEYS.CHAT).catch(() => {});
  };

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      AsyncStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(next)).catch(() => {});
      return next;
    });
  };

  const addQuizResult = (result: QuizResult) => {
    setQuizHistory((prev) => {
      const next = [result, ...prev];
      AsyncStorage.setItem(STORAGE_KEYS.QUIZ, JSON.stringify(next)).catch(() => {});
      return next;
    });
    setUserProfile((prev) => {
      const newTotal = prev.questionsAttempted + result.total;
      const newAcc = Math.round((prev.accuracy + result.accuracy) / 2);
      const updated = { ...prev, questionsAttempted: newTotal, accuracy: newAcc };
      AsyncStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(updated)).catch(() => {});
      return updated;
    });
  };

  const incrementStreak = () => {
    setUserProfile((prev) => {
      const updated = { ...prev, streak: prev.streak + 1 };
      AsyncStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(updated)).catch(() => {});
      return updated;
    });
  };

  const resetApp = () => {
    setUserProfile({ ...DEFAULT_PROFILE, isOnboarded: false, isAuthenticated: false });
    setChatMessages(INITIAL_CHAT_MESSAGES);
    setBookmarks([]);
    setQuizHistory([]);
    AsyncStorage.clear().catch(() => {});
  };

  return (
    <AppContext.Provider
      value={{
        userProfile,
        updateProfile,
        completeOnboarding,
        chatMessages,
        addChatMessage,
        clearChat,
        activeSubject,
        setActiveSubject,
        activeClass,
        setActiveClass,
        activeLanguage,
        setActiveLanguage,
        bookmarks,
        toggleBookmark,
        quizHistory,
        addQuizResult,
        incrementStreak,
        resetApp,
        loginWithGoogle,
        sendPhoneOtp,
        verifyPhoneOtp,
        completeProfileSetup,
        logout,
        pendingPhone,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
