export const languages = [
  { code: "fr", label: "FR", name: "Français", dir: "ltr" },
  { code: "en", label: "EN", name: "English", dir: "ltr" },
  { code: "ar", label: "AR", name: "العربية", dir: "rtl" }
];

export const translations = {
  fr: {
    common: {
      dashboard: "Tableau de bord",
      planning: "Planning",
      messages: "Messages",
      management: "Gestion",
      logout: "Déconnexion",
      role: "Rôle",
      language: "Langue",
      clickToContinue: "Cliquer pour continuer"
    },
    brand: {
      tagline: "Plateforme de cours du soir et soutien scolaire"
    },
    nav: {
      summary:
        "Un espace connecté pour les cours du soir, la communication parents-professeurs et le suivi des élèves.",
      connected: "Connecté",
      sync: "Synchronisation",
      live: "Accès direct à la plateforme"
    },
    login: {
      badge: "Pensé pour les établissements modernes",
      chooseWorkspace: "Choisissez votre espace",
      workspaceSubtitle: "Accès par rôle, visible dès l’arrivée",
      demoReady: "Environnement de démonstration prêt",
      title:
        "Le campus digital pour le soutien scolaire, la planification, la présence et la confiance des parents.",
      intro:
        "E-COURS SMART PLATFORM centralise les cours du soir, le tutorat privé, le suivi de performance et la communication institutionnelle dans un seul espace professionnel.",
      secureAccess: "Accès sécurisé",
      enterPlatform: "Entrer dans la plateforme",
      loginHint:
        "Connectez-vous avec un profil de démonstration pour explorer l’expérience selon chaque rôle.",
      quickAccess: "Accès rapide actuel",
      quickAccessHint:
        "Sélectionnez une carte rôle à gauche pour préremplir automatiquement les identifiants.",
      email: "Email",
      password: "Mot de passe",
      openWorkspace: "Ouvrir l’espace intelligent",
      connecting: "Connexion...",
      accessPreset: "Accès prédéfini",
      roleWorkspaceReady: "Espace rôle prêt",
      highlights: {
        access: ["Accès par rôle", "Parents, élèves, professeurs et admins disposent chacun d’un espace ciblé."],
        families: ["Familles connectées", "Messagerie et alertes d’absence rendent la communication plus transparente."],
        insight: ["Suivi de performance", "Suivez l’évolution des notes et détectez les besoins de soutien plus tôt."]
      },
      roles: {
        Admin: { badge: "Pilotage", note: "Supervision de l’établissement, du staff et de l’activité." },
        Professor: { badge: "Pédagogie", note: "Séances, dépôts de cours, absences et notes." },
        Parent: { badge: "Famille", note: "Absences, paiements et échanges avec les professeurs." },
        Student: { badge: "Apprentissage", note: "Planning, ressources et progression scolaire." }
      }
    },
    planning: {
      title: "Planning",
      subtitle: "Coordination hebdomadaire",
      totalSessions: "Séances totales",
      hours: "Heures d’enseignement",
      subjects: "Matières",
      summary: "Résumé du planning",
      summaryBody:
        "Une vue hebdomadaire unique pour les classes, les professeurs, les matières et les salles."
    },
    chat: {
      title: "Communication",
      subtitle: "Conversations parents et professeurs",
      learners: "Élèves",
      learnersHint:
        "Chaque conversation est liée à un élève pour un meilleur suivi pédagogique.",
      thread: "Conversation",
      threadHint: "Messagerie privée liée à un profil élève.",
      noStudents: "Aucun élève lié trouvé.",
      noMessages: "Aucun message pour cet élève.",
      space: "Espace d’échange parent-professeur",
      writeMessage: "Écrire un message...",
      send: "Envoyer",
      you: "Vous",
      participant: "Participant"
    }
  },
  en: {
    common: {
      dashboard: "Dashboard",
      planning: "Planning",
      messages: "Messages",
      management: "Management",
      logout: "Logout",
      role: "Role",
      language: "Language",
      clickToContinue: "Click to continue"
    },
    brand: {
      tagline: "Evening courses and tutoring workspace"
    },
    nav: {
      summary:
        "A connected workspace for evening courses, parent communication, and student progress monitoring.",
      connected: "Connected",
      sync: "Live sync",
      live: "Live platform access"
    },
    login: {
      badge: "Built for modern evening education programs",
      chooseWorkspace: "Choose Your Workspace",
      workspaceSubtitle: "Role-specific access, visible from the start",
      demoReady: "Demo environment ready",
      title:
        "The digital campus for tutoring, planning, attendance, and parent trust.",
      intro:
        "E-COURS SMART PLATFORM centralizes evening classes, private tutoring, student performance, and institutional communication into one professional workspace.",
      secureAccess: "Secure access",
      enterPlatform: "Enter the platform",
      loginHint:
        "Log in with a seeded profile to explore the product experience from each role.",
      quickAccess: "Current quick access",
      quickAccessHint:
        "Select any role card on the left to prefill the credentials.",
      email: "Email",
      password: "Password",
      openWorkspace: "Open smart workspace",
      connecting: "Connecting...",
      accessPreset: "Access preset",
      roleWorkspaceReady: "Role workspace ready",
      highlights: {
        access: ["Role-based access", "Parents, students, professors, and admins each get a focused space."],
        families: ["Connected families", "Messaging and absence alerts keep communication transparent."],
        insight: ["Performance insight", "Track grades evolution and detect support needs early."]
      },
      roles: {
        Admin: { badge: "Control tower", note: "School operations, staffing, and activity oversight." },
        Professor: { badge: "Teaching flow", note: "Sessions, course uploads, attendance, and grading." },
        Parent: { badge: "Family view", note: "Attendance alerts, payments, and professor messaging." },
        Student: { badge: "Learning hub", note: "Planning, resources, and learning progress." }
      }
    },
    planning: {
      title: "Planning",
      subtitle: "Weekly academic coordination",
      totalSessions: "Total sessions",
      hours: "Teaching hours",
      subjects: "Subjects",
      summary: "Planning summary",
      summaryBody:
        "A single weekly view for classes, professors, subjects, and rooms."
    },
    chat: {
      title: "Communication",
      subtitle: "Parent and professor conversations",
      learners: "Learners",
      learnersHint:
        "Each conversation is attached to one student for better academic follow-up.",
      thread: "Conversation thread",
      threadHint: "Private messaging linked to one learner profile.",
      noStudents: "No linked students found.",
      noMessages: "No messages yet for this student.",
      space: "Parent to professor discussion space",
      writeMessage: "Write a message...",
      send: "Send",
      you: "You",
      participant: "Participant"
    }
  },
  ar: {
    common: {
      dashboard: "لوحة التحكم",
      planning: "الجدولة",
      messages: "الرسائل",
      management: "الإدارة",
      logout: "تسجيل الخروج",
      role: "الدور",
      language: "اللغة",
      clickToContinue: "اضغط للمتابعة"
    },
    brand: {
      tagline: "منصة دروس المساء والدعم المدرسي"
    },
    nav: {
      summary:
        "مساحة مترابطة لدروس المساء، تواصل أولياء الأمور، ومتابعة تقدم التلاميذ.",
      connected: "متصل",
      sync: "مزامنة",
      live: "ولوج مباشر للمنصة"
    },
    login: {
      badge: "مصمم للمؤسسات التعليمية الحديثة",
      chooseWorkspace: "اختر مساحة العمل",
      workspaceSubtitle: "وصول حسب الدور من أول شاشة",
      demoReady: "بيئة تجريبية جاهزة",
      title:
        "الحرم الرقمي للدعم المدرسي، الجدولة، الحضور، وثقة أولياء الأمور.",
      intro:
        "تجمع منصة E-COURS SMART PLATFORM دروس المساء، الدعم الخاص، متابعة الأداء، والتواصل المؤسسي في مساحة مهنية واحدة.",
      secureAccess: "ولوج آمن",
      enterPlatform: "الدخول إلى المنصة",
      loginHint:
        "سجل الدخول بحساب تجريبي لاكتشاف تجربة المنصة حسب كل دور.",
      quickAccess: "ولوج سريع",
      quickAccessHint:
        "اختر بطاقة الدور على اليسار لملء معلومات الدخول تلقائياً.",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      openWorkspace: "فتح مساحة العمل الذكية",
      connecting: "جاري الاتصال...",
      accessPreset: "ولوج جاهز",
      roleWorkspaceReady: "مساحة الدور جاهزة",
      highlights: {
        access: ["وصول حسب الدور", "لكل من الآباء، التلاميذ، الأساتذة، والإدارة مساحة مناسبة."],
        families: ["أسر متصلة", "الرسائل والتنبيهات تجعل التواصل أكثر وضوحاً."],
        insight: ["متابعة الأداء", "تتبع تطور النقط واكتشف الحاجة للدعم مبكراً."]
      },
      roles: {
        Admin: { badge: "التحكم", note: "إدارة المؤسسة، الطاقم، ومتابعة النشاط." },
        Professor: { badge: "التدريس", note: "الحصص، رفع الدروس، الحضور، والنقط." },
        Parent: { badge: "الأسرة", note: "تنبيهات الغياب، الأداءات، والتواصل مع الأساتذة." },
        Student: { badge: "التعلم", note: "الجدولة، الموارد، والتقدم الدراسي." }
      }
    },
    planning: {
      title: "الجدولة",
      subtitle: "تنسيق أسبوعي أكاديمي",
      totalSessions: "إجمالي الحصص",
      hours: "ساعات التدريس",
      subjects: "المواد",
      summary: "ملخص الجدولة",
      summaryBody:
        "رؤية أسبوعية موحدة للفصول والأساتذة والمواد والقاعات."
    },
    chat: {
      title: "التواصل",
      subtitle: "محادثات أولياء الأمور والأساتذة",
      learners: "التلاميذ",
      learnersHint: "كل محادثة مرتبطة بتلميذ واحد لتتبع تربوي أفضل.",
      thread: "المحادثة",
      threadHint: "مراسلة خاصة مرتبطة بملف تلميذ واحد.",
      noStudents: "لم يتم العثور على تلاميذ مرتبطين.",
      noMessages: "لا توجد رسائل لهذا التلميذ بعد.",
      space: "مساحة تواصل بين ولي الأمر والأستاذ",
      writeMessage: "اكتب رسالة...",
      send: "إرسال",
      you: "أنت",
      participant: "مشارك"
    }
  }
};

export function getTranslation(language, key) {
  return key.split(".").reduce((value, part) => value?.[part], translations[language]);
}
