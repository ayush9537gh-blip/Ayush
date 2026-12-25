import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Coins,
  Download,
  FileText,
  Flame,
  Home,
  Moon,
  Search,
  Shield,
  Sun,
  Trophy,
  User as UserIcon,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import type {
  AppView,
  Chapter,
  ChapterProgress,
  Concept,
  ConceptProgress,
  PrivateUser,
  PublicProfile,
  Question,
  RewardConfig,
  Subject,
  SubjectId,
} from './types';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isQuotaError,
  OperationType,
  testConnection,
} from './lib/firebase';
import {
  ADMIN_EMAIL,
  BADGE_DEFINITIONS,
  DEFAULT_REWARD_CONFIG,
  computeNextStreak,
  computeUnlockedBadges,
  generateReferralCode,
  getIstDateKey,
  getIstMonthKey,
  getIstWeekKey,
  getLevelInfo,
  getLevelProgressPercent,
  sanitizeUsername,
} from './lib/gamification';
import { soundFx } from './lib/sound';
import {
  BUILTIN_CHAPTERS,
  BUILTIN_CONCEPTS,
  BUILTIN_QUESTIONS,
  BUILTIN_SUBJECTS,
  getSubjectCompletionStats,
  mergeById,
} from './data/curriculum';
import { TEXTBOOK_PDFS } from './data/syllabus';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SplashScreen } from './components/SplashScreen';
import { AvatarBadge, SafeImage } from './components/AvatarBadge';
import { ProfileSetupModal } from './components/ProfileSetupModal';
import { ConceptView } from './components/ConceptView';
import { RapidFireQuiz } from './components/RapidFireQuiz';
import { ChapterRewardView } from './components/ChapterRewardView';
import { LeaderboardView } from './components/LeaderboardView';
import { RevisionView } from './components/RevisionView';
import { ProfileView } from './components/ProfileView';
import { AdminCmsView } from './components/AdminCmsView';

const LOCAL_PREF_KEY = 'gs_prefs_v1';

function GurukulSurvivorApp() {
  // Splash screen
  const [showSplash, setShowSplash] = useState(true);

  // Auth & Firebase state
  const [authReady, setAuthReady] = useState(false);
  const [fbUser, setFbUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [privateUser, setPrivateUser] = useState<PrivateUser | null>(null);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Progress & Leaderboard preview
  const [conceptProgress, setConceptProgress] = useState<Record<string, ConceptProgress>>({});
  const [chapterProgress, setChapterProgress] = useState<Record<string, ChapterProgress>>({});
  const [dailyCompleted, setDailyCompleted] = useState(false);
  const [topLeaders, setTopLeaders] = useState<PublicProfile[]>([]);

  // Curriculum merged with Firestore CMS overrides
  const [cmsSubjects, setCmsSubjects] = useState<Subject[]>([]);
  const [cmsChapters, setCmsChapters] = useState<Chapter[]>([]);
  const [cmsConcepts, setCmsConcepts] = useState<Concept[]>([]);
  const [cmsQuestions, setCmsQuestions] = useState<Question[]>([]);
  const [rewardConfig, setRewardConfig] = useState<RewardConfig>(DEFAULT_REWARD_CONFIG);

  // Navigation state
  const [view, setView] = useState<AppView>('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>('physics');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('phy-1');
  const [selectedConceptId, setSelectedConceptId] = useState<string>('phy-1-c1');
  const [rewardSnapshot, setRewardSnapshot] = useState<{
    chapterId: string;
    xp: number;
    coins: number;
    alreadyClaimed: boolean;
  } | null>(null);

  // Search overlay
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // In-app official Balbharati textbook PDF viewer
  const [pdfSubjectId, setPdfSubjectId] = useState<SubjectId | null>(null);

  // Local preferences (synced to Firestore when signed in)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(LOCAL_PREF_KEY) || '{}');
      return saved.theme === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [soundMuted, setSoundMuted] = useState<boolean>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(LOCAL_PREF_KEY) || '{}');
      return Boolean(saved.soundMuted);
    } catch {
      return false;
    }
  });
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);
  const [localBookmarks, setLocalBookmarks] = useState<string[]>([]);

  const referredByParam = useMemo(() => {
    if (typeof window === 'undefined') return undefined;
    return new URLSearchParams(window.location.search).get('ref') || undefined;
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast((curr) => (curr === message ? null : curr)), 3200);
  }, []);

  // Apply Tailwind v4 .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(LOCAL_PREF_KEY, JSON.stringify({ theme, soundMuted }));
    } catch {
      // ignore storage errors
    }
  }, [theme, soundMuted]);

  // Test Firestore connection on boot
  useEffect(() => {
    testConnection();
  }, []);

  // Load CMS overrides + reward config (one-time reads, quota efficient)
  const loadCms = useCallback(async () => {
    try {
      const [subSnap, chSnap, conSnap, qSnap, cfgSnap] = await Promise.all([
        getDocs(query(collection(db, 'subjects'), where('published', '==', true), limit(20))),
        getDocs(query(collection(db, 'chapters'), where('published', '==', true), limit(120))),
        getDocs(query(collection(db, 'concepts'), where('published', '==', true), limit(150))),
        getDocs(query(collection(db, 'questions'), where('published', '==', true), limit(300))),
        getDoc(doc(db, 'config', 'rewards')),
      ]);
      setCmsSubjects(subSnap.docs.map((d) => ({ ...(d.data() as Subject), id: d.id as SubjectId })));
      setCmsChapters(chSnap.docs.map((d) => d.data() as Chapter));
      setCmsConcepts(
        conSnap.docs.map((d) => {
          const raw = d.data() as Partial<Concept> & { id: string };
          return {
            definitions: [],
            formulas: [],
            applications: [],
            examples: [],
            keyPoints: [],
            ...raw,
          } as Concept;
        })
      );
      setCmsQuestions(qSnap.docs.map((d) => d.data() as Question));
      if (cfgSnap.exists()) {
        const cfg = cfgSnap.data() as RewardConfig;
        setRewardConfig({ ...DEFAULT_REWARD_CONFIG, ...cfg });
      }
    } catch (err) {
      if (isQuotaError(err)) {
        showToast('Daily free database quota reached. Please try again tomorrow.');
      }
    }
  }, [showToast]);

  useEffect(() => {
    loadCms();
  }, [loadCms]);

  // Load lightweight top 3 leaderboard preview
  const loadTopLeaders = useCallback(async () => {
    try {
      const snap = await getDocs(
        query(collection(db, 'profiles'), where('isFlagged', '==', false), limit(30))
      );
      const list: PublicProfile[] = [];
      snap.forEach((d) => list.push(d.data() as PublicProfile));
      list.sort((a, b) => b.xp - a.xp);
      setTopLeaders(list.slice(0, 3));
    } catch {
      // keep silent preview fallback empty
    }
  }, []);

  useEffect(() => {
    loadTopLeaders();
  }, [loadTopLeaders]);

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFbUser(user);
      if (!user) {
        setProfile(null);
        setPrivateUser(null);
        setIsAdmin(false);
        setNeedsOnboarding(false);
        setConceptProgress({});
        setChapterProgress({});
        setDailyCompleted(false);
        setAuthReady(true);
        return;
      }

      const verifiedAdmin = Boolean(user.emailVerified && user.email === ADMIN_EMAIL);
      let roleAdmin = verifiedAdmin;
      try {
        if (!roleAdmin) {
          const adminDoc = await getDoc(doc(db, 'admins', user.uid));
          roleAdmin = adminDoc.exists();
        }
      } catch {
        // not admin
      }
      setIsAdmin(roleAdmin);

      try {
        const [profSnap, privSnap, recSnap, chProgSnap, dailySnap] = await Promise.all([
          getDoc(doc(db, 'profiles', user.uid)),
          getDoc(doc(db, 'users', user.uid)),
          getDocs(query(collection(db, 'progress', user.uid, 'records'), limit(200))),
          getDocs(query(collection(db, 'progress', user.uid, 'chapters'), limit(100))),
          getDoc(doc(db, 'dailyAttempts', `${user.uid}_${getIstDateKey()}`)),
        ]);

        if (profSnap.exists()) {
          setProfile(profSnap.data() as PublicProfile);
          setNeedsOnboarding(false);
        } else {
          setProfile(null);
          setNeedsOnboarding(true);
        }

        if (privSnap.exists()) {
          const priv = privSnap.data() as PrivateUser;
          setPrivateUser(priv);
          setTheme(priv.theme);
          setSoundMuted(priv.soundMuted);
          setNotificationsEnabled(priv.notificationsEnabled);
          setLocalBookmarks(priv.bookmarks || []);
        }

        const cMap: Record<string, ConceptProgress> = {};
        recSnap.forEach((d) => {
          const rec = d.data() as ConceptProgress;
          cMap[rec.conceptId] = rec;
        });
        setConceptProgress(cMap);

        const chMap: Record<string, ChapterProgress> = {};
        chProgSnap.forEach((d) => {
          const rec = d.data() as ChapterProgress;
          chMap[rec.chapterId] = rec;
        });
        setChapterProgress(chMap);
        setDailyCompleted(dailySnap.exists());
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, `profiles/${user.uid}`);
      } finally {
        setAuthReady(true);
      }
    });
    return () => unsub();
  }, []);

  // Merged curriculum arrays
  const subjects = useMemo(() => {
    const merged = mergeById(BUILTIN_SUBJECTS, cmsSubjects);
    return BUILTIN_SUBJECTS.map((base) => {
      const ov = merged.find((m) => m.id === base.id);
      return ov ? { ...base, ...ov } : base;
    });
  }, [cmsSubjects]);

  const chapters = useMemo(() => {
    const merged = mergeById(BUILTIN_CHAPTERS, cmsChapters);
    return merged.sort((a, b) => a.number - b.number);
  }, [cmsChapters]);

  const concepts = useMemo(() => {
    const merged = mergeById(BUILTIN_CONCEPTS, cmsConcepts);
    return merged.sort((a, b) => a.order - b.order);
  }, [cmsConcepts]);

  const questions = useMemo(() => mergeById(BUILTIN_QUESTIONS, cmsQuestions), [cmsQuestions]);

  // Derived active selections
  const activeSubject = subjects.find((s) => s.id === selectedSubjectId) || subjects[0];
  const subjectChapters = useMemo(
    () => chapters.filter((ch) => ch.subjectId === selectedSubjectId),
    [chapters, selectedSubjectId]
  );
  const activeChapter = chapters.find((ch) => ch.id === selectedChapterId) || subjectChapters[0];
  const chapterConcepts = useMemo(
    () => concepts.filter((c) => c.chapterId === activeChapter?.id),
    [concepts, activeChapter]
  );
  const activeConcept = concepts.find((c) => c.id === selectedConceptId) || chapterConcepts[0];
  const activeConceptQuestions = useMemo(
    () => questions.filter((q) => q.conceptId === activeConcept?.id).slice(0, 5),
    [questions, activeConcept]
  );

  // Daily Quiz: deterministic 5-question mix across subjects per IST date
  const dailyQuizQuestions = useMemo(() => {
    const dateKey = getIstDateKey();
    const seed = Array.from(dateKey).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const chosen: Question[] = [];
    const subjectOrder: SubjectId[] = ['physics', 'chemistry', 'maths1', 'maths2', 'biology'];
    subjectOrder.forEach((sid, idx) => {
      const pool = questions.filter((q) => q.subjectId === sid);
      if (pool.length > 0) {
        chosen.push(pool[(seed + idx * 7) % pool.length]);
      }
    });
    return chosen.slice(0, 5);
  }, [questions]);

  // Search results
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { chapters: [], concepts: [] };
    return {
      chapters: chapters.filter((ch) => ch.title.toLowerCase().includes(q)).slice(0, 5),
      concepts: concepts
        .filter((c) => c.title.toLowerCase().includes(q) || c.simpleExplanation.toLowerCase().includes(q))
        .slice(0, 6),
    };
  }, [searchQuery, chapters, concepts]);

  // Sign in / Sign out
  const handleSignIn = async () => {
    if (authBusy) return;
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
      showToast('Signed in with Google.');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in cancelled.';
      if (!msg.includes('popup-closed-by-user')) {
        showToast('Unable to sign in right now. Please allow popups and retry.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setView('home');
    showToast('Signed out.');
  };

  // Create initial profile + private user + claim unique username atomically
  const handleCreateProfile = async (input: {
    displayName: string;
    username: string;
    avatarId: string;
    referredBy?: string;
  }): Promise<string | null> => {
    if (!fbUser) return 'Please sign in first.';
    const cleanUser = sanitizeUsername(input.username);
    try {
      const claimRef = doc(db, 'usernames', cleanUser);
      const claimSnap = await getDoc(claimRef);
      if (claimSnap.exists() && claimSnap.data().uid !== fbUser.uid) {
        return `Username "@${cleanUser}" is already taken. Try another one.`;
      }

      const referralCode = generateReferralCode(cleanUser, fbUser.uid);
      const newProfile: PublicProfile = {
        uid: fbUser.uid,
        displayName: input.displayName,
        username: cleanUser,
        avatarId: input.avatarId,
        xp: 0,
        coins: 0,
        level: 1,
        streakDays: 0,
        lastStudyDate: '',
        weeklyXp: 0,
        weeklyKey: getIstWeekKey(),
        monthlyXp: 0,
        monthlyKey: getIstMonthKey(),
        subjectXp: { physics: 0, chemistry: 0, maths1: 0, maths2: 0, biology: 0 },
        completedConceptsCount: 0,
        completedChaptersCount: 0,
        badges: [],
        referralCode,
        ...(input.referredBy ? { referredBy: input.referredBy } : {}),
        isFlagged: false,
      };

      const newPrivate: PrivateUser = {
        uid: fbUser.uid,
        email: fbUser.email || 'unknown@example.com',
        theme,
        soundMuted,
        notificationsEnabled,
        bookmarks: localBookmarks,
      };

      const batch = writeBatch(db);
      batch.set(claimRef, { uid: fbUser.uid, createdAt: serverTimestamp() });
      batch.set(doc(db, 'profiles', fbUser.uid), {
        ...newProfile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      batch.set(doc(db, 'users', fbUser.uid), {
        ...newPrivate,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();

      setProfile(newProfile);
      setPrivateUser(newPrivate);
      setNeedsOnboarding(false);
      await loadTopLeaders();
      showToast(`Welcome, ${input.displayName}!`);
      return null;
    } catch (err) {
      if (isQuotaError(err)) return 'Free database quota exceeded today. Try again tomorrow.';
      handleFirestoreError(err, OperationType.WRITE, `profiles/${fbUser.uid}`);
    }
  };

  // Update profile display name / avatar / unique username
  const handleUpdateProfile = async (input: {
    displayName: string;
    username: string;
    avatarId: string;
  }): Promise<string | null> => {
    if (!fbUser || !profile) return 'Please sign in first.';
    const cleanUser = sanitizeUsername(input.username);
    try {
      const batch = writeBatch(db);
      if (cleanUser !== profile.username) {
        const newRef = doc(db, 'usernames', cleanUser);
        const snap = await getDoc(newRef);
        if (snap.exists() && snap.data().uid !== fbUser.uid) {
          return `Username "@${cleanUser}" is already taken.`;
        }
        batch.delete(doc(db, 'usernames', profile.username));
        batch.set(newRef, { uid: fbUser.uid, createdAt: serverTimestamp() });
      }
      batch.update(doc(db, 'profiles', fbUser.uid), {
        displayName: input.displayName,
        username: cleanUser,
        avatarId: input.avatarId,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      setProfile({ ...profile, displayName: input.displayName, username: cleanUser, avatarId: input.avatarId });
      await loadTopLeaders();
      return null;
    } catch (err) {
      if (isQuotaError(err)) return 'Free database quota exceeded today.';
      handleFirestoreError(err, OperationType.UPDATE, `profiles/${fbUser.uid}`);
    }
  };

  // Persist private preferences (bookmarks, theme, mute, notifications)
  const syncPrivateField = useCallback(
    async (patch: Partial<PrivateUser>) => {
      if (!fbUser || !privateUser) return;
      try {
        await updateDoc(doc(db, 'users', fbUser.uid), {
          ...patch,
          updatedAt: serverTimestamp(),
        });
        setPrivateUser((prev) => (prev ? { ...prev, ...patch } : prev));
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${fbUser.uid}`);
      }
    },
    [fbUser, privateUser]
  );

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    syncPrivateField({ theme: next });
  };

  const toggleMute = () => {
    const next = !soundMuted;
    setSoundMuted(next);
    syncPrivateField({ soundMuted: next });
  };

  const toggleNotifications = () => {
    const next = !notificationsEnabled;
    setNotificationsEnabled(next);
    syncPrivateField({ notificationsEnabled: next });
  };

  const toggleBookmark = (conceptId: string) => {
    const exists = localBookmarks.includes(conceptId);
    const next = exists
      ? localBookmarks.filter((id) => id !== conceptId)
      : [...localBookmarks, conceptId].slice(0, 100);
    setLocalBookmarks(next);
    syncPrivateField({ bookmarks: next });
    showToast(exists ? 'Removed from bookmarks.' : 'Saved to bookmarks.');
  };

  // Navigation helpers
  const openSubject = (sid: SubjectId) => {
    soundFx.tap(soundMuted);
    setSelectedSubjectId(sid);
    setView('subject');
    window.scrollTo({ top: 0 });
  };

  const openChapter = (ch: Chapter) => {
    soundFx.tap(soundMuted);
    setSelectedSubjectId(ch.subjectId);
    setSelectedChapterId(ch.id);
    setView('chapter');
    window.scrollTo({ top: 0 });
  };

  const openConcept = (c: Concept) => {
    soundFx.tap(soundMuted);
    setSelectedSubjectId(c.subjectId);
    setSelectedChapterId(c.chapterId);
    setSelectedConceptId(c.id);
    setView('concept');
    syncPrivateField({ lastSubjectId: c.subjectId, lastChapterId: c.chapterId, lastConceptId: c.id });
    window.scrollTo({ top: 0 });
  };

  const handleContinueLearning = () => {
    const targetId = privateUser?.lastConceptId;
    const found = concepts.find((c) => c.id === targetId);
    if (found) {
      openConcept(found);
      return;
    }
    const nextUnread = concepts.find((c) => !conceptProgress[c.id]?.completed) || concepts[0];
    if (nextUnread) openConcept(nextUnread);
  };

  // Award XP & coins safely with strict monotonic limits matching firestore.rules
  const applyRewardToProfile = async (args: {
    xpDelta: number;
    coinsDelta: number;
    subjectId?: SubjectId;
    conceptInc?: number;
    chapterInc?: number;
    perfectQuiz?: boolean;
  }) => {
    if (!fbUser || !profile) return;
    const safeXp = Math.min(250, Math.max(0, Math.round(args.xpDelta)));
    const safeCoins = Math.min(120, Math.max(0, Math.round(args.coinsDelta)));
    const weekKey = getIstWeekKey();
    const monthKey = getIstMonthKey();
    const today = getIstDateKey();

    const nextXp = profile.xp + safeXp;
    const nextCoins = profile.coins + safeCoins;
    const nextLevel = getLevelInfo(nextXp).level;
    const nextStreak = computeNextStreak(profile.lastStudyDate, profile.streakDays);
    const nextWeeklyXp = (profile.weeklyKey === weekKey ? profile.weeklyXp : 0) + safeXp;
    const nextMonthlyXp = (profile.monthlyKey === monthKey ? profile.monthlyXp : 0) + safeXp;
    const nextSubjectXp = { ...profile.subjectXp };
    if (args.subjectId) {
      nextSubjectXp[args.subjectId] = (nextSubjectXp[args.subjectId] || 0) + safeXp;
    }
    const nextCompletedConcepts = profile.completedConceptsCount + (args.conceptInc || 0);
    const nextCompletedChapters = profile.completedChaptersCount + (args.chapterInc || 0);
    const nextBadges = computeUnlockedBadges(profile.badges, {
      xp: nextXp,
      streakDays: nextStreak,
      completedConceptsCount: nextCompletedConcepts,
      completedChaptersCount: nextCompletedChapters,
      subjectXp: nextSubjectXp,
      perfectQuiz: args.perfectQuiz,
    });

    await updateDoc(doc(db, 'profiles', fbUser.uid), {
      xp: nextXp,
      coins: nextCoins,
      level: nextLevel,
      streakDays: nextStreak,
      lastStudyDate: today,
      weeklyXp: nextWeeklyXp,
      weeklyKey: weekKey,
      monthlyXp: nextMonthlyXp,
      monthlyKey: monthKey,
      subjectXp: nextSubjectXp,
      completedConceptsCount: nextCompletedConcepts,
      completedChaptersCount: nextCompletedChapters,
      badges: nextBadges,
      updatedAt: serverTimestamp(),
    });

    setProfile({
      ...profile,
      xp: nextXp,
      coins: nextCoins,
      level: nextLevel,
      streakDays: nextStreak,
      lastStudyDate: today,
      weeklyXp: nextWeeklyXp,
      weeklyKey: weekKey,
      monthlyXp: nextMonthlyXp,
      monthlyKey: monthKey,
      subjectXp: nextSubjectXp,
      completedConceptsCount: nextCompletedConcepts,
      completedChaptersCount: nextCompletedChapters,
      badges: nextBadges,
    });
    loadTopLeaders();
  };

  // Finish concept Rapid Fire quiz
  const handleFinishConceptQuiz = async (result: {
    score: number;
    total: number;
    wrongQuestionIds: string[];
    xpEarned: number;
    coinsEarned: number;
  }) => {
    if (!activeConcept) return;
    const prev = conceptProgress[activeConcept.id];
    const isFirstReward = !prev?.rewardClaimed;
    const nextRecord: ConceptProgress = {
      uid: fbUser?.uid || 'guest',
      conceptId: activeConcept.id,
      chapterId: activeConcept.chapterId,
      subjectId: activeConcept.subjectId,
      completed: true,
      rewardClaimed: true,
      bestScore: Math.max(prev?.bestScore ?? 0, result.score),
      attempts: (prev?.attempts ?? 0) + 1,
      wrongQuestionIds: result.wrongQuestionIds.slice(0, 20),
    };
    setConceptProgress((m) => ({ ...m, [activeConcept.id]: nextRecord }));

    if (!fbUser || !profile) {
      showToast('Sign in to save XP, coins, and join the live leaderboard.');
      return;
    }

    try {
      const ref = doc(db, 'progress', fbUser.uid, 'records', activeConcept.id);
      if (!prev) {
        await setDoc(ref, { ...nextRecord, updatedAt: serverTimestamp() });
      } else {
        await updateDoc(ref, {
          completed: true,
          rewardClaimed: true,
          bestScore: nextRecord.bestScore,
          attempts: nextRecord.attempts,
          wrongQuestionIds: nextRecord.wrongQuestionIds,
          updatedAt: serverTimestamp(),
        });
      }

      if (isFirstReward && (result.xpEarned > 0 || result.coinsEarned > 0)) {
        await applyRewardToProfile({
          xpDelta: result.xpEarned,
          coinsDelta: result.coinsEarned,
          subjectId: activeConcept.subjectId,
          conceptInc: prev?.completed ? 0 : 1,
          perfectQuiz: result.score === result.total && result.total >= 5,
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `progress/${fbUser.uid}/records/${activeConcept.id}`);
    }
  };

  // Proceed after concept quiz (next concept or Chapter Completion Reward!)
  const handleProceedAfterQuiz = async () => {
    if (!activeChapter || !activeConcept) return;
    const cList = concepts.filter((c) => c.chapterId === activeChapter.id);
    const curIdx = cList.findIndex((c) => c.id === activeConcept.id);
    if (curIdx >= 0 && curIdx + 1 < cList.length) {
      openConcept(cList[curIdx + 1]);
      return;
    }

    // Chapter cleared! Award chapter bonus strictly ONCE.
    const alreadyClaimed = Boolean(chapterProgress[activeChapter.id]?.rewardClaimed);
    const xpBonus = alreadyClaimed ? 0 : rewardConfig.chapterXp;
    const coinBonus = alreadyClaimed ? 0 : rewardConfig.chapterCoins;

    if (fbUser && profile && !alreadyClaimed) {
      try {
        await setDoc(doc(db, 'progress', fbUser.uid, 'chapters', activeChapter.id), {
          uid: fbUser.uid,
          chapterId: activeChapter.id,
          subjectId: activeChapter.subjectId,
          rewardClaimed: true,
          completedAt: serverTimestamp(),
        });
        setChapterProgress((prev) => ({
          ...prev,
          [activeChapter.id]: {
            uid: fbUser.uid,
            chapterId: activeChapter.id,
            subjectId: activeChapter.subjectId,
            rewardClaimed: true,
          },
        }));
        await applyRewardToProfile({
          xpDelta: xpBonus,
          coinsDelta: coinBonus,
          subjectId: activeChapter.subjectId,
          chapterInc: 1,
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `progress/${fbUser.uid}/chapters/${activeChapter.id}`);
      }
    }

    setRewardSnapshot({
      chapterId: activeChapter.id,
      xp: xpBonus,
      coins: coinBonus,
      alreadyClaimed,
    });
    setView('chapter-reward');
    window.scrollTo({ top: 0 });
  };

  // Finish Daily Quiz (once per IST date)
  const handleFinishDailyQuiz = async (result: {
    score: number;
    total: number;
    wrongQuestionIds: string[];
    xpEarned: number;
    coinsEarned: number;
  }) => {
    if (dailyCompleted) return;
    setDailyCompleted(true);
    if (!fbUser || !profile) {
      showToast('Sign in to claim Daily Challenge XP & Coins.');
      return;
    }
    const dateKey = getIstDateKey();
    try {
      await setDoc(doc(db, 'dailyAttempts', `${fbUser.uid}_${dateKey}`), {
        uid: fbUser.uid,
        dateKey,
        score: result.score,
        completedAt: serverTimestamp(),
      });
      await applyRewardToProfile({
        xpDelta: result.xpEarned,
        coinsDelta: result.coinsEarned,
        perfectQuiz: result.score === result.total && result.total >= 5,
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `dailyAttempts/${fbUser.uid}_${dateKey}`);
    }
  };

  // Level metrics
  const currentXp = profile?.xp ?? 0;
  const currentCoins = profile?.coins ?? 0;
  const currentStreak = profile?.streakDays ?? 0;
  const lvl = getLevelInfo(currentXp);
  const lvlPct = getLevelProgressPercent(currentXp);
  const totalClearedConcepts = Object.values(conceptProgress).filter((c) => c.completed).length;

  const navItems: { id: AppView; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'subjects', label: 'Subjects' },
    { id: 'leaderboard', label: 'Leaderboard' },
    { id: 'revision', label: 'Revision' },
    { id: 'profile', label: 'Profile' },
  ];
  if (isAdmin) {
    navItems.push({ id: 'admin', label: 'Admin' });
  }

  const nextChapter = useMemo(() => {
    if (!activeChapter) return undefined;
    const sameSubj = chapters.filter((c) => c.subjectId === activeChapter.subjectId);
    const i = sameSubj.findIndex((c) => c.id === activeChapter.id);
    return i >= 0 && i + 1 < sameSubj.length ? sameSubj[i + 1] : undefined;
  }, [activeChapter, chapters]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#060913] dark:text-slate-100 flex flex-col">
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      {/* Onboarding modal for first-time signed-in students */}
      {authReady && fbUser && needsOnboarding && (
        <ProfileSetupModal
          initialName={fbUser.displayName || ''}
          defaultUsername={(fbUser.email || 'student').split('@')[0]}
          referredBy={referredByParam}
          onComplete={handleCreateProfile}
        />
      )}

      {/* Search overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center p-4 pt-16"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-4 space-y-4 animate-gs-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#070B16] border border-slate-200 dark:border-slate-800">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chapters, laws, formulas, or concepts..."
                className="w-full bg-transparent text-sm focus:outline-none text-slate-900 dark:text-slate-100"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
              >
                Close
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto space-y-3">
              {searchQuery.trim() === '' ? (
                <p className="text-xs text-slate-500 px-1">Try searching “Projectile”, “Bohr”, “Unit Circle”, or “Mitosis”.</p>
              ) : (
                <>
                  {searchResults.concepts.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        openConcept(c);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
                    >
                      <p className="text-sm font-semibold">{c.title}</p>
                      <p className="text-xs text-slate-500 line-clamp-1">{c.simpleExplanation}</p>
                    </button>
                  ))}
                  {searchResults.chapters.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        openChapter(ch);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
                    >
                      <p className="text-sm font-medium">Chapter {ch.number}: {ch.title}</p>
                      <p className="text-xs text-slate-500">
                        {ch.status === 'verified' ? 'Verified' : 'Pending PDF import'}
                      </p>
                    </button>
                  ))}
                  {searchResults.concepts.length === 0 && searchResults.chapters.length === 0 && (
                    <p className="text-xs text-slate-500 px-1">No matching chapters or concepts found.</p>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Clean 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 h-14 border-b border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-[#060913]/90 gs-glass">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setView('home')}
            className="font-display text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            GURUKUL SURVIVOR
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
            {navItems.map((item) => {
              const active =
                view === item.id ||
                (item.id === 'subjects' &&
                  ['subject', 'chapter', 'concept', 'quiz', 'chapter-reward'].includes(view));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundFx.tap(soundMuted);
                    setView(item.id);
                    window.scrollTo({ top: 0 });
                  }}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-amber-600 dark:text-amber-400 font-semibold border-b-2 border-amber-500'
                      : 'hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            {fbUser && profile ? (
              <button
                type="button"
                onClick={() => setView('profile')}
                className="flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <AvatarBadge avatarId={profile.avatarId} size="sm" />
                <span className="hidden sm:inline text-xs font-mono font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                  {currentXp} XP
                </span>
              </button>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={handleSignIn}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
              >
                {authBusy ? 'Signing in...' : 'Sign In'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-12">
        {/* Compact Workspace Utility Row */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex-1 max-w-md flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] text-xs sm:text-sm text-slate-500 hover:border-slate-400 dark:hover:border-slate-600 transition-colors cursor-pointer min-h-[42px]"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span className="truncate">Search subjects, chapters, concepts...</span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={soundMuted ? 'Unmute sound effects' : 'Mute sound effects'}
              className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-amber-500/50 cursor-pointer"
            >
              {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light or dark theme"
              className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-amber-500/50 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* HOME DASHBOARD */}
        {view === 'home' && (
          <div className="space-y-8 animate-gs-fade">
            {/* Hero banner */}
            <section className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 min-h-[260px] sm:min-h-[300px] flex items-end">
              <SafeImage
                src="/src/assets/images/hero_gurukul_arena_1798037761930.jpg"
                alt="Gurukul Survivor study arena"
                className="absolute inset-0 w-full h-full object-cover"
                fallbackTitle="Gurukul Survivor"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/95 via-[#060913]/65 to-[#060913]/25" />
              <div className="relative z-10 w-full p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-2.5 max-w-2xl">
                  <p className="text-xs font-medium text-amber-400">
                    Standard XI · Maharashtra State Board · Made by Ayush
                  </p>
                  <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance leading-[1.08]">
                    {profile ? `Welcome back, ${profile.displayName}` : 'Learn. Survive. Conquer.'}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-200/90 max-w-xl">
                    64/64 Balbharati chapters verified with visual diagrams for every concept and question, step-by-step numerical setups, and all 5 official PDFs.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={handleContinueLearning}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer min-h-[48px]"
                  >
                    <span>Continue Learning</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setView('daily-quiz')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm transition-colors cursor-pointer min-h-[48px]"
                  >
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>{dailyCompleted ? 'Daily Quiz Done' : 'Daily Challenge'}</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Full-width 4-Column KPI Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-4 sm:p-5 space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-sky-500" /> Level {lvl.level}: {lvl.title}
                </p>
                <p className="font-mono text-2xl font-bold tabular-nums text-sky-600 dark:text-sky-400">
                  {currentXp} XP
                </p>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-sky-500 origin-left transition-transform"
                    style={{ transform: `scaleX(${lvlPct / 100})` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-4 sm:p-5 space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Coins className="w-4 h-4 text-amber-500" /> Coins Balance
                </p>
                <p className="font-mono text-2xl font-bold tabular-nums text-amber-600 dark:text-amber-400">
                  {currentCoins}
                </p>
                <p className="text-[11px] text-slate-500">Earned once per concept &amp; chapter</p>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-4 sm:p-5 space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-orange-500" /> Daily Streak
                </p>
                <p className="font-mono text-2xl font-bold tabular-nums text-orange-600 dark:text-orange-400">
                  {currentStreak} days
                </p>
                <p className="text-[11px] text-slate-500">Resets at 12:00 AM IST</p>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-4 sm:p-5 space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Concepts Cleared
                </p>
                <p className="font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                  {totalClearedConcepts} / {concepts.length}
                </p>
                <p className="text-[11px] text-slate-500">
                  {Object.keys(chapterProgress).length} chapters cleared
                </p>
              </div>
            </section>

            {/* Five Subjects Grid */}
            <section className="space-y-4">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold">Class XI Subject Library</h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Official Balbharati chapter order across all 5 English Medium subjects.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setView('subjects')}
                  className="text-xs font-semibold text-amber-500 hover:underline whitespace-nowrap cursor-pointer"
                >
                  View all
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {subjects.map((subj) => {
                  const stats = getSubjectCompletionStats(subj.id, chapters, concepts);
                  const subjChaptersDone = Object.values(chapterProgress).filter(
                    (cp) => cp.subjectId === subj.id
                  ).length;
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => openSubject(subj.id)}
                      className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden hover:border-amber-500/55 transition-colors cursor-pointer flex flex-col"
                    >
                      <div className="relative h-36 overflow-hidden">
                        <SafeImage
                          src={subj.imageUrl}
                          alt={subj.name}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          fallbackTitle={subj.name}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1322]/90 via-transparent to-transparent" />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-1">
                          <p className={`text-xs font-medium ${subj.accentTextClass}`}>
                            {stats.verifiedChapters} of {stats.totalChapters} chapters verified
                          </p>
                          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                            {subj.name}
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                            {subj.description}
                          </p>
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                            <span>Content ready: {stats.percentContent}%</span>
                            <span>Cleared: {subjChaptersDone}/{stats.totalChapters}</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full origin-left"
                              style={{
                                backgroundColor: subj.accentHex,
                                transform: `scaleX(${stats.percentContent / 100})`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Leaderboard Preview + Recent Achievements */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-500" />
                    Top Scholars (Live)
                  </h2>
                  <button
                    type="button"
                    onClick={() => setView('leaderboard')}
                    className="text-xs font-semibold text-amber-500 hover:underline cursor-pointer"
                  >
                    Full board
                  </button>
                </div>
                {topLeaders.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400 py-4">
                    Rankings update live as students complete concepts and Rapid Fire quizzes. Sign in to claim #1.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-200 dark:divide-slate-800">
                    {topLeaders.map((p, idx) => (
                      <div key={p.uid} className="flex items-center justify-between py-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-sm font-bold text-amber-500 w-6 tabular-nums">
                            #{idx + 1}
                          </span>
                          <AvatarBadge avatarId={p.avatarId} size="sm" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold truncate">{p.displayName}</p>
                            <p className="text-xs font-mono text-slate-500 truncate">@{p.username}</p>
                          </div>
                        </div>
                        <span className="font-mono text-sm font-bold text-sky-500 tabular-nums shrink-0">
                          {p.xp} XP
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold">Recent Achievements</h2>
                  <button
                    type="button"
                    onClick={() => setView('profile')}
                    className="text-xs font-semibold text-amber-500 hover:underline cursor-pointer"
                  >
                    All badges
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {BADGE_DEFINITIONS.slice(0, 4).map((b) => {
                    const earned = Boolean(profile?.badges?.includes(b.id));
                    return (
                      <div
                        key={b.id}
                        className={`p-3 rounded-xl border ${
                          earned ? 'border-amber-500/40 bg-amber-500/10' : 'border-slate-200 dark:border-slate-800 opacity-55'
                        }`}
                      >
                        <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{b.title}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{b.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* SUBJECTS DIRECTORY */}
        {view === 'subjects' && (
          <div className="space-y-6 animate-gs-fade">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold">All Five Subjects</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                All 64 official Maharashtra State Board chapters are verified with visual-first concepts, diagram-backed numerical MCQs, and full Balbharati textbook PDFs.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {subjects.map((subj) => {
                const stats = getSubjectCompletionStats(subj.id, chapters, concepts);
                return (
                  <div
                    key={subj.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden hover:border-amber-500/60 transition-colors flex flex-col sm:flex-row"
                  >
                    <button
                      type="button"
                      onClick={() => openSubject(subj.id)}
                      className="sm:w-44 h-36 sm:h-auto shrink-0 cursor-pointer overflow-hidden"
                    >
                      <SafeImage
                        src={subj.imageUrl}
                        alt={subj.name}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                        fallbackTitle={subj.name}
                      />
                    </button>
                    <div className="p-5 flex flex-col justify-between gap-4 flex-1">
                      <div>
                        <p className={`text-xs font-medium ${subj.accentTextClass}`}>
                          {stats.verifiedChapters}/{stats.totalChapters} chapters verified · Visual Guide + PDF
                        </p>
                        <h2 className="font-display text-xl font-bold mt-1">{subj.name}</h2>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{subj.description}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => openSubject(subj.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs whitespace-nowrap cursor-pointer min-h-[36px]"
                        >
                          <span>Open Chapters</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPdfSubjectId(subj.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-500/50 text-slate-700 dark:text-slate-200 font-medium text-xs whitespace-nowrap cursor-pointer min-h-[36px]"
                        >
                          <FileText className="w-3.5 h-3.5 text-amber-500" />
                          <span>Textbook PDF</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* CHAPTER LIST FOR SELECTED SUBJECT */}
        {view === 'subject' && activeSubject && (
          <div className="max-w-4xl mx-auto space-y-6 animate-gs-fade">
            <button
              type="button"
              onClick={() => setView('subjects')}
              className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Subjects</span>
            </button>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className={`text-xs font-medium ${activeSubject.accentTextClass}`}>
                  Class XI Maharashtra State Board · {subjectChapters.length} Textbook Chapters
                </p>
                <h1 className="font-display text-3xl font-bold">{activeSubject.name}</h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">{activeSubject.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setPdfSubjectId(activeSubject.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 font-semibold text-xs whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                <FileText className="w-4 h-4" />
                <span>Read Textbook PDF</span>
              </button>
            </div>

            <div className="space-y-3">
              {subjectChapters.map((ch) => {
                const chConcepts = concepts.filter((c) => c.chapterId === ch.id);
                const doneCount = chConcepts.filter((c) => conceptProgress[c.id]?.completed).length;
                const isVerified = ch.status === 'verified' || chConcepts.length > 0;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => openChapter(ch)}
                    className="w-full text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-4 sm:p-5 hover:border-amber-500/55 transition-colors cursor-pointer flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs text-slate-500 font-mono">
                        Chapter {ch.number} · {isVerified ? `${doneCount}/${chConcepts.length} concepts cleared` : 'Pending PDF import'}
                      </p>
                      <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                        {ch.title}
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{ch.summary}</p>
                    </div>
                    <span className={`text-xs font-semibold shrink-0 ${isVerified ? 'text-amber-500' : 'text-slate-400'}`}>
                      {isVerified ? 'Start' : 'Pending'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* CONCEPT LIST FOR SELECTED CHAPTER */}
        {view === 'chapter' && activeSubject && activeChapter && (
          <div className="max-w-4xl mx-auto space-y-6 animate-gs-fade">
            <button
              type="button"
              onClick={() => setView('subject')}
              className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{activeSubject.name}</span>
            </button>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs text-slate-500 font-mono">
                  {activeSubject.name} · Chapter {activeChapter.number}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold">{activeChapter.title}</h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">{activeChapter.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setPdfSubjectId(activeSubject.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 font-semibold text-xs whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                <FileText className="w-4 h-4" />
                <span>Read Textbook PDF</span>
              </button>
            </div>

            {chapterConcepts.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-6 sm:p-8 space-y-3">
                <h2 className="font-display text-lg font-bold">Content pending textbook extraction</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  The uploaded Balbharati PDF for this chapter was not provided in this workspace yet. To keep academic accuracy strict, we do not invent placeholder lessons.
                </p>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => setView('admin')}
                    className="mt-2 px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-semibold text-xs cursor-pointer"
                  >
                    Populate in Admin Content Studio
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {chapterConcepts.map((c, idx) => {
                  const rec = conceptProgress[c.id];
                  const qCount = questions.filter((q) => q.conceptId === c.id).length;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => openConcept(c)}
                      className="w-full text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-4 sm:p-5 hover:border-amber-500/60 transition-colors cursor-pointer flex items-center justify-between gap-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <p className="text-xs text-slate-500">
                          Concept {idx + 1} · {c.difficulty} · Visual Diagram · {Math.min(5, qCount)} Illustrated MCQs
                          {rec?.completed ? ` · Best ${rec.bestScore}/5` : ''}
                        </p>
                        <h3 className="font-display text-base sm:text-lg font-bold">{c.title}</h3>
                      </div>
                      {rec?.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      ) : (
                        <ArrowRight className="w-5 h-5 text-amber-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* CONCEPT EXPLANATION VIEW */}
        {view === 'concept' && activeSubject && activeChapter && activeConcept && (
          <ConceptView
            subject={activeSubject}
            chapter={activeChapter}
            concept={activeConcept}
            conceptIndex={Math.max(0, chapterConcepts.findIndex((c) => c.id === activeConcept.id))}
            totalConcepts={chapterConcepts.length}
            questionCount={activeConceptQuestions.length}
            bookmarked={localBookmarks.includes(activeConcept.id)}
            progress={conceptProgress[activeConcept.id]}
            onToggleBookmark={() => toggleBookmark(activeConcept.id)}
            onBackToChapter={() => setView('chapter')}
            onStartQuiz={() => setView('quiz')}
          />
        )}

        {/* CONCEPT RAPID FIRE QUIZ */}
        {view === 'quiz' && activeConcept && activeChapter && (
          <RapidFireQuiz
            title={`Rapid Fire: ${activeConcept.title}`}
            subtitle={`${activeSubject.name} · Chapter ${activeChapter.number}: ${activeChapter.title}`}
            questions={activeConceptQuestions}
            concepts={concepts}
            rewardConfig={rewardConfig}
            alreadyClaimed={Boolean(conceptProgress[activeConcept.id]?.rewardClaimed)}
            soundMuted={soundMuted}
            onExit={() => setView('concept')}
            onFinishQuiz={handleFinishConceptQuiz}
            onProceedNext={handleProceedAfterQuiz}
            nextLabel={
              chapterConcepts.findIndex((c) => c.id === activeConcept.id) + 1 < chapterConcepts.length
                ? 'Next Concept'
                : 'Claim Chapter Reward'
            }
          />
        )}

        {/* CHAPTER COMPLETION REWARD */}
        {view === 'chapter-reward' && activeSubject && activeChapter && rewardSnapshot && (
          <ChapterRewardView
            subject={activeSubject}
            chapter={activeChapter}
            xpAwarded={rewardSnapshot.xp}
            coinsAwarded={rewardSnapshot.coins}
            totalXp={currentXp}
            totalCoins={currentCoins}
            alreadyClaimed={rewardSnapshot.alreadyClaimed}
            soundMuted={soundMuted}
            nextChapter={nextChapter}
            onNextChapter={() => {
              if (nextChapter) openChapter(nextChapter);
            }}
            onBackToSubject={() => setView('subject')}
          />
        )}

        {/* DAILY QUIZ */}
        {view === 'daily-quiz' && (
          <RapidFireQuiz
            title="Daily Learning Challenge"
            subtitle={`Mixed Class XI Challenge · IST Date ${getIstDateKey()}`}
            questions={dailyQuizQuestions}
            concepts={concepts}
            rewardConfig={rewardConfig}
            alreadyClaimed={dailyCompleted}
            isDailyQuiz
            soundMuted={soundMuted}
            onExit={() => setView('home')}
            onFinishQuiz={handleFinishDailyQuiz}
          />
        )}

        {/* LEADERBOARD */}
        {view === 'leaderboard' && (
          <LeaderboardView currentUserId={fbUser?.uid} onSignInPrompt={handleSignIn} />
        )}

        {/* REVISION & BOOKMARKS */}
        {view === 'revision' && (
          <RevisionView
            subjects={subjects}
            chapters={chapters}
            concepts={concepts}
            questions={questions}
            bookmarks={localBookmarks}
            progressMap={conceptProgress}
            onOpenConcept={openConcept}
            onStartQuizForConcept={(c) => {
              setSelectedSubjectId(c.subjectId);
              setSelectedChapterId(c.chapterId);
              setSelectedConceptId(c.id);
              setView('quiz');
            }}
          />
        )}

        {/* PROFILE & SETTINGS */}
        {view === 'profile' && (
          <ProfileView
            signedIn={Boolean(fbUser)}
            profile={profile}
            privateUser={privateUser}
            theme={theme}
            soundMuted={soundMuted}
            notificationsEnabled={notificationsEnabled}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
            onToggleTheme={toggleTheme}
            onToggleMute={toggleMute}
            onToggleNotifications={toggleNotifications}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {/* ADMIN CMS */}
        {view === 'admin' && (
          <AdminCmsView
            isAdmin={isAdmin}
            subjects={subjects}
            chapters={chapters}
            concepts={concepts}
            rewardConfig={rewardConfig}
            onRefreshCms={loadCms}
          />
        )}
      </main>

      {/* Footer credit */}
      <footer className="hidden md:block border-t border-slate-200 dark:border-slate-800/80 py-5 text-center text-xs text-slate-500">
        GURUKUL SURVIVOR · Class 11 Maharashtra State Board (English Medium) · Made by Ayush
      </footer>

      {/* Mobile Bottom Tab Bar (Thumb-zone ergonomic, h-16) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 pb-safe border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#060913]/95 gs-glass">
        <div className="grid grid-cols-5 h-full items-center">
          {(
            [
              { id: 'home', label: 'Home', Icon: Home },
              { id: 'subjects', label: 'Subjects', Icon: BookOpen },
              { id: 'leaderboard', label: 'Ranks', Icon: Trophy },
              { id: 'revision', label: 'Revise', Icon: CheckCircle2 },
              { id: isAdmin ? 'admin' : 'profile', label: isAdmin ? 'Admin' : 'Profile', Icon: isAdmin ? Shield : UserIcon },
            ] as { id: AppView; label: string; Icon: React.ElementType }[]
          ).map(({ id, label, Icon }) => {
            const active =
              view === id ||
              (id === 'subjects' && ['subject', 'chapter', 'concept', 'quiz', 'chapter-reward'].includes(view));
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  soundFx.tap(soundMuted);
                  setView(id);
                  window.scrollTo({ top: 0 });
                }}
                className={`flex flex-col items-center justify-center h-full gap-0.5 cursor-pointer ${
                  active ? 'text-amber-500' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* In-app official Balbharati Textbook PDF viewer modal */}
      {pdfSubjectId && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setPdfSubjectId(null)}
        >
          <div
            className="w-full max-w-5xl h-[88vh] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] flex flex-col overflow-hidden animate-gs-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-medium text-amber-600 dark:text-amber-400">Official Balbharati PDF</p>
                <h2 className="font-display text-sm sm:text-base font-bold truncate">
                  {TEXTBOOK_PDFS[pdfSubjectId].title}
                </h2>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={TEXTBOOK_PDFS[pdfSubjectId].url}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPdfSubjectId(null)}
                  aria-label="Close textbook PDF viewer"
                  className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-amber-500/50 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src={TEXTBOOK_PDFS[pdfSubjectId].url}
              title={TEXTBOOK_PDFS[pdfSubjectId].title}
              className="flex-1 w-full bg-slate-100 dark:bg-slate-900"
            />
          </div>
        </div>
      )}

      {/* Lightweight toast notification */}
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold animate-gs-fade shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <GurukulSurvivorApp />
    </ErrorBoundary>
  );
}
