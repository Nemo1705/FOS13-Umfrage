import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Sparkles,
  Award,
  ChevronDown,
  User,
  Heart,
  Trophy,
  BookOpen,
  ArrowRight,
  Printer,
  ChevronUp,
  SlidersHorizontal,
  GraduationCap,
  Settings,
  X,
  Plus,
  Trash2,
  RefreshCw,
  Upload
} from "lucide-react";

import {
  SURVEY_DATA,
  DUOS,
  TEACHER_SECRET_CRUSH,
  ITA_DATA,
  GTA_DATA,
  GROESSENRANKING,
  ALTERSRANKING,
  SurveyCategory
} from "./data";

import CategoryCard from "./components/CategoryCard";
import DuoCard from "./components/DuoCard";
import PersonSpotlight from "./components/PersonSpotlight";
import DepartmentStats from "./components/DepartmentStats";
import TeacherCrush from "./components/TeacherCrush";
import RankingsSection from "./components/RankingsSection";

// Path to custom generated hero background
const defaultHeroImage = "/src/assets/images/fos13_class_photo_1782394165698.jpg";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPerson, setSelectedPerson] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Dynamic persistent states
  const [surveyData, setSurveyData] = useState<SurveyCategory[]>(() => {
    const saved = localStorage.getItem("fos13_survey_data");
    return saved ? JSON.parse(saved) : SURVEY_DATA;
  });

  const [duos, setDuos] = useState(() => {
    const saved = localStorage.getItem("fos13_duos");
    return saved ? JSON.parse(saved) : DUOS;
  });

  const [teacherCrush, setTeacherCrush] = useState(() => {
    const saved = localStorage.getItem("fos13_teacher_crush");
    return saved ? JSON.parse(saved) : TEACHER_SECRET_CRUSH;
  });

  const [itaData, setItaData] = useState(() => {
    const saved = localStorage.getItem("fos13_ita_data");
    return saved ? JSON.parse(saved) : ITA_DATA;
  });

  const [gtaData, setGtaData] = useState(() => {
    const saved = localStorage.getItem("fos13_gta_data");
    return saved ? JSON.parse(saved) : GTA_DATA;
  });

  const [groessenranking, setGroessenranking] = useState(() => {
    const saved = localStorage.getItem("fos13_groessen_ranking");
    return saved ? JSON.parse(saved) : GROESSENRANKING;
  });

  const [altersranking, setAltersranking] = useState(() => {
    const saved = localStorage.getItem("fos13_alters_ranking");
    return saved ? JSON.parse(saved) : ALTERSRANKING;
  });

  const [heroImage, setHeroImage] = useState(() => {
    const saved = localStorage.getItem("fos13_hero_image");
    if (saved && (saved.includes("mockup") || saved.includes("class_photo_mockup"))) {
      localStorage.removeItem("fos13_hero_image");
      return defaultHeroImage;
    }
    return saved || defaultHeroImage;
  });

  // Award generator state
  const [awardName, setAwardName] = useState("");
  const [showAwardModal, setShowAwardModal] = useState(false);

  // Admin/Backend dashboard states
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [adminError, setAdminError] = useState("");

  // Admin editor active sub-tab
  const [adminSubTab, setAdminSubTab] = useState<"students" | "teachers" | "settings">("students");

  // Temporary edit states for Admin Panel
  const [editingStudentOriginalName, setEditingStudentOriginalName] = useState("");
  const [editingStudentNewName, setEditingStudentNewName] = useState("");
  const [editingStudentHeight, setEditingStudentHeight] = useState<number>(170);
  const [editingStudentBday, setEditingStudentBday] = useState("01.01.2005");

  // Monitor scroll for "back to top" button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Save changes helper
  const saveAllToLocalStorage = (
    newSurvey?: any,
    newDuos?: any,
    newCrush?: any,
    newIta?: any,
    newGta?: any,
    newGroessen?: any,
    newAlters?: any,
    newHero?: string
  ) => {
    if (newSurvey) {
      localStorage.setItem("fos13_survey_data", JSON.stringify(newSurvey));
      setSurveyData(newSurvey);
    }
    if (newDuos) {
      localStorage.setItem("fos13_duos", JSON.stringify(newDuos));
      setDuos(newDuos);
    }
    if (newCrush) {
      localStorage.setItem("fos13_teacher_crush", JSON.stringify(newCrush));
      setTeacherCrush(newCrush);
    }
    if (newIta) {
      localStorage.setItem("fos13_ita_data", JSON.stringify(newIta));
      setItaData(newIta);
    }
    if (newGta) {
      localStorage.setItem("fos13_gta_data", JSON.stringify(newGta));
      setGtaData(newGta);
    }
    if (newGroessen) {
      localStorage.setItem("fos13_groessen_ranking", JSON.stringify(newGroessen));
      setGroessenranking(newGroessen);
    }
    if (newAlters) {
      localStorage.setItem("fos13_alters_ranking", JSON.stringify(newAlters));
      setAltersranking(newAlters);
    }
    if (newHero !== undefined) {
      localStorage.setItem("fos13_hero_image", newHero);
      setHeroImage(newHero);
    }
  };

  // Reset to original data
  const handleResetToDefaults = () => {
    if (window.confirm("Möchtest du wirklich alle Änderungen löschen und die ursprünglichen Umfragedaten wiederherstellen?")) {
      localStorage.removeItem("fos13_survey_data");
      localStorage.removeItem("fos13_duos");
      localStorage.removeItem("fos13_teacher_crush");
      localStorage.removeItem("fos13_ita_data");
      localStorage.removeItem("fos13_gta_data");
      localStorage.removeItem("fos13_groessen_ranking");
      localStorage.removeItem("fos13_alters_ranking");
      localStorage.removeItem("fos13_hero_image");

      setSurveyData(SURVEY_DATA);
      setDuos(DUOS);
      setTeacherCrush(TEACHER_SECRET_CRUSH);
      setItaData(ITA_DATA);
      setGtaData(GTA_DATA);
      setGroessenranking(GROESSENRANKING);
      setAltersranking(ALTERSRANKING);
      setHeroImage(defaultHeroImage);

      alert("Alle Daten wurden auf die Werkseinstellungen zurückgesetzt!");
    }
  };

  // Global Student Renaming and Details updates
  const handleUpdateStudentDetails = () => {
    if (!editingStudentOriginalName) return;

    const oldName = editingStudentOriginalName;
    const newName = editingStudentNewName.trim() || oldName;

    // 1. Update surveyData
    const updatedSurvey = surveyData.map((category) => {
      const updatedData = category.data.map((item) => {
        if (item.name.toLowerCase() === oldName.toLowerCase()) {
          return { ...item, name: newName };
        }
        return item;
      });
      return { ...category, data: updatedData };
    });

    // 2. Update duos
    const updatedDuos = {
      boyDuos: (duos.boyDuos || []).map((d: any) => {
        let p1 = d.partner1;
        let p2 = d.partner2;
        if (p1.toLowerCase() === oldName.toLowerCase()) p1 = newName;
        if (p2.toLowerCase() === oldName.toLowerCase()) p2 = newName;
        return { ...d, partner1: p1, partner2: p2 };
      }),
      girlDuos: (duos.girlDuos || []).map((d: any) => {
        let p1 = d.partner1;
        let p2 = d.partner2;
        if (p1.toLowerCase() === oldName.toLowerCase()) p1 = newName;
        if (p2.toLowerCase() === oldName.toLowerCase()) p2 = newName;
        return { ...d, partner1: p1, partner2: p2 };
      })
    };

    // 3. Update Groessenranking
    let updatedGroessen = [...groessenranking];
    const gIndex = updatedGroessen.findIndex((p) => p.name.toLowerCase() === oldName.toLowerCase());
    if (gIndex !== -1) {
      updatedGroessen[gIndex] = {
        name: newName,
        height: Number(editingStudentHeight)
      };
    } else {
      updatedGroessen.push({ name: newName, height: Number(editingStudentHeight) });
    }

    // 4. Update Altersranking
    let updatedAlters = [...altersranking];
    const aIndex = updatedAlters.findIndex((p) => p.name.toLowerCase() === oldName.toLowerCase());
    if (aIndex !== -1) {
      updatedAlters[aIndex] = {
        name: newName,
        birthday: editingStudentBday.trim()
      };
    } else {
      updatedAlters.push({ name: newName, birthday: editingStudentBday.trim() });
    }

    // Save everything!
    saveAllToLocalStorage(updatedSurvey, updatedDuos, null, null, null, updatedGroessen, updatedAlters);
    
    // Reset inputs
    setEditingStudentOriginalName("");
    setEditingStudentNewName("");
    
    alert(`Daten für Schüler/in "${newName}" wurden erfolgreich im Backend aktualisiert!`);
  };

  // Teacher Crush update
  const handleUpdateTeacherVotes = (index: number, newVotes: number) => {
    const updatedCrush = [...teacherCrush];
    updatedCrush[index] = {
      ...updatedCrush[index],
      votes: Math.max(0, newVotes)
    };
    saveAllToLocalStorage(null, null, updatedCrush);
  };

  const handleUpdateTeacherName = (index: number, newName: string) => {
    const updatedCrush = [...teacherCrush];
    updatedCrush[index] = {
      ...updatedCrush[index],
      name: newName.trim()
    };
    saveAllToLocalStorage(null, null, updatedCrush);
  };

  // Filter Survey Categories by Name search (all categories are shown directly now)
  const filteredCategories = surveyData.filter((cat) => {
    return (
      searchTerm === "" ||
      cat.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.data.some((item) => item.name.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  // Extract all distinct students to recommend in search auto-suggestions
  const allStudents = Array.from(
    new Set([
      ...surveyData.flatMap((c) => c.data.map((d) => d.name)),
      ...(duos.boyDuos || []).flatMap((d: any) => [d.partner1, d.partner2]),
      ...(duos.girlDuos || []).flatMap((d: any) => [d.partner1, d.partner2]),
      ...groessenranking.map((p) => p.name),
      ...altersranking.map((p) => p.name)
    ])
  )
    .filter(Boolean)
    .sort();

  // Print function for Award Card
  const handlePrintAward = () => {
    window.print();
  };

  const openAwardGeneratorFor = (name: string) => {
    setAwardName(name);
    setShowAwardModal(true);
  };

  // Helper to collect all places for a student to render on Award
  const getStudentAwards = (name: string) => {
    const studentAwards: { categoryTitle: string; rank: number; votes: number; percentage: number }[] = [];
    surveyData.forEach((cat) => {
      const sorted = [...cat.data].sort((a, b) => b.votes - a.votes);
      const idx = sorted.findIndex((p) => p.name.toLowerCase() === name.toLowerCase());
      if (idx !== -1) {
        studentAwards.push({
          categoryTitle: cat.title,
          rank: idx + 1,
          votes: sorted[idx].votes,
          percentage: sorted[idx].percentage
        });
      }
    });
    return studentAwards.sort((a, b) => a.rank - b.rank);
  };

  // Scroll to section helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Handle Passcode verification
  const handleVerifyPasscode = (e: FormEvent) => {
    e.preventDefault();
    const cleanPass = passcode.trim().toLowerCase();
    if (cleanPass === "fos13" || cleanPass === "2026" || cleanPass === "admin") {
      setIsAdminUnlocked(true);
      setAdminError("");
    } else {
      setAdminError("Ungültiger Zugangscode! Tipp: Nutze 'FOS13' oder '2026'.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-[#F9459B]/20 selection:text-white relative">
      
      {/* Dynamic background accents */}
      <div className="absolute top-[10vh] left-[5vw] h-[35vw] w-[35vw] rounded-full bg-pink-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[50vh] right-[5vw] h-[40vw] w-[40vw] rounded-full bg-orange-500/10 blur-[130px] pointer-events-none" />

      {/* HEADER NAVBAR (No links at the top, just Logo + Admin control option) */}
      <nav className="w-full border-b border-pink-500/10 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 transition-all duration-300 shadow-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <div className="rounded-xl bg-gradient-to-tr from-[#F9459B] to-[#f57c00] p-2 shadow-sm">
                <GraduationCap className="h-5.5 w-5.5 text-white" />
              </div>
              <span className="text-xl font-black tracking-wider bg-gradient-to-r from-[#F9459B] to-[#f57c00] bg-clip-text text-transparent">
                FOS13 Schulklasse
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  const randomStudent = allStudents[Math.floor(Math.random() * allStudents.length)] || "Luca";
                  openAwardGeneratorFor(randomStudent);
                }}
                className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F9459B] to-[#f57c00] hover:scale-105 px-4 py-1.5 text-xs font-bold text-white shadow-md transition-all duration-300"
              >
                <Award className="h-3.5 w-3.5" /> Urkunde generieren
              </button>

              <button
                onClick={() => {
                  setShowAdminModal(true);
                  setPasscode("");
                  setAdminError("");
                }}
                className="rounded-full bg-slate-900 hover:bg-slate-800 p-2 text-slate-300 border border-slate-800 transition-colors"
                title="Admin-Bereich zur Datenkorrektur"
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="relative min-h-[92vh] w-full flex items-center justify-center overflow-hidden py-16">
        {/* Background Image with warm glassmorphism blur overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="FOS13 Klassenfoto"
            referrerPolicy="no-referrer"
            onError={() => {
              // Failback to default mockup path if not loaded
              if (heroImage !== defaultHeroImage) setHeroImage(defaultHeroImage);
            }}
            className="h-full w-full object-cover filter brightness-[0.7] saturate-[0.95]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-slate-950/60" />
        </div>

        {/* Content Box */}
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F9459B]/10 border border-[#F9459B]/30 px-4.5 py-1.5 text-xs font-mono font-extrabold text-[#F9459B] tracking-wider shadow-sm mb-6"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#f57c00] animate-pulse" /> JAHRGANGS-REKORDE 2026
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.1]"
          >
            FOS13 Umfrage 2026
            <span className="block text-2xl sm:text-3xl font-extrabold mt-3 text-[#f57c00]">
              Die Klassenauswertung
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 text-sm sm:text-base md:text-lg text-slate-200 max-w-2xl leading-relaxed font-medium bg-slate-950/60 backdrop-blur-md p-4 rounded-2xl border border-pink-500/10 shadow-xl"
          >
            23 Schüler haben abgestimmt. Hier seht ihr alle Ergebnisse unserer Klassenumfrage – inklusive Stimmen, Prozenten und interaktiven Statistiken.
          </motion.p>

          {/* Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8"
          >
            <button
              onClick={() => scrollToSection("umfragen")}
              className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F9459B] via-pink-500 to-[#f57c00] hover:scale-105 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-pink-500/10 transition-all duration-300 group"
            >
              Ergebnisse ansehen <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-70 animate-bounce">
          <span className="text-[9px] font-mono tracking-widest text-[#F9459B] uppercase font-bold">Entdecken</span>
          <ChevronDown className="h-4 w-4 text-[#F9459B]" />
        </div>
      </header>

      {/* DYNAMIC SEARCH & PROFILE SUGGESTIONS PANEL */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="rounded-3xl border border-pink-500/10 bg-slate-900/60 p-6 shadow-xl backdrop-blur-xl">
          <div className="flex flex-col md:flex-row items-center gap-6 justify-between">
            <div className="w-full md:w-2/5">
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <Search className="h-5 w-5 text-[#F9459B]" /> Schülersuche
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Klicke auf einen Namen, um alle seine Siege und persönlichen Profile einzusehen.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-3/5">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Schülername eingeben (z.B. Luca, Anastasia, Cem, Nele...)"
                className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-5 py-3.5 text-sm text-slate-100 placeholder-slate-500 focus:border-[#F9459B]/60 focus:bg-slate-900 focus:outline-none focus:ring-1 focus:ring-[#F9459B] transition-all duration-300 font-medium"
              />
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-450" />
            </div>
          </div>

          {/* Quick select buttons */}
          <div className="mt-4 flex flex-wrap gap-2 items-center">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">Schnellauswahl:</span>
            {allStudents.slice(0, 10).map((student) => (
              <button
                key={student}
                onClick={() => setSelectedPerson(student)}
                className="rounded-full bg-slate-900 hover:bg-[#F9459B]/15 border border-slate-800 hover:border-[#F9459B]/30 text-xs px-3.5 py-1 text-slate-300 hover:text-white transition-all duration-200 font-medium"
              >
                {student}
              </button>
            ))}
            <span className="text-[10px] text-slate-450 italic">und {allStudents.length - 10} weitere...</span>
          </div>
        </div>
      </section>

      {/* SECTION: MAIN SURVEY */}
      <section id="umfragen" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        {/* Section Header */}
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center justify-center md:justify-start gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F9459B] shadow-xs" />
            FOS13 Klassenumfrage
          </h2>
          <p className="text-slate-300 mt-2 text-xs sm:text-sm leading-relaxed max-w-2xl font-medium">
            Klicke auf eine Karte, um die Kreisdiagramme und die vollständige Platzierungsliste zu öffnen.
          </p>
        </div>

        {/* Categories Grid layout */}
        {filteredCategories.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/20 border border-dashed border-slate-850 rounded-3xl">
            <p className="text-slate-400 font-mono text-sm">Keine Umfragen entsprechen deinen Suchkriterien.</p>
            <button onClick={() => setSearchTerm("")} className="mt-4 rounded-full bg-[#F9459B] px-5 py-2 text-xs font-semibold text-white">Filter zurücksetzen</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((cat) => (
              <CategoryCard
                key={cat.id}
                category={cat}
                onOpenPersonSpotlight={setSelectedPerson}
              />
            ))}
          </div>
        )}
      </section>

      {/* SECTION: DUOS */}
      <section id="duos" className="bg-slate-900/20 border-y border-pink-500/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center justify-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#f57c00]" />
              Die besten Duos
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Boy Duos Column */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2 border-b border-slate-800 pb-3">
                <span className="text-[#f57c00]">⚡</span> Bestes Boy Duo
              </h3>
              <div className="flex flex-col gap-4">
                {(duos.boyDuos || []).map((duo: any, index: number) => (
                  <DuoCard
                    key={index}
                    duo={duo}
                    rank={index + 1}
                    type="boy"
                    onOpenPersonSpotlight={setSelectedPerson}
                  />
                ))}
              </div>
            </div>

            {/* Girl Duos Column */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2 border-b border-slate-800 pb-3">
                <span className="text-[#F9459B]">💖</span> Bestes Girl Duo
              </h3>
              <div className="flex flex-col gap-4">
                {(duos.girlDuos || []).map((duo: any, index: number) => (
                  <DuoCard
                    key={index}
                    duo={duo}
                    rank={index + 1}
                    type="girl"
                    onOpenPersonSpotlight={setSelectedPerson}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: SECRET CRUSH LEHRER */}
      <section id="lehrer" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mx-auto">
          <TeacherCrush teacherCrush={teacherCrush} />
        </div>
      </section>

      {/* SECTION: ITA & GTA SPECIALS */}
      <section id="department-stats" className="bg-slate-900/20 border-t border-pink-500/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center justify-center gap-3">
              Unsere Schulzeit
            </h2>
          </div>

          <DepartmentStats itaData={itaData} gtaData={gtaData} />
        </div>
      </section>

      {/* SECTION: SPECIALS & RANKINGS (HEIGHT & AGE) */}
      <section id="rankings" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center justify-center gap-3">
            Unsere Größten/Kleinesten und Ältesten/Jüngsten
          </h2>
        </div>

        <RankingsSection
          searchTerm={searchTerm}
          onOpenPersonSpotlight={setSelectedPerson}
          groessenranking={groessenranking}
          altersranking={altersranking}
        />
      </section>

      {/* FOOTER */}
      <footer className="border-t border-pink-500/10 bg-slate-950 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="h-5.5 w-5.5 text-[#F9459B]" />
            <span className="text-sm font-extrabold tracking-wider uppercase text-slate-300">FOS13 Abiturjahrgang 2026</span>
          </div>
          <p className="text-xs text-slate-400 max-w-md leading-relaxed font-medium">
            Gestaltet für die Abschlussklasse FOS13. Alle Umfragewerte basieren auf den offiziellen Stimmabgaben der 23 Absolventen.
          </p>
          
          <button
            onClick={() => {
              setShowAdminModal(true);
              setPasscode("");
              setAdminError("");
            }}
            className="mt-4 text-xs font-bold text-[#F9459B] hover:text-[#f57c00] flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-850 border border-slate-800 transition-colors"
          >
            🔒 Admin-Bereich (Zutrittscode erforderlich)
          </button>

          <p className="text-[10px] text-slate-450 font-mono mt-6">
            © 2026 FOS13 • Made with ❤️ for the class
          </p>
        </div>
      </footer>

      {/* FLOATING ACTION: SCROLL TO TOP */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-40 rounded-full bg-slate-900 border border-slate-800 p-3 text-[#F9459B] hover:text-[#f57c00] shadow-md transition-all duration-300 hover:scale-110"
          >
            <ChevronUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* MODAL: SINGLE STUDENT SPOTLIGHT RAPPORT */}
      <AnimatePresence>
        {selectedPerson && (
          <PersonSpotlight
            name={selectedPerson}
            surveyData={surveyData}
            duos={duos}
            groessenranking={groessenranking}
            altersranking={altersranking}
            onClose={() => setSelectedPerson(null)}
          />
        )}
      </AnimatePresence>

      {/* MODAL: AWARD CARD GENERATOR (Printable layout) */}
      <AnimatePresence>
        {showAwardModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAwardModal(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-md"
            />

            {/* Content box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl rounded-3xl border border-[#F9459B]/20 bg-slate-900 p-6 md:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto print:max-h-none print:shadow-none print:border-none print:bg-white print:text-black"
            >
              {/* Close (hide when printing) */}
              <button
                onClick={() => setShowAwardModal(false)}
                className="absolute top-4 right-4 rounded-full bg-slate-800 p-2 text-slate-300 hover:text-white border border-slate-700 transition-colors print:hidden"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Award layout for screen & print */}
              <div className="border-4 border-double border-[#F9459B]/40 p-6 md:p-10 rounded-2xl bg-slate-950/40 text-center flex flex-col items-center justify-center relative print:shadow-none print:border-none print:bg-white print:text-black">
                {/* Print watermark seal */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
                  <GraduationCap className="h-72 w-72 text-[#F9459B]" />
                </div>

                <Trophy className="h-14 w-14 text-[#f57c00] mb-6 animate-bounce" />
                <span className="text-[10px] font-mono tracking-widest text-[#F9459B] uppercase font-bold block mb-2">
                  OFFIZIELLES DIPLOM DER FOS13
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-white font-sans tracking-tight print:text-black">
                  URKUNDE
                </h2>
                <div className="h-1.5 w-24 bg-gradient-to-r from-[#F9459B] to-[#f57c00] my-4" />
                
                <p className="text-sm text-slate-300 max-w-md font-medium print:text-black">
                  Hiermit wird feierlich bescheinigt, dass für das FOS13 Abiturjahrgang-Abschlussmitglied
                </p>

                {/* Dropdown to switch student on Award inside modal */}
                <div className="my-6 relative z-30 print:hidden flex items-center justify-center gap-2">
                  <select
                    value={awardName}
                    onChange={(e) => setAwardName(e.target.value)}
                    className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-[#F9459B]"
                  >
                    {allStudents.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
                
                {/* Printed Student Name */}
                <h3 className="hidden print:block text-4xl font-extrabold text-[#F9459B] my-4">
                  {awardName}
                </h3>

                <h3 className="print:hidden text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#F9459B] via-[#f57c00] to-[#F9459B] my-2">
                  {awardName}
                </h3>

                <p className="text-xs text-slate-400 max-w-md leading-relaxed mb-6 font-medium print:text-slate-600">
                  für hervorragende Beiträge zur Klassengemeinschaft und folgende Platzierungen in den Jahrgangsumfragen geehrt wird:
                </p>

                {/* Placements on Urkunde */}
                <div className="w-full max-w-md flex flex-col gap-2.5 my-4">
                  {getStudentAwards(awardName).length === 0 ? (
                    <div className="text-xs text-slate-400 italic py-2 print:text-slate-500">
                      Stilles Mitglied - Allzeit geschätzte/r Begleiter/in der FOS13.
                    </div>
                  ) : (
                    getStudentAwards(awardName).slice(0, 3).map((aw, index) => (
                      <div key={index} className="flex justify-between items-center text-xs border-b border-slate-800 pb-2 print:border-slate-200">
                        <span className="font-bold text-slate-300 print:text-slate-700">{aw.categoryTitle}</span>
                        <span className="font-mono font-bold text-[#F9459B]">Platz {aw.rank} ({aw.percentage}%)</span>
                      </div>
                    ))
                  )}
                </div>

                <div className="mt-10 flex items-center justify-between w-full max-w-md text-[10px] text-slate-400 border-t border-slate-800 pt-6 print:border-slate-200">
                  <div className="flex flex-col items-start">
                    <span>Ausgestellt: 25. Juni 2026</span>
                  </div>
                  <div className="h-8 w-24 border-b border-slate-800 print:border-slate-300" />
                  <div className="flex flex-col items-end">
                    <span>Siegel der FOS13</span>
                    <span>★ VERIFIED ★</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 justify-end print:hidden">
                <button
                  onClick={() => setShowAwardModal(false)}
                  className="w-full sm:w-auto rounded-xl border border-slate-800 px-5 py-2.5 text-xs text-slate-400 hover:bg-slate-800 font-semibold"
                >
                  Abbrechen
                </button>
                <button
                  onClick={handlePrintAward}
                  className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F9459B] to-[#f57c00] text-white font-extrabold px-6 py-2.5 text-xs shadow-md"
                >
                  <Printer className="h-4 w-4" /> Drucken / PDF speichern
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* BACKEND / ADMIN MODAL (Correction system with password) */}
      <AnimatePresence>
        {showAdminModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAdminModal(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Dashboard Content */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-3xl rounded-3xl border border-pink-500/20 bg-slate-950/95 backdrop-blur-2xl p-6 md:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto text-slate-100"
            >
              {/* Close */}
              <button
                onClick={() => setShowAdminModal(false)}
                className="absolute top-4 right-4 rounded-full bg-slate-900 border border-slate-800 p-2 text-slate-400 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3 mb-6 border-b border-slate-900 pb-4">
                <div className="rounded-xl bg-[#F9459B]/10 p-2 border border-[#F9459B]/20">
                  <Settings className="h-6 w-6 text-[#F9459B]" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-white">
                    FOS13 Daten-Korrektur (Backend)
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Hier kannst du Tippfehler korrigieren, Körpergrößen anpassen oder Statistiken verfeinern.
                  </p>
                </div>
              </div>

              {!isAdminUnlocked ? (
                /* STEP 1: Passcode Verification Form */
                <form onSubmit={handleVerifyPasscode} className="py-8 text-center max-w-sm mx-auto">
                  <span className="text-3xl block mb-4">🔑</span>
                  <h3 className="font-bold text-white text-base">Zutritts-Freigabe</h3>
                  <p className="text-xs text-slate-400 mt-1 mb-6">
                    Bitte gib den Zugangscode ein, um Datenkorrekturen zu autorisieren.
                  </p>

                  <input
                    type="password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Code eingeben (z.B. FOS13)"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-center text-slate-100 focus:border-[#F9459B] focus:outline-none mb-3 font-semibold tracking-wider"
                    autoFocus
                  />

                  {adminError && (
                    <p className="text-xs text-red-500 font-semibold mb-4">{adminError}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-gradient-to-r from-[#F9459B] to-[#f57c00] text-white font-bold py-3 text-xs shadow-md transition-transform hover:scale-102"
                  >
                    Freigeben & Einloggen
                  </button>
                </form>
              ) : (
                /* STEP 2: Main Locked Editing Dashboard */
                <div>
                  {/* Tabs */}
                  <div className="flex border-b border-slate-900 mb-6 gap-2 flex-wrap">
                    <button
                      onClick={() => setAdminSubTab("students")}
                      className={`px-4 py-2 text-xs font-bold border-b-2 transition-colors ${
                        adminSubTab === "students"
                          ? "border-[#F9459B] text-[#F9459B]"
                          : "border-transparent text-slate-400 hover:text-white"
                      }`}
                    >
                      Schüler/innen renamen & korrigieren
                    </button>
                    <button
                      onClick={() => setAdminSubTab("teachers")}
                      className={`px-4 py-2 text-xs font-bold border-b-2 transition-colors ${
                        adminSubTab === "teachers"
                          ? "border-[#F9459B] text-[#F9459B]"
                          : "border-transparent text-slate-400 hover:text-white"
                      }`}
                    >
                      Lehrer Secret Crush bearbeiten
                    </button>
                    <button
                      onClick={() => setAdminSubTab("settings")}
                      className={`px-4 py-2 text-xs font-bold border-b-2 transition-colors ${
                        adminSubTab === "settings"
                          ? "border-[#F9459B] text-[#F9459B]"
                          : "border-transparent text-slate-400 hover:text-white"
                      }`}
                    >
                      System & Zurücksetzen
                    </button>
                  </div>

                  {/* Sub-Tab 1: Students editor */}
                  {adminSubTab === "students" && (
                    <div className="space-y-6">
                      <div className="bg-amber-950/20 border border-amber-500/20 rounded-2xl p-4 text-xs text-amber-400 leading-relaxed font-medium">
                        <strong>Globale Namensänderung:</strong> Wenn du hier den Namen einer Person korrigierst (z.B. Sarah zu Zehra oder Said zu Zaid), wird dieser Name **vollautomatisch in allen Umfragen, Duos, Größenlisten und Geburtstagslisten synchronisiert!**
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Selector of student to edit */}
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                            1. Person auswählen
                          </label>
                          <select
                            value={editingStudentOriginalName}
                            onChange={(e) => {
                              const name = e.target.value;
                              setEditingStudentOriginalName(name);
                              setEditingStudentNewName(name);

                              // Pre-populate details
                              const hInfo = groessenranking.find(
                                (p) => p.name.toLowerCase() === name.toLowerCase()
                              );
                              setEditingStudentHeight(hInfo ? hInfo.height : 170);

                              const aInfo = altersranking.find(
                                (p) => p.name.toLowerCase() === name.toLowerCase()
                              );
                              setEditingStudentBday(aInfo ? aInfo.birthday : "15.05.2005");
                            }}
                            className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-[#F9459B]"
                          >
                            <option value="">-- Person wählen --</option>
                            {allStudents.map((name) => (
                              <option key={name} value={name}>
                                {name}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Input for corrected name */}
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                            2. Korrekter Name
                          </label>
                          <input
                            type="text"
                            value={editingStudentNewName}
                            onChange={(e) => setEditingStudentNewName(e.target.value)}
                            disabled={!editingStudentOriginalName}
                            placeholder="Neuer Name (z.B. Zehra)"
                            className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-[#F9459B] disabled:opacity-30"
                          />
                        </div>

                        {/* Height */}
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                            Körpergröße in cm
                          </label>
                          <input
                            type="number"
                            value={editingStudentHeight}
                            onChange={(e) => setEditingStudentHeight(Number(e.target.value))}
                            disabled={!editingStudentOriginalName}
                            className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-[#F9459B] disabled:opacity-30 font-mono"
                          />
                        </div>

                        {/* Birthday */}
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                            Geburtsdatum (DD.MM.YYYY)
                          </label>
                          <input
                            type="text"
                            value={editingStudentBday}
                            onChange={(e) => setEditingStudentBday(e.target.value)}
                            disabled={!editingStudentOriginalName}
                            className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-[#F9459B] disabled:opacity-30 font-mono"
                          />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-900 flex justify-end">
                        <button
                          type="button"
                          onClick={handleUpdateStudentDetails}
                          disabled={!editingStudentOriginalName}
                          className="rounded-xl bg-gradient-to-r from-[#F9459B] to-[#f57c00] text-white px-6 py-2.5 text-xs font-bold disabled:opacity-30"
                        >
                          Details & Name speichern
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Sub-Tab 2: Teachers secret crush editor */}
                  {adminSubTab === "teachers" && (
                    <div className="space-y-4">
                      <p className="text-xs text-slate-400 mb-2">
                        Passe die Namen oder Stimmenzahlen der Lehrer in der Secret-Crush-Tabelle an:
                      </p>

                      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                        {teacherCrush.map((teacher, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-3 p-3 bg-slate-900 rounded-xl border border-slate-800 justify-between flex-wrap"
                          >
                            <input
                              type="text"
                              value={teacher.name}
                              onChange={(e) => handleUpdateTeacherName(index, e.target.value)}
                              className="font-bold text-slate-100 text-xs sm:text-sm bg-transparent border-b border-slate-800 focus:border-[#F9459B] focus:outline-none px-1"
                            />

                            <div className="flex items-center gap-2">
                              <span className="text-xs text-slate-400 font-mono font-bold">Stimmen:</span>
                              <input
                                type="number"
                                value={teacher.votes}
                                onChange={(e) => handleUpdateTeacherVotes(index, Number(e.target.value))}
                                className="w-16 text-center font-mono font-bold text-white text-xs bg-slate-950 rounded border border-slate-850 py-1 focus:border-[#F9459B] focus:outline-none"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Sub-Tab 3: Settings and reset */}
                  {adminSubTab === "settings" && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                          Klassenfoto anpassen
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={heroImage}
                            onChange={(e) => {
                              const val = e.target.value;
                              setHeroImage(val);
                              localStorage.setItem("fos13_hero_image", val);
                            }}
                            placeholder="Bild-URL oder Base64 eingeben..."
                            className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-mono text-slate-100 outline-none focus:border-[#F9459B]"
                          />
                          <button
                            onClick={() => {
                              setHeroImage(defaultHeroImage);
                              localStorage.removeItem("fos13_hero_image");
                            }}
                            className="rounded-xl border border-slate-800 px-3 py-2 text-xs text-slate-400 bg-slate-900 hover:bg-slate-800 transition-colors whitespace-nowrap"
                          >
                            Reset Path
                          </button>
                        </div>

                        {/* Local file uploader */}
                        <div className="mt-3 p-4 rounded-xl border border-dashed border-slate-800 hover:border-[#F9459B]/50 transition-colors bg-slate-900/50 flex flex-col items-center justify-center text-center cursor-pointer relative group">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                // Basic size validation (under 5MB to fit well in localStorage, though modern browsers handle bigger)
                                if (file.size > 5 * 1024 * 1024) {
                                  alert("Das Bild ist zu groß! Bitte wähle ein Bild unter 5 MB aus.");
                                  return;
                                }
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  if (typeof reader.result === "string") {
                                    setHeroImage(reader.result);
                                    localStorage.setItem("fos13_hero_image", reader.result);
                                  }
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                          />
                          <Upload className="h-6 w-6 text-slate-400 group-hover:text-[#F9459B] mb-1.5 transition-colors" />
                          <span className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors">Eigenes Klassenfoto hochladen</span>
                          <span className="text-[10px] text-slate-500 mt-1">
                            Klicke hier oder ziehe eine Bilddatei hinein. Das Foto wird direkt im Browser aktualisiert.
                          </span>
                        </div>
                      </div>

                      <div className="p-4 bg-red-950/20 border border-red-900/30 rounded-2xl">
                        <h4 className="text-sm font-bold text-red-400 flex items-center gap-2">
                          <Trash2 className="h-4 w-4" /> System zurücksetzen
                        </h4>
                        <p className="text-xs text-red-400/80 mt-1 leading-relaxed">
                          Dies löscht alle Korrekturen, die im lokalen Speicher gesichert wurden und stellt den Originalzustand des Abiturjahrgangs wieder her.
                        </p>
                        <button
                          type="button"
                          onClick={handleResetToDefaults}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 text-xs transition-transform hover:scale-102"
                        >
                          <RefreshCw className="h-3.5 w-3.5" /> Auf Originaldaten zurücksetzen
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="mt-8 pt-4 border-t border-slate-900 flex justify-end">
                    <button
                      onClick={() => setShowAdminModal(false)}
                      className="rounded-xl bg-gradient-to-r from-[#F9459B] to-[#f57c00] text-white font-bold px-5 py-2.5 text-xs shadow-md hover:scale-102 transition-transform"
                    >
                      Fertig & Schließen
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
