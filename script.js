(() => {
  "use strict";

  /* =========================================================
     CLINIC DIRECTORY, CLINICIANS, AND RESOURCE DATA
     ========================================================= */
  const PROVIDERS = [
    {
      id: "maya", initials: "MS", name: "Metrocare Services (Hillside Center)", role: "Community mental health clinic",
      bio: "3230 Remond Dr, Dallas, TX 75211 | (214) 330-0036",
      city: "Dallas, TX", state: "Texas", format: "Online", intro: 15, openings: 4, travel: null,
      selfPayRate: "$65–$120 / session (sliding scale)",
      tags: ["Anxiety", "Depression", "Couples", "Sliding scale"],
      insurance: ["Aetna", "Cigna", "Blue Cross Blue Shield"],
      clinicians: [
        { id: "maya-1", name: "Dr. Sofia Alvarez, PsyD", focus: "Anxiety & Trauma Recovery" },
        { id: "maya-2", name: "Marcus Bell, LCSW", focus: "Depression & Couples Counseling" }
      ]
    },
    {
      id: "jordan", initials: "UB", name: "Unity Behavioral Health", role: "Outpatient counseling clinic",
      bio: "660 W Campbell Rd, Ste 100, Richardson, TX 75080 | (469) 940-6900",
      city: "Richardson, TX", state: "Texas", format: "In-person", intro: 30, openings: 2, travel: 25,
      selfPayRate: "$90–$135 / session (sliding scale)",
      tags: ["Anxiety", "Sliding scale"],
      insurance: ["Aetna", "Kaiser Permanente"],
      clinicians: [
        { id: "jordan-1", name: "Dr. Jordan Brooks, PhD", focus: "Panic Disorder & CBT" },
        { id: "jordan-2", name: "Nadia Kim, LPC", focus: "Student & Academic Stress" }
      ]
    },
    {
      id: "elena", initials: "SM", name: "Serenity Mental Health Centers - Richardson", role: "Psychiatric & therapy clinic",
      bio: "2221 Lakeside Blvd, Suite 1225, Richardson, TX 75082 | (214) 790-7912",
      city: "Richardson, TX", state: "Texas", format: "Online", intro: 20, openings: 6, travel: null,
      selfPayRate: "$120–$160 / session",
      tags: ["Depression", "Couples"],
      insurance: ["Cigna", "UnitedHealthcare", "Kaiser Permanente"],
      clinicians: [
        { id: "elena-1", name: "Dr. Elena Vasquez, MD", focus: "Mood Disorders & Depression" },
        { id: "elena-2", name: "Devon Harper, LMFT", focus: "Couples & Relationship Therapy" }
      ]
    },
    {
      id: "priya", initials: "RO", name: "Richland Oaks Counseling Center", role: "Individual & couples counseling",
      bio: "1221 Abrams Rd, Suite 325, Richardson, TX 75081 | (469) 619-7622",
      city: "Richardson, TX", state: "Texas", format: "Online", intro: 15, openings: 5, travel: null,
      selfPayRate: "$110–$150 / session",
      tags: ["Couples", "Anxiety"],
      insurance: ["Kaiser Permanente", "Aetna", "Blue Cross Blue Shield"],
      clinicians: [
        { id: "priya-1", name: "Dr. Priya Nair, PsyD", focus: "Anxiety & Life Transitions" },
        { id: "priya-2", name: "Hannah Cole, LMFT", focus: "Premarital & Couples Therapy" }
      ]
    },
    {
      id: "marcus", initials: "RL", name: "Reflections Lifestyle Center", role: "Counseling & wellness center",
      bio: "100 N Central Expy, Suite 300, Richardson, TX 75080 | (469) 777-4688",
      city: "Richardson, TX", state: "Texas", format: "In-person", intro: 20, openings: 3, travel: 12,
      selfPayRate: "$85–$130 / session (sliding scale)",
      tags: ["Couples", "Depression", "Sliding scale"],
      insurance: ["Cigna", "Blue Cross Blue Shield", "UnitedHealthcare"],
      clinicians: [
        { id: "marcus-1", name: "Dr. Marcus Reed, PhD", focus: "Burnout, Depression & Mindfulness" },
        { id: "marcus-2", name: "Claire Bennett, LPC", focus: "Couples Communication" }
      ]
    },
    {
      id: "dana", initials: "SM", name: "SMU Center for Family Counseling", role: "University & community clinic",
      bio: "6116 N Central Expy, Suite 410, Dallas, TX 75206 | (214) 768-6789",
      city: "Dallas, TX", state: "Texas", format: "In-person", intro: 30, openings: 2, travel: 20,
      selfPayRate: "$95–$130 / session",
      tags: ["Couples", "Anxiety"],
      insurance: ["Kaiser Permanente", "Aetna"],
      clinicians: [
        { id: "dana-1", name: "Dr. Dana Foster, LMFT-S", focus: "Family & Couples Systems" },
        { id: "dana-2", name: "Ethan Morales, LPC", focus: "Social Anxiety & Young Adults" }
      ]
    },
    {
      id: "taylor", initials: "TC", name: "Taylor Counseling Group", role: "Multi-specialty counseling clinic",
      bio: "8150 N Central Expy, Suite 1625, Dallas, TX 75206 | (214) 530-0021",
      city: "Dallas, TX", state: "Texas", format: "Online", intro: 15, openings: 4, travel: null,
      selfPayRate: "$80–$125 / session (sliding scale)",
      tags: ["Anxiety", "Depression", "Couples", "Sliding scale"],
      insurance: ["Aetna", "Cigna", "Blue Cross Blue Shield"],
      clinicians: [
        { id: "taylor-1", name: "Rachel Taylor, LPC-S", focus: "Anxiety, Depression & CBT" },
        { id: "taylor-2", name: "Samir Patel, LCSW", focus: "Couples & Stress Management" }
      ]
    },
    {
      id: "lifestance", initials: "LH", name: "LifeStance Health Dallas", role: "Outpatient therapy & psychiatry",
      bio: "11300 N Central Expy, Suite 400, Dallas, TX 75243 | (214) 307-2377",
      city: "Dallas, TX", state: "Texas", format: "In-person", intro: 30, openings: 2, travel: 25,
      selfPayRate: "$95–$145 / session (sliding scale)",
      tags: ["Anxiety", "Sliding scale"],
      insurance: ["Aetna", "Kaiser Permanente"],
      clinicians: [
        { id: "lifestance-1", name: "Dr. Lauren Hayes, PsyD", focus: "GAD, OCD & Sleep Issues" },
        { id: "lifestance-2", name: "Omar Haddad, LPC", focus: "Grief & Anxiety Support" }
      ]
    },
    {
      id: "holiner", initials: "HP", name: "The Holiner Psychiatric Group", role: "Psychiatry & psychotherapy group",
      bio: "7777 Forest Ln, Building C, Suite 833, Dallas, TX 75230 | (972) 566-4591",
      city: "Dallas, TX", state: "Texas", format: "Online", intro: 20, openings: 6, travel: null,
      selfPayRate: "$130–$175 / session",
      tags: ["Depression", "Couples"],
      insurance: ["Cigna", "UnitedHealthcare", "Kaiser Permanente"],
      clinicians: [
        { id: "holiner-1", name: "Dr. Daniel Holiner, MD", focus: "Treatment-Resistant Depression" },
        { id: "holiner-2", name: "Grace Park, LMFT", focus: "Couples & Caregiver Support" }
      ]
    },
    {
      id: "cohen", initials: "SC", name: "The Steven A. Cohen Military Family Clinic at Metrocare", role: "Specialty family & veteran clinic",
      bio: "9696 Skillman St, Suite 170, Dallas, TX 75243 | (469) 680-3500",
      city: "Dallas, TX", state: "Texas", format: "Online", intro: 15, openings: 5, travel: null,
      selfPayRate: "No-cost / low-cost eligible services",
      tags: ["Couples", "Anxiety"],
      insurance: ["Kaiser Permanente", "Aetna", "Blue Cross Blue Shield"],
      clinicians: [
        { id: "cohen-1", name: "Dr. Maya Grant, LCSW", focus: "PTSD, Anxiety & Resilience" },
        { id: "cohen-2", name: "Lucas Vance, LMFT", focus: "Couples & Military Families" }
      ]
    },
    {
      id: "ellie", initials: "EM", name: "Ellie Mental Health - Dallas-Carrollton", role: "Counseling & wellness clinic",
      bio: "4222 Trinity Mills Rd, Suite 250, Dallas, TX 75287 | (469) 850-4800",
      city: "Dallas, TX", state: "Texas", format: "In-person", intro: 20, openings: 3, travel: 12,
      selfPayRate: "$90–$130 / session (sliding scale)",
      tags: ["Couples", "Depression", "Sliding scale"],
      insurance: ["Cigna", "Blue Cross Blue Shield", "UnitedHealthcare"],
      clinicians: [
        { id: "ellie-1", name: "Tessa Morgan, LPC", focus: "Depression & Self-Esteem" },
        { id: "ellie-2", name: "Andre Washington, LMFT", focus: "Couples & Identity Exploration" }
      ]
    },
    {
      id: "mhmr", initials: "MH", name: "MHMR of Tarrant County", role: "Community behavioral health clinic",
      bio: "3800 Hulen St, Fort Worth, TX 76107 | (817) 335-3022",
      city: "Fort Worth, TX", state: "Texas", format: "In-person", intro: 30, openings: 2, travel: 20,
      selfPayRate: "Income-based sliding fee",
      tags: ["Couples", "Anxiety"],
      insurance: ["Kaiser Permanente", "Aetna"],
      clinicians: [
        { id: "mhmr-1", name: "Dr. Carlos Mendez, PhD", focus: "Anxiety & Crisis Stabilization" },
        { id: "mhmr-2", name: "Brianna Lewis, LCSW", focus: "Couples & Community Care" }
      ]
    },
    {
      id: "serenity-fort-worth", initials: "SM", name: "Serenity Mental Health Centers - Fort Worth", role: "Outpatient counseling clinic",
      bio: "6500 West Freeway, Suite 700, Fort Worth, TX 76116 | (817) 502-3075",
      city: "Fort Worth, TX", state: "Texas", format: "Online", intro: 15, openings: 4, travel: null,
      selfPayRate: "$85–$130 / session (sliding scale)",
      tags: ["Anxiety", "Depression", "Couples", "Sliding scale"],
      insurance: ["Aetna", "Cigna", "Blue Cross Blue Shield"],
      clinicians: [
        { id: "sfw-1", name: "Dr. Nina Desai, MD", focus: "Anxiety, Depression & Sleep" },
        { id: "sfw-2", name: "Jordan Kelly, LPC", focus: "Couples & Emotion Regulation" }
      ]
    },
    {
      id: "connections", initials: "CW", name: "Connections Wellness Group (Arlington)", role: "Behavioral health clinic",
      bio: "4907 S Collins St, Suite 121, Arlington, TX 76018 | (817) 900-0453",
      city: "Arlington, TX", state: "Texas", format: "In-person", intro: 30, openings: 2, travel: 25,
      selfPayRate: "$90–$135 / session (sliding scale)",
      tags: ["Anxiety", "Sliding scale"],
      insurance: ["Aetna", "Kaiser Permanente"],
      clinicians: [
        { id: "conn-1", name: "Dr. Olivia Cruz, PsyD", focus: "Health Anxiety & ACT" },
        { id: "conn-2", name: "Noah Ramirez, LPC", focus: "Adolescent & College Anxiety" }
      ]
    }
  ];

  const SPECIALTY_FILTERS = ["Anxiety", "Depression", "Couples", "Sliding scale"];
  const FORMAT_FILTERS = ["Online", "In-person"];
  const FILTERS = [...SPECIALTY_FILTERS, ...FORMAT_FILTERS, "Saved"];
  const SLOTS = ["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "6:00 PM"];
  const SUPPORT_PHONE = "(800) 555-0199";

  const STOP_WORDS = new Set([
    "a", "an", "and", "are", "about", "at", "be", "can", "could", "do", "does", "find", "for",
    "get", "help", "how", "i", "in", "is", "it", "looking", "me", "my", "need", "of", "on", "or",
    "please", "see", "some", "someone", "that", "the", "this", "to", "want", "what", "when",
    "where", "which", "who", "with", "would", "you", "your", "therapy", "therapist", "therapists"
  ]);

  const SESSION_KINDS = [
    { id: "intro", label: "Intro Consultation (15–30 min)", desc: "Short 1-on-1 fit check to discuss goals, style, and coverage before starting regular sessions." },
    { id: "individual", label: "Individual Therapy (50 min)", desc: "Private 1-on-1 session for one client focusing on personal goals." },
    { id: "couples", label: "Couples Therapy (60 min)", desc: "Joint relationship session — plan for both partners to attend together." }
  ];

  const DEFAULT_PAST_VISITS = [
    {
      id: 101,
      providerId: "marcus",
      clinicianName: "Dr. Marcus Reed, PhD",
      date: "2026-10-28",
      time: "2:30 PM",
      type: "person",
      sessionKind: "Individual Therapy (50 min)",
      status: "Completed",
      notes: "Worked on academic stress management and breaking large project deadlines into smaller daily blocks."
    },
    {
      id: 102,
      providerId: "priya",
      clinicianName: "Dr. Priya Nair, PsyD",
      date: "2026-10-14",
      time: "10:30 AM",
      type: "video",
      sessionKind: "Intro Consultation (15–30 min)",
      status: "Completed",
      notes: "Discussed communication goals and evening wind-down routines. Great fit for remote sessions."
    }
  ];

  const DEFAULT_EMERGENCY_CONTACTS = [
    { name: "Maria Rivera", relation: "Parent", phone: "(281) 555-0192" }
  ];

  const DEFAULT_ACCOUNT = {
    name: "Alex Rivera",
    pronouns: "they/them",
    dob: "2003-05-14",
    email: "alex.rivera@utdallas.edu",
    phone: "(972) 555-0148",
    alias: "Willow",
    memberId: "",
    groupNumber: "",
    preferredFormat: "Either",
    emergencyContacts: DEFAULT_EMERGENCY_CONTACTS.map(c => ({ ...c })),
    remindersEmail: true,
    remindersSms: true,
    careGoals: "Build sustainable routines for exam weeks, improve sleep consistency, and practice grounding techniques."
  };

  const COMMUNITY = {
    alias: "Willow",
    threads: {
      "c:Cedar": {
        title: "Cedar", sub: "Connected · Shared interest: walking",
        msgs: [
          { who: "them", name: "Cedar", text: "Hi Willow! Did you get a chance to take that little walk you mentioned?" },
          { who: "me", name: "You", text: "I did! Just ten minutes around the block, but the fresh air was lovely." },
          { who: "them", name: "Cedar", text: "That sounds like a lovely little win. I'm taking my tea outside this afternoon." }
        ]
      },
      "c:Maple": {
        title: "Maple", sub: "Connected · Shared interest: reading",
        msgs: [{ who: "them", name: "Maple", text: "Good morning! Any good books lately?" }]
      },
      "c:River": {
        title: "River", sub: "Connected · Shared interest: cooking",
        msgs: [{ who: "them", name: "River", text: "I finally tried that soup recipe. Worth it." }]
      },
      "c:Sage": {
        title: "Sage", sub: "Connected · Shared interest: music",
        msgs: [{ who: "them", name: "Sage", text: "Hey Willow, glad we connected." }]
      },
      "g:Small wins": {
        title: "Small wins", sub: "Group · 4 members", desc: "Make room for the little things that went well.",
        members: ["Birch", "Cedar", "Maple"],
        msgs: [
          { who: "them", name: "Birch", text: "I made my bed today. Small, but it counts." },
          { who: "them", name: "Cedar", text: "That counts. I walked for ten minutes." }
        ]
      },
      "g:Everyday connections": {
        title: "Everyday connections", sub: "Group · 4 members", desc: "Talk about ordinary days and small routines.",
        members: ["Maple", "River", "Sage"],
        msgs: [{ who: "them", name: "Maple", text: "What's one thing that made today easier?" }]
      },
      "g:Mindful moments": {
        title: "Mindful moments", sub: "Group · 4 members", desc: "Share a pause, a breath, or a quiet minute.",
        members: ["Sage", "Birch", "Cedar"],
        msgs: [{ who: "them", name: "Sage", text: "Three slow breaths before my first call today." }]
      }
    },
    connections: ["Cedar", "Maple", "River", "Sage"],
    groups: ["Small wins", "Everyday connections", "Mindful moments"],
    suggestions: [
      { name: "Juniper", interest: "Shared interest: gardening" },
      { name: "Birch", interest: "Preparing for a first visit" },
      { name: "Willow Creek", interest: "Shared interest: journaling" }
    ]
  };

  const RESOURCES = [
    {
      id: "r1", title: "Preparing for Your First Therapy Visit", cat: "First Visit", readTime: "4 min read",
      summary: "What to expect during an intake session, questions you can ask your provider, and how to set comfortable goals.",
      steps: [
        "Jot down 2–3 main things you've been feeling or hoping to work on.",
        "Keep your insurance card or self-pay questions handy for the first 5 minutes.",
        "Remember that an intro call is a two-way fit check—you can ask about their style and structure.",
        "Give yourself 10 quiet minutes after the session to decompress."
      ]
    },
    {
      id: "r2", title: "5-Minute Grounding Exercises for Anxiety", cat: "Anxiety", readTime: "5 min practice",
      summary: "Quick 5-minute sensory and breathing techniques you can use before an exam, presentation, or stressful conversation.",
      steps: [
        "Box Breathing (2 min): Inhale for 4 seconds, hold for 4, exhale for 4, hold for 4.",
        "5-4-3-2-1 Method (2 min): Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, and 1 you appreciate.",
        "Progressive Muscle Release (1 min): Gently tense your shoulders for 5 seconds, then release completely."
      ]
    },
    {
      id: "r3", title: "Understanding Insurance, Copays & Sliding Scale", cat: "Insurance & Cost Guides", readTime: "5 min guide",
      summary: "A plain-language breakdown of in-network coverage, out-of-network superbills, and sliding-scale self-pay options.",
      steps: [
        "In-Network: Your provider bills your insurance directly; you only pay a fixed copay or coinsurance.",
        "Sliding Scale: Reduced session rates offered by providers based on your current income or student status.",
        "Superbills: Itemized receipts you can submit to your insurer for partial out-of-network reimbursement."
      ]
    },
    {
      id: "r4", title: "Low-Energy Routines for Heavy Days", cat: "Depression", readTime: "4 min read",
      summary: "Gentle, zero-pressure habits for days when motivation and energy feel out of reach.",
      steps: [
        "Pick one 'micro-step'—like drinking a glass of water or opening the blinds.",
        "Swap 'all-or-nothing' tasks for 2-minute versions (e.g., rinsing one plate instead of cleaning the kitchen).",
        "Share a tiny win in the Patient Connections 'Small wins' group if you want low-stakes encouragement."
      ]
    },
    {
      id: "r5", title: "Evening Wind-Down & Sleep Hygiene Checklist", cat: "Mindfulness", readTime: "3 min guide",
      summary: "Simple cues to help your mind transition out of work or study mode before bed.",
      steps: [
        "Write down tomorrow's top task on paper so your brain doesn't have to hold onto it overnight.",
        "Dim overhead lights 45 minutes before sleep.",
        "Try 3 slow breaths with a longer exhale (inhale for 4 seconds, exhale for 6 seconds)."
      ]
    },
    {
      id: "r6", title: "How to Know If a Therapist Is the Right Fit", cat: "First Visit", readTime: "4 min read",
      summary: "Signs of a strong therapeutic alliance and how to switch providers comfortably if needed.",
      steps: [
        "You feel heard and respected without judgment, even when talking about difficult topics.",
        "The therapist explains their approach clearly and checks in on how sessions feel for you.",
        "If it doesn't click after 1–2 visits, you can book with another provider anytime—therapists expect and support this."
      ]
    },
    {
      id: "r7", title: "Preparing for Couples Therapy", cat: "Couples", readTime: "4 min read",
      summary: "How to get ready together, what the first session looks like, and how to book several sessions in a row.",
      steps: [
        "Each of you writes down 1–2 things you'd like to change, then share them with each other before the first session.",
        "Therapy is a team effort. Plan for both partners to attend, and choose 'Couples Therapy' when booking.",
        "In sessions, take turns speaking, use 'I feel…' statements, and remember the therapist isn't there to pick a side.",
        "Use the weekly or biweekly booking cadence on the appointment screen to schedule several sessions at once.",
        "If you ever feel unsafe with a partner, call the National Domestic Violence Hotline at 1-800-799-7233, or text START to 88788."
      ]
    },
    {
      id: "r8", title: "What to Expect in Group Therapy", cat: "Group", readTime: "4 min read",
      summary: "How group sessions work, what privacy looks like, and how to plan a series of weekly sessions.",
      steps: [
        "A licensed therapist leads a small group, usually a handful to about a dozen people, around a shared goal or topic.",
        "Groups come in different styles, such as skills groups, support groups, and open discussion groups. Ask which style fits you.",
        "What's shared in the group stays in the group. Ask about ground rules, and know that you decide how much to share and when.",
        "Groups usually meet at the same time each week for several weeks. Use our recurring booking option to reserve a series.",
        "Group sessions often cost less than individual ones. Ask the provider about rates, or check sliding-scale options."
      ]
    }
  ];

  const RESOURCE_CATS = ["All", "First Visit", "Anxiety", "Depression", "Insurance & Cost Guides", "Mindfulness", "Couples", "Group"];

  const FAQS = [
    {
      id: "f1", cat: "Appointments",
      q: "How do I book, reschedule, or cancel an appointment?",
      a: "Select 'Book visit' on any clinic card to pick a clinician, session type, date, and time, then review your details before confirming. Once booked, you can reschedule or cancel (with fee policy protection) from 'Your appointments' or the Account tab."
    },
    {
      id: "f2", cat: "Insurance & Cost",
      q: "What if I don't have insurance or want to pay out of pocket?",
      a: "Select 'Self-pay (no insurance)' in the filter bar on Find care, or filter by 'Sliding scale' to see clinics offering reduced self-pay rates."
    },
    {
      id: "f3", cat: "Cancellation Policy",
      q: "Is there a fee if I cancel or reschedule a visit?",
      a: "Cancellations and reschedules made 24+ hours before your scheduled time are free. Cancelling within 24 hours incurs a $25 late cancellation fee shown before you confirm."
    },
    {
      id: "f4", cat: "Privacy & Groups",
      q: "Are Patient Connections peer groups really anonymous?",
      a: "Yes. When you join Patient Connections, you interact using your community alias (such as 'Willow'). Other members never see your real name, email, insurance details, or booked providers."
    },
    {
      id: "f5", cat: "Appointments",
      q: "What is the difference between an intro call, individual session, and couples therapy?",
      a: "An intro call is a short 15–30 minute fit check. Individual therapy is a 50-minute 1-on-1 session, while couples therapy is a 60-minute session designed for both partners to attend together."
    },
    {
      id: "f6", cat: "Search & Location",
      q: "Why do online providers appear when I search my city?",
      a: "Online (video) providers serve clients statewide across Texas. Uncheck 'Include statewide online clinics' in the filter bar if you only want local in-person offices."
    }
  ];

  const INSURERS = ["Aetna", "Blue Cross Blue Shield", "Cigna", "Kaiser Permanente", "UnitedHealthcare"];

  /* =========================================================
     STATE (persisted in localStorage)
     ========================================================= */
  const saved = (() => { try { return JSON.parse(localStorage.getItem("mc-state") || "{}"); } catch { return {}; } })();

  function normalizeAccount(raw) {
    const merged = { ...DEFAULT_ACCOUNT, ...(raw || {}) };
    if (!Array.isArray(merged.emergencyContacts) || !merged.emergencyContacts.length) {
      if (merged.emergencyName || merged.emergencyPhone) {
        merged.emergencyContacts = [{
          name: merged.emergencyName || DEFAULT_EMERGENCY_CONTACTS[0].name,
          relation: merged.emergencyRelation || "Family",
          phone: merged.emergencyPhone || ""
        }];
      } else {
        merged.emergencyContacts = DEFAULT_EMERGENCY_CONTACTS.map(c => ({ ...c }));
      }
    }
    return merged;
  }

  const state = {
    query: "",
    filters: new Set(),
    sort: "best",
    includeOnline: saved.includeOnline !== undefined ? saved.includeOnline : true,
    insurance: saved.insurance !== undefined ? saved.insurance : "",
    location: saved.location !== undefined ? saved.location : "Richardson, TX",
    saved: new Set(saved.saved || ["marcus"]),
    visits: Array.isArray(saved.visits) ? saved.visits : [],
    pastVisits: Array.isArray(saved.pastVisits)
      ? saved.pastVisits.map(v => ({ status: "Completed", ...v }))
      : DEFAULT_PAST_VISITS.map(v => ({ ...v })),
    selectedId: null,
    providerId: null,
    clinicianId: null,
    sessionKind: "individual",
    cadence: "single",
    bookStep: 2, // 2 = choose appointment, 3 = review & confirm
    rescheduleVisitId: null,
    weekStart: null,
    date: null,
    time: null,
    visitType: null,
    showBenefits: false,
    showBookPeerNote: false,
    optedIn: saved.optedIn !== undefined ? saved.optedIn : true,
    chat: [{ who: "bot", text: "Choose a clinician, session type, date, and time." }],
    comm: { tab: "groups", active: "c:Cedar", requested: new Set() },
    res: { query: "", cat: "All", savedOnly: false, saved: new Set(saved.savedRes || ["r1"]), open: new Set() },
    sup: {
      faqQuery: "",
      openFaq: new Set(), // collapsed by default
      tickets: Array.isArray(saved.tickets) ? saved.tickets : [],
      liveChat: [{ who: "bot", text: "Hi! I'm the MindConnect automated assistant. Ask me about booking, insurance, peer privacy, or technical issues." }]
    },
    account: normalizeAccount(saved.account),
    accountErrors: {},
    accountDirty: false,
    accountSaveStatus: "No unsaved changes",
    historyFilter: "All",
    editingNoteId: null,
    showLogVisitForm: false,
    scrollToHistory: false,
    introDismissed: Boolean(saved.introDismissed),
    signedIn: saved.signedIn !== undefined ? saved.signedIn : true,
    undoSnapshot: null
  };

  (() => {
    const v = String(state.insurance || "").toLowerCase();
    const hit = INSURERS.find(i => i.toLowerCase() === v);
    state.insurance = hit || (v === "self-pay" ? "Self-pay" : "");
  })();

  const DEFAULT_COMMUNITY_THREADS = JSON.parse(JSON.stringify(COMMUNITY.threads));
  const DEFAULT_COMMUNITY_CONNECTIONS = [...COMMUNITY.connections];

  if (saved.commThreads && typeof saved.commThreads === "object") {
    Object.keys(saved.commThreads).forEach(k => {
      if (COMMUNITY.threads[k]) {
        COMMUNITY.threads[k] = { ...COMMUNITY.threads[k], ...saved.commThreads[k] };
      } else {
        COMMUNITY.threads[k] = saved.commThreads[k];
      }
    });
  }
  if (Array.isArray(saved.commConnections) && saved.commConnections.length) {
    COMMUNITY.connections = [...new Set([...COMMUNITY.connections, ...saved.commConnections])];
  }

  COMMUNITY.alias = state.account.alias || "Willow";

  function persist() {
    try {
      localStorage.setItem("mc-state", JSON.stringify({
        insurance: state.insurance,
        location: state.location,
        includeOnline: state.includeOnline,
        saved: [...state.saved],
        visits: state.visits,
        pastVisits: state.pastVisits,
        optedIn: state.optedIn,
        savedRes: [...state.res.saved],
        tickets: state.sup.tickets,
        account: state.account,
        commThreads: COMMUNITY.threads,
        commConnections: COMMUNITY.connections,
        introDismissed: state.introDismissed,
        signedIn: state.signedIn
      }));
    } catch { /* storage unavailable */ }
  }

  /* =========================================================
     HELPERS & VALIDATORS
     ========================================================= */
  const $ = (sel, root = document) => root.querySelector(sel);
  const byId = id => PROVIDERS.find(p => p.id === id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

  function insuranceOptions(selected) {
    const opt = (value, label) =>
      `<option value="${esc(value)}"${value === selected ? " selected" : ""}>${esc(label)}</option>`;
    return opt("", "All / Select insurance…")
      + INSURERS.map(i => opt(i, i)).join("")
      + opt("Self-pay", "Self-pay (no insurance)");
  }

  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const fromIso = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const mondayOf = d => addDays(d, -((d.getDay() + 6) % 7));
  const longDay = d => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  const fullDate = d => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const TZ = (new Intl.DateTimeFormat("en-US", { timeZoneName: "short" }).formatToParts(new Date()).find(p => p.type === "timeZoneName") || {}).value || "";

  function parseSlotTime(dateStr, timeStr) {
    const d = fromIso(dateStr);
    const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(timeStr || "").trim());
    if (!m) return d;
    let h = Number(m[1]);
    const min = Number(m[2]);
    const ampm = m[3].toUpperCase();
    if (ampm === "PM" && h < 12) h += 12;
    if (ampm === "AM" && h === 12) h = 0;
    d.setHours(h, min, 0, 0);
    return d;
  }

  function isPastSlot(dateStr, timeStr) {
    if (!dateStr || !timeStr) return false;
    return parseSlotTime(dateStr, timeStr).getTime() <= Date.now();
  }

  function canMarkAttended(visit) {
    return parseSlotTime(visit.date, visit.time).getTime() <= Date.now();
  }

  function isLateCancellation(visit) {
    const diff = parseSlotTime(visit.date, visit.time).getTime() - Date.now();
    return diff > 0 && diff < 24 * 60 * 60 * 1000;
  }

  function hasBookingConflict(dateStr, timeStr, excludeId = null) {
    return state.visits.some(v =>
      String(v.id) !== String(excludeId) && v.date === dateStr && v.time === timeStr);
  }

  function extractKeywords(query) {
    const all = String(query || "").toLowerCase().match(/[a-z0-9]+/g) || [];
    const meaningful = all.filter(w => !STOP_WORDS.has(w));
    return meaningful.length ? meaningful : all;
  }

  function formatPhoneUS(val) {
    const digits = String(val || "").replace(/\D/g, "");
    if (digits.length === 10) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    }
    return String(val || "").trim();
  }

  function validatePhoneValue(val, required = false) {
    const trimmed = String(val || "").trim();
    if (!trimmed) return required ? "Enter a 10-digit phone number, e.g. (972) 555-0148." : "";
    if (/[^0-9()\-\s.+]/.test(trimmed)) return "Use digits only (10-digit US number, e.g. (972) 555-0148).";
    const digits = trimmed.replace(/\D/g, "");
    if (digits.length !== 10) return "Phone number must have exactly 10 digits, e.g. (972) 555-0148.";
    return "";
  }

  function validateDobValue(val) {
    const s = String(val || "").trim();
    if (!s) return "Date of birth is required.";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return "Enter a valid birth date (YYYY-MM-DD).";
    const d = fromIso(s);
    const now = today0();
    if (Number.isNaN(d.getTime()) || iso(d) !== s) return "That calendar date does not exist.";
    if (d > now) return "Birth date cannot be in the future.";
    if (d.getFullYear() < 1900) return "Enter a valid birth date on or after 1900.";
    const age = now.getFullYear() - d.getFullYear();
    if (age > 120) return "Please check your birth year (must be within 120 years).";
    return "";
  }

  function validateEmailValue(val) {
    const s = String(val || "").trim();
    if (!s) return "Email address is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return "Enter a valid email address (e.g. name@example.com).";
    return "";
  }

  const ICON = {
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/></svg>',
    person: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
  };

  let toastTimer;
  function toast(msg, undoAction = null) {
    const t = $("#toast");
    clearTimeout(toastTimer);
    if (undoAction) {
      state.undoSnapshot = undoAction;
      t.innerHTML = `<span>${esc(msg)}</span><button type="button" class="toast-undo" id="toast-undo-btn">Undo</button>`;
    } else {
      state.undoSnapshot = null;
      t.textContent = msg;
    }
    t.classList.add("show");
    toastTimer = setTimeout(() => {
      t.classList.remove("show");
      state.undoSnapshot = null;
    }, undoAction ? 5500 : 3200);
  }

  function renderAuthButton() {
    const btn = $("#auth-btn");
    if (!btn) return;
    const first = state.account.name.split(/\s+/)[0] || "Account";
    btn.textContent = state.signedIn ? `Signed in: ${first}` : "Guest mode · Sign in";
  }

  /* =========================================================
     ROUTING (#find, #book, #community, #resources, #support, #account)
     ========================================================= */
  const VIEWS = ["find", "book", "community", "resources", "support", "account"];
  const CHAT_FAB_VIEWS = ["find", "resources", "support", "account"];

  function go(view) {
    if (location.hash === "#" + view) route(); else location.hash = "#" + view;
  }

  function route() {
    const raw = location.hash.replace("#", "");
    const view = VIEWS.includes(raw) ? raw : "find";
    VIEWS.forEach(v => { $("#view-" + v).hidden = v !== view; });
    document.querySelectorAll("[data-nav]").forEach(a => {
      a.classList.toggle("active", a.dataset.nav === view);
    });
    $("#chat-fab").hidden = !CHAT_FAB_VIEWS.includes(view);
    renderAuthButton();

    if (view === "find") {
      $("#intro-banner").hidden = state.introDismissed;
      $("#ins-input").value = state.insurance;
      $("#loc-input").value = state.location;
      $("#include-online-toggle").checked = state.includeOnline;
      renderChips();
      renderList();
      renderVisits();
      renderSideConnections();
    }
    if (view === "book") renderBook();
    if (view === "community") renderCommunity();
    if (view === "resources") renderResources();
    if (view === "support") renderSupport();
    if (view === "account") {
      renderAccount();
      if (state.scrollToHistory) {
        state.scrollToHistory = false;
        setTimeout(() => {
          const hist = $("#visit-history");
          if (hist) {
            hist.scrollIntoView({ behavior: "smooth", block: "start" });
            hist.classList.remove("flash-section");
            void hist.offsetWidth;
            hist.classList.add("flash-section");
          }
        }, 80);
        return;
      }
    }
    window.scrollTo(0, 0);
  }

  /* =========================================================
     SCREEN 1: FIND CARE
     ========================================================= */
  function analyzeMatches() {
    const words = extractKeywords(state.query);
    const ins = state.insurance.toLowerCase();
    const selfPay = ins === "self-pay";
    const loc = state.location.trim().toLowerCase();
    const selectedFormats = FORMAT_FILTERS.filter(f => state.filters.has(f));
    const selectedSpecs = SPECIALTY_FILTERS.filter(f => state.filters.has(f));
    const savedFilter = state.filters.has("Saved");

    let inPersonInLocCount = 0;
    let onlineCount = 0;

    let list = PROVIDERS.filter(p => {
      if (savedFilter && !state.saved.has(p.id)) return false;
      if (selectedFormats.length && !selectedFormats.includes(p.format)) return false;
      for (const s of selectedSpecs) {
        if (!p.tags.includes(s)) return false;
      }
      if (words.length) {
        const clinicianText = (p.clinicians || []).map(c => `${c.name} ${c.focus}`).join(" ");
        const hay = [p.name, p.role, p.bio, p.city, p.state, p.format, ...p.tags, ...p.insurance, clinicianText].join(" ").toLowerCase();
        if (!words.every(w => hay.includes(w))) return false;
      }
      if (ins && !selfPay && !p.insurance.some(i => i.toLowerCase() === ins)) return false;

      if (loc) {
        const locMatches = `${p.city} ${p.state} ${p.bio}`.toLowerCase().includes(loc);
        if (p.format === "Online") {
          if (!state.includeOnline && !locMatches) return false;
          onlineCount++;
        } else {
          if (!locMatches) return false;
          inPersonInLocCount++;
        }
      } else if (p.format === "Online") {
        onlineCount++;
      }
      return true;
    });

    if (state.sort === "openings") list = [...list].sort((a, b) => b.openings - a.openings);
    if (state.sort === "closest") list = [...list].sort((a, b) => (a.travel ?? 999) - (b.travel ?? 999));

    return { list, loc, inPersonInLocCount, onlineCount, words };
  }

  function filtered() {
    return analyzeMatches().list;
  }

  function renderChips() {
    $("#chips").innerHTML = FILTERS.map(f => {
      const label = f === "Saved" ? `Saved only (${state.saved.size})` : f;
      return `<button type="button" class="chip" data-chip="${esc(f)}" aria-pressed="${state.filters.has(f)}">${esc(label)}</button>`;
    }).join("");
  }

  function providerCard(p, keywords) {
    const isSaved = state.saved.has(p.id);
    const completedHere = state.pastVisits.filter(v => v.providerId === p.id && v.status !== "Cancelled").length;
    const travel = p.format === "Online" ? "Statewide video visits"
      : state.location ? `About ${p.travel} min from your area` : "Local in-person clinic";
    const activeIns = state.insurance;
    const isSelfPay = activeIns.toLowerCase() === "self-pay";
    const clinicianNames = (p.clinicians || []).map(c => c.name).join(" · ");

    const insDisplay = isSelfPay
      ? `<p class="ins-line ins-match">${esc(p.selfPayRate)}</p>`
      : activeIns
        ? `<p class="ins-line ins-match">Accepts <strong>${esc(activeIns)}</strong> · Also accepts: ${esc(p.insurance.join(", "))}</p>`
        : `<p class="ins-line"><strong>Accepted insurance:</strong> ${esc(p.insurance.join(", "))} · ${esc(p.selfPayRate)}</p>`;

    return `
      <article class="card provider ${state.selectedId === p.id ? "is-selected" : ""}" data-id="${p.id}">
        <div class="avatar" aria-hidden="true">${p.initials}</div>
        <div>
          <div class="p-head">
            <div>
              <h3>${esc(p.name)}</h3>
              <p class="role">${esc(p.role)}</p>
            </div>
            <div class="badges">
              ${completedHere ? `<span class="badge visited-badge">${plural(completedHere, "completed visit")} here</span>` : ""}
              <span class="badge fmt">${p.format}</span>
              <span class="badge">${plural(p.openings, "sample opening")}</span>
            </div>
          </div>

          <p class="clinicians-line"><strong>Clinicians:</strong> ${esc(clinicianNames)}</p>
          <p class="bio">${esc(p.bio)}</p>

          <div class="card-tags" aria-label="Specialties">
            ${p.tags.map(tag => {
              const hit = state.filters.has(tag) || keywords.some(k => tag.toLowerCase().includes(k));
              return `<span class="spec-tag ${hit ? "matched" : ""}">${hit ? "✓ Matches: " : ""}${esc(tag)}</span>`;
            }).join("")}
          </div>

          ${insDisplay}

          <p class="meta">
            <span>${ICON.pin}${esc(p.city)}</span>
            <span>${ICON.clock}${p.intro} min intro option</span>
            <span>${ICON.shield}Licensed Texas clinic</span>
            <span class="travel">${travel}</span>
          </p>

          <div class="p-foot">
            <span class="sub">Choose a clinician &amp; time on the next step</span>
            <div class="p-actions">
              <button type="button" class="btn sm" data-act="save" aria-pressed="${isSaved}">${isSaved ? "Saved ✓" : "Save"}</button>
              <button type="button" class="btn sm" data-act="details">View details</button>
              <button type="button" class="btn primary sm" data-act="book">Book visit</button>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderActiveFilterBar() {
    const bar = $("#active-filter-bar");
    const items = [];
    if (state.insurance) {
      items.push(`<button type="button" class="active-chip" data-clear-one="insurance">Coverage: ${esc(state.insurance)} &times;</button>`);
    }
    if (state.location) {
      items.push(`<button type="button" class="active-chip" data-clear-one="location">Area: ${esc(state.location)} &times;</button>`);
    }
    if (state.query.trim()) {
      items.push(`<button type="button" class="active-chip" data-clear-one="query">Search: &ldquo;${esc(state.query.trim())}&rdquo; &times;</button>`);
    }
    for (const f of state.filters) {
      items.push(`<button type="button" class="active-chip" data-clear-one="filter:${esc(f)}">${esc(f)} &times;</button>`);
    }
    if (!items.length) {
      bar.hidden = true;
      bar.innerHTML = "";
      return;
    }
    bar.hidden = false;
    bar.innerHTML = `<span class="sub">Active filters:</span>${items.join("")}`;
  }

  function renderList() {
    const { list, loc, inPersonInLocCount, onlineCount, words } = analyzeMatches();
    if (!list.some(p => p.id === state.selectedId)) state.selectedId = list[0] ? list[0].id : null;

    $("#count").textContent = `${plural(list.length, "matching clinic")} · Specialties & insurance shown on each card`;

    const notice = $("#location-notice");
    if (loc && inPersonInLocCount === 0 && onlineCount > 0 && state.includeOnline) {
      notice.hidden = false;
      notice.innerHTML = `
        <span>No in-person clinics found in <strong>${esc(state.location)}</strong>. Showing <strong>${plural(onlineCount, "Texas online clinic")}</strong> available statewide.</span>
        <button type="button" class="btn sm" data-act="clear-location">Clear location</button>`;
    } else {
      notice.hidden = true;
      notice.innerHTML = "";
    }

    $("#provider-list").innerHTML = list.length
      ? list.map(p => providerCard(p, words)).join("")
      : `<div class="card empty">
           <h2>No matching clinics or therapists</h2>
           <p class="sub">${loc ? `We couldn't find providers in "${esc(state.location)}" with your current filters.` : "Try removing a filter, changing your insurance, or selecting Self-pay."}</p>
           <button type="button" class="btn primary" data-act="clear">Reset all filters</button>
         </div>`;

    const savedBtn = $("#saved-btn");
    $("#saved-count").hidden = state.saved.size === 0;
    $("#saved-count").textContent = state.saved.size;
    savedBtn.setAttribute("aria-pressed", state.filters.has("Saved"));

    const badge = $("#current-ins-badge");
    const submitBtn = $("#ins-submit-btn");
    if (state.insurance) {
      badge.textContent = `Current: ${state.insurance}`;
      badge.className = "badge fmt";
      submitBtn.textContent = "Update insurance";
    } else {
      badge.textContent = "No insurance set";
      badge.className = "badge";
      submitBtn.textContent = "Add insurance";
    }

    const s = $("#ins-status");
    if (!state.insurance) s.textContent = `Showing ${plural(list.length, "clinic")} (all insurers).`;
    else if (state.insurance === "Self-pay") s.textContent = `Self-pay active · ${plural(list.length, "clinic")} shown.`;
    else s.textContent = `${plural(list.length, "clinic")} accept ${state.insurance}.`;

    renderActiveFilterBar();
    renderChips();
  }

  function renderSideConnections() {
    const box = $("#side-connections");
    if (!box) return;
    box.innerHTML = `
      <div class="p-head">
        <h2 id="conn-side-h">Patient Connections</h2>
        <span class="badge ${state.optedIn ? "fmt" : ""}">${state.optedIn ? "Opted in ✓" : "Opted out"}</span>
      </div>
      <p class="sub" style="margin-top:4px">${state.optedIn
        ? `Chat anonymously as <strong>${esc(state.account.alias)}</strong> in support groups or 1-on-1.`
        : "Opt in anytime from your booking or account screen to join peer groups."}</p>
      <div class="row two">
        <button class="btn dark" type="button" data-go="community">${state.optedIn ? "Open messages" : "Join groups"}</button>
        <button class="btn" type="button" id="learn-peer" aria-expanded="false" aria-controls="peer-note">Learn more</button>
      </div>
      <p id="peer-note" class="note" hidden>Peer groups are anonymous. You choose an alias, and other members never see your legal name, insurance, or clinic.</p>`;
  }

  function renderVisits() {
    const sorted = [...state.visits].sort((a, b) =>
      (a.date + String(SLOTS.indexOf(a.time)).padStart(2, "0")).localeCompare(b.date + String(SLOTS.indexOf(b.time)).padStart(2, "0")));

    $("#visits").innerHTML = `
      <div class="p-head">
        <h2 id="visits-h">Your appointments${sorted.length ? ` (${sorted.length})` : ""}</h2>
        ${sorted.length ? `<span class="badge accent">${sorted.length} upcoming</span>` : ""}
      </div>
      <p class="sub" style="margin-top:4px">Free reschedule or cancel 24+ hrs before visit ($25 fee inside 24 hrs).</p>
      ${sorted.length ? `<div class="visit-list">${sorted.map(v => {
        const p = byId(v.providerId);
        const attendReady = canMarkAttended(v);
        return `<div class="visit">
          <div>
            <strong>${esc(p ? p.name : "Clinic")}</strong>
            <small>${v.clinicianName ? `${esc(v.clinicianName)} · ` : ""}${esc(v.sessionKind || "Therapy session")}</small>
            <small><strong>${longDay(fromIso(v.date))} at ${esc(v.time)} ${TZ}</strong> · ${v.type === "video" ? "Video" : "In person"}</small>
          </div>
          <div class="visit-actions">
            <button type="button" class="btn sm" data-reschedule="${v.id}">Reschedule</button>
            <button type="button" class="btn sm" data-complete="${v.id}" ${attendReady ? "" : `disabled title="Available after appointment time (${longDay(fromIso(v.date))} at ${v.time})"`}>Mark attended</button>
            <button type="button" class="btn sm danger" data-cancel="${v.id}">Cancel</button>
          </div>
        </div>`;
      }).join("")}</div>`
      : `<p class="sub" style="margin-top:8px">No upcoming appointments booked. Choose <strong>Book visit</strong> on a clinic card to start.</p>`}
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <span class="sub">${plural(state.pastVisits.length, "recorded visit")} in history</span>
        <button type="button" class="text-link" data-jump-history="true">View visit history &rarr;</button>
      </div>`;
  }

  function applyInsuranceAndLocation(insVal, locVal) {
    state.insurance = insVal.trim();
    state.location = locVal.trim();
    $("#ins-input").value = state.insurance;
    $("#loc-input").value = state.location;
    persist();
    renderList();
  }

  function initFind() {
    $("#ins-input").innerHTML = insuranceOptions(state.insurance);
    $("#ins-input").value = state.insurance;
    $("#loc-input").value = state.location;
    $("#include-online-toggle").checked = state.includeOnline;

    $("#dismiss-intro").addEventListener("click", () => {
      state.introDismissed = true;
      $("#intro-banner").hidden = true;
      persist();
    });

    $("#search-form").addEventListener("submit", e => {
      e.preventDefault();
      state.query = $("#q").value;
      renderList();
    });

    $("#q").addEventListener("input", e => {
      state.query = e.target.value;
      renderList();
    });

    $("#view-find").addEventListener("click", e => {
      const sug = e.target.closest("[data-suggest]");
      if (sug) {
        const val = sug.dataset.suggest;
        $("#q").value = val;
        state.query = val;
        renderList();
        return;
      }
      const clearOne = e.target.closest("[data-clear-one]");
      if (clearOne) {
        const key = clearOne.dataset.clearOne;
        if (key === "insurance") { state.insurance = ""; $("#ins-input").value = ""; }
        else if (key === "location") { state.location = ""; $("#loc-input").value = ""; }
        else if (key === "query") { state.query = ""; $("#q").value = ""; }
        else if (key.startsWith("filter:")) { state.filters.delete(key.slice(7)); }
        persist();
        renderList();
        return;
      }
      if (e.target.id === "learn-peer") {
        const note = $("#peer-note");
        note.hidden = !note.hidden;
        e.target.setAttribute("aria-expanded", !note.hidden);
        return;
      }
    });

    $("#sort").addEventListener("change", e => {
      state.sort = e.target.value;
      renderList();
    });

    $("#chips").addEventListener("click", e => {
      const b = e.target.closest("[data-chip]");
      if (!b) return;
      const f = b.dataset.chip;
      state.filters.has(f) ? state.filters.delete(f) : state.filters.add(f);
      renderList();
    });

    $("#select-all-filters").addEventListener("click", () => {
      SPECIALTY_FILTERS.forEach(f => state.filters.add(f));
      renderList();
    });

    $("#clear-all-filters").addEventListener("click", () => {
      state.filters.clear();
      state.query = "";
      state.insurance = "";
      state.location = "";
      state.includeOnline = true;
      $("#q").value = "";
      $("#ins-input").value = "";
      $("#loc-input").value = "";
      $("#include-online-toggle").checked = true;
      persist();
      renderList();
    });

    $("#include-online-toggle").addEventListener("change", e => {
      state.includeOnline = e.target.checked;
      persist();
      renderList();
    });

    $("#insurance-panel").addEventListener("submit", e => {
      e.preventDefault();
      applyInsuranceAndLocation($("#ins-input").value, $("#loc-input").value);
      const count = filtered().length;
      toast(state.insurance
        ? `Coverage set to ${state.insurance}. Showing ${plural(count, "matching clinic")}.`
        : `Showing all insurers (${plural(count, "clinic")}).`);
    });

    $("#ins-input").addEventListener("change", () => {
      applyInsuranceAndLocation($("#ins-input").value, $("#loc-input").value);
    });

    $("#loc-input").addEventListener("input", () => {
      applyInsuranceAndLocation($("#ins-input").value, $("#loc-input").value);
    });

    $("#ins-self").addEventListener("click", () => {
      applyInsuranceAndLocation("Self-pay", $("#loc-input").value);
      toast("Self-pay selected. Showing all clinics with out-of-pocket options.");
    });

    $("#provider-list").addEventListener("click", e => {
      const btn = e.target.closest("[data-act]");
      const card = e.target.closest(".provider");
      if (card) {
        state.selectedId = card.dataset.id;
        document.querySelectorAll(".provider").forEach(c => c.classList.toggle("is-selected", c === card));
      }
      if (!btn) return;
      const id = card && card.dataset.id;
      if (btn.dataset.act === "save") {
        state.saved.has(id) ? state.saved.delete(id) : state.saved.add(id);
        toast(state.saved.has(id) ? "Therapist saved to your list" : "Removed from saved therapists");
        persist();
        renderList();
      }
      if (btn.dataset.act === "details") openProviderModal(id);
      if (btn.dataset.act === "book") startBooking(id);
      if (btn.dataset.act === "clear") {
        $("#clear-all-filters").click();
      }
      if (btn.dataset.act === "clear-location") {
        applyInsuranceAndLocation(state.insurance, "");
      }
    });

    $("#location-notice").addEventListener("click", e => {
      if (e.target.closest('[data-act="clear-location"]')) {
        applyInsuranceAndLocation(state.insurance, "");
      }
    });

    $("#visits").addEventListener("click", e => {
      const comp = e.target.closest("[data-complete]");
      if (comp) return openCompleteConfirmModal(comp.dataset.complete);
      const cancel = e.target.closest("[data-cancel]");
      if (cancel) return openCancelConfirmModal(cancel.dataset.cancel);
      const resched = e.target.closest("[data-reschedule]");
      if (resched) return startReschedule(resched.dataset.reschedule);
    });
  }

  /* =========================================================
     APPOINTMENT MUTATIONS & CONFIRMATION MODALS
     ========================================================= */
  function moveVisitToHistory(visitId, status, extra = {}) {
    const idx = state.visits.findIndex(v => String(v.id) === String(visitId));
    if (idx === -1) return null;
    const removed = { ...state.visits[idx] };
    state.visits.splice(idx, 1);
    const historyEntry = {
      id: Date.now() + Math.floor(Math.random() * 100),
      providerId: removed.providerId,
      clinicianName: removed.clinicianName || "",
      date: removed.date,
      time: removed.time,
      type: removed.type,
      sessionKind: removed.sessionKind || "Therapy Session",
      status,
      notes: extra.notes || (status === "Cancelled"
        ? `Cancelled${extra.reason ? ` (${extra.reason})` : ""}.`
        : "Completed session. Add any personal reflections in your Account tab.")
    };
    state.pastVisits.unshift(historyEntry);
    persist();
    return { removed, historyId: historyEntry.id };
  }

  function refreshVisitViews() {
    if (!$("#view-find").hidden) { renderVisits(); renderList(); }
    if (!$("#view-account").hidden) renderAccount();
  }

  function openCancelConfirmModal(visitId) {
    const v = state.visits.find(item => String(item.id) === String(visitId));
    if (!v) return;
    const p = byId(v.providerId);
    const late = isLateCancellation(v);
    const dlg = $("#confirm");
    dlg.className = "align-left";
    dlg.innerHTML = `
      <button type="button" class="dlg-x" data-dlg="close" aria-label="Close dialog">&times;</button>
      <div class="check warn-check" aria-hidden="true">!</div>
      <h2 id="confirm-h">Cancel this appointment?</h2>
      <p><strong>${esc(p ? p.name : "Clinic")}</strong>${v.clinicianName ? ` · ${esc(v.clinicianName)}` : ""}</p>
      <p>${longDay(fromIso(v.date))} at ${esc(v.time)} ${TZ} (${v.type === "video" ? "Video" : "In person"})</p>
      <div class="notice-banner" style="margin-top:12px">
        <span><strong>Cancellation fee policy:</strong> ${late
          ? "This visit is within 24 hours. A <strong>$25 late-cancellation fee</strong> applies."
          : "This visit is more than 24 hours away. Cancellation is <strong>free ($0 fee)</strong>."}</span>
      </div>
      <form id="cancel-visit-form" data-visit-id="${esc(v.id)}" style="margin-top:14px;display:grid;gap:10px">
        <label style="font-size:13px;font-weight:600">Reason for cancelling (optional)
          <select id="cancel-reason" class="full-select" style="margin-top:4px">
            <option value="">Prefer not to say</option>
            <option value="Schedule conflict">Schedule conflict</option>
            <option value="Switching providers">Switching providers</option>
            <option value="Cost or insurance issue">Cost or insurance issue</option>
            <option value="Feeling better">No longer needed right now</option>
          </select>
        </label>
        <div class="row">
          <button type="button" class="btn" data-dlg="close">Keep appointment</button>
          <button type="button" class="btn" data-resched-from-dlg="${esc(v.id)}">Reschedule instead</button>
          <button type="submit" class="btn danger-solid">Yes, cancel visit</button>
        </div>
      </form>`;
    dlg.showModal();
  }

  function openCompleteConfirmModal(visitId) {
    const v = state.visits.find(item => String(item.id) === String(visitId));
    if (!v) return;
    if (!canMarkAttended(v)) {
      toast(`You can mark this visit attended after ${longDay(fromIso(v.date))} at ${v.time}.`);
      return;
    }
    const p = byId(v.providerId);
    const dlg = $("#confirm");
    dlg.className = "align-left";
    dlg.innerHTML = `
      <button type="button" class="dlg-x" data-dlg="close" aria-label="Close dialog">&times;</button>
      <h2 id="confirm-h">Mark appointment as attended?</h2>
      <p><strong>${esc(p ? p.name : "Clinic")}</strong> · ${longDay(fromIso(v.date))} at ${esc(v.time)}</p>
      <p class="sub">This moves the session into your Visit History in Account.</p>
      <form id="complete-visit-form" data-visit-id="${esc(v.id)}" style="margin-top:14px;display:grid;gap:10px">
        <label style="font-size:13px;font-weight:600">Session reflection or takeaway (optional)
          <textarea id="complete-note" rows="2" placeholder="How did the session go?">${esc("")}</textarea>
        </label>
        <div class="row">
          <button type="button" class="btn" data-dlg="close">Back</button>
          <button type="submit" class="btn primary">Confirm attended</button>
        </div>
      </form>`;
    dlg.showModal();
  }

  function openDeleteHistoryModal(historyId) {
    const item = state.pastVisits.find(v => String(v.id) === String(historyId));
    if (!item) return;
    const p = byId(item.providerId);
    const dlg = $("#confirm");
    dlg.className = "align-left";
    dlg.innerHTML = `
      <button type="button" class="dlg-x" data-dlg="close" aria-label="Close dialog">&times;</button>
      <h2 id="confirm-h">Remove record from visit history?</h2>
      <p><strong>${esc(p ? p.name : "Clinic")}</strong> · ${fullDate(fromIso(item.date))} (${esc(item.status || "Completed")})</p>
      <p class="sub">Are you sure you want to remove this entry from your visit history?</p>
      <div class="row">
        <button type="button" class="btn" data-dlg="close">Keep record</button>
        <button type="button" class="btn danger-solid" data-confirm-del-past="${esc(item.id)}">Remove entry</button>
      </div>`;
    dlg.showModal();
  }

  function openResolveTicketModal(ticketId) {
    const ticket = state.sup.tickets.find(t => String(t.id) === String(ticketId));
    if (!ticket) return;
    const dlg = $("#confirm");
    dlg.className = "align-left";
    dlg.innerHTML = `
      <button type="button" class="dlg-x" data-dlg="close" aria-label="Close dialog">&times;</button>
      <h2 id="confirm-h">Mark support ticket #${esc(ticket.id)} as resolved?</h2>
      <p><strong>${esc(ticket.topic)}</strong></p>
      <p class="sub">${esc(ticket.text)}</p>
      <div class="row">
        <button type="button" class="btn" data-dlg="close">Keep open</button>
        <button type="button" class="btn primary" data-confirm-resolve-ticket="${esc(ticket.id)}">Yes, mark resolved</button>
      </div>`;
    dlg.showModal();
  }

  function openProviderModal(providerId) {
    const p = byId(providerId);
    if (!p) return;
    const isSaved = state.saved.has(p.id);
    const dlg = $("#confirm");
    dlg.className = "align-left";
    dlg.innerHTML = `
      <button type="button" class="dlg-x" data-dlg="close" aria-label="Close provider details">&times;</button>
      <div class="who-row" style="margin-bottom:10px">
        <div class="avatar" aria-hidden="true">${p.initials}</div>
        <div>
          <h2 id="confirm-h" style="margin:0">${esc(p.name)}</h2>
          <p style="margin-top:2px">${esc(p.role)} · <span class="badge fmt">${esc(p.format)}</span></p>
        </div>
      </div>
      <p><strong>Location &amp; phone:</strong> ${esc(p.bio)}</p>
      <p><strong>Specialties:</strong> ${esc(p.tags.join(", "))}</p>
      <p><strong>Accepted insurance:</strong> ${esc(p.insurance.join(", "))}</p>
      <p><strong>Self-pay &amp; sliding scale:</strong> ${esc(p.selfPayRate)}</p>
      <h3 style="margin-top:16px;font-size:14px">Clinicians at this location</h3>
      <div style="display:grid;gap:8px;margin-top:8px">
        ${(p.clinicians || []).map(c => `
          <div class="review-item">
            <div>
              <strong>${esc(c.name)}</strong>
              <small>${esc(c.focus)}</small>
            </div>
            <button type="button" class="btn primary sm" data-book-clinician="${esc(p.id)}:${esc(c.id)}">Book with clinician</button>
          </div>`).join("")}
      </div>
      <div class="row">
        <button type="button" class="btn" data-toggle-save-dlg="${esc(p.id)}">${isSaved ? "Saved ✓" : "Save therapist"}</button>
        <button type="button" class="btn primary" data-book-clinician="${esc(p.id)}:">Choose any clinician</button>
      </div>`;
    dlg.showModal();
  }

  /* =========================================================
     SCREEN 2: CHOOSE APPOINTMENT + REAL REVIEW STEP
     ========================================================= */
  function findInitialBookDate(p) {
    const now = today0();
    const todayStr = iso(now);
    const todaySlots = slotsFor(p, now);
    const hasOpenToday = todaySlots.some(t => !isPastSlot(todayStr, t) && !hasBookingConflict(todayStr, t, state.rescheduleVisitId));
    return hasOpenToday ? todayStr : iso(addDays(now, 1));
  }

  function startBooking(providerId, clinicianId = null) {
    const p = byId(providerId);
    state.providerId = providerId;
    state.clinicianId = clinicianId || (p && p.clinicians && p.clinicians[0] ? p.clinicians[0].id : "");
    state.sessionKind = state.filters.has("Couples") ? "couples" : "individual";
    state.cadence = "single";
    state.bookStep = 2;
    state.rescheduleVisitId = null;
    state.weekStart = mondayOf(today0());
    state.date = p ? findInitialBookDate(p) : iso(today0());
    if (fromIso(state.date) >= addDays(state.weekStart, 7)) {
      state.weekStart = mondayOf(fromIso(state.date));
    }
    state.time = null;
    state.visitType = null;
    state.showBenefits = false;
    state.showBookPeerNote = false;
    state.chat = [{ who: "bot", text: "Pick a clinician, session type, date, and available time." }];
    go("book");
  }

  function startReschedule(visitId) {
    const v = state.visits.find(item => String(item.id) === String(visitId));
    if (!v) return;
    const p = byId(v.providerId);
    state.providerId = v.providerId;
    const matchClin = p && (p.clinicians || []).find(c => c.name === v.clinicianName);
    state.clinicianId = matchClin ? matchClin.id : (p && p.clinicians && p.clinicians[0] ? p.clinicians[0].id : "");
    const kindObj = SESSION_KINDS.find(k => k.label === v.sessionKind);
    state.sessionKind = kindObj ? kindObj.id : "individual";
    state.cadence = "single";
    state.rescheduleVisitId = v.id;
    state.bookStep = 2;
    state.visitType = v.type;
    state.weekStart = mondayOf(today0());
    state.date = p ? findInitialBookDate(p) : iso(today0());
    if (fromIso(state.date) >= addDays(state.weekStart, 7)) {
      state.weekStart = mondayOf(fromIso(state.date));
    }
    state.time = null;
    state.showBenefits = false;
    state.showBookPeerNote = false;
    state.chat = [{ who: "bot", text: "Choose a new date and time to reschedule your appointment." }];
    go("book");
  }

  function slotsFor(p, d) {
    return SLOTS.filter((_, i) => (d.getDate() + i + p.id.length) % 4 !== 0);
  }

  function computeRecurringDates(startIso, cadence) {
    if (!startIso) return [];
    const base = fromIso(startIso);
    const map = { single: [0], weekly2: [0, 7], weekly3: [0, 7, 14], weekly4: [0, 7, 14, 21], biweekly2: [0, 14] };
    const offsets = map[cadence] || [0];
    return offsets.map(off => iso(addDays(base, off)));
  }

  function renderBook() {
    const root = $("#view-book");
    const p = byId(state.providerId);
    if (!p) {
      root.innerHTML = `<div class="card empty">
        <h2>Select a clinic or therapist first</h2>
        <p class="sub">Choose <strong>Book visit</strong> on any clinic card to view clinicians and times.</p>
        <button type="button" class="btn primary" data-go="find">Browse clinics</button>
      </div>`;
      return;
    }

    const types = p.format === "Online" ? ["video"] : ["person", "video"];
    if (!types.includes(state.visitType)) {
      if (state.account.preferredFormat === "Video" && types.includes("video")) state.visitType = "video";
      else if (state.account.preferredFormat === "In-person" && types.includes("person")) state.visitType = "person";
      else state.visitType = types[0];
    }

    const activeClinician = (p.clinicians || []).find(c => c.id === state.clinicianId) || null;
    const clinicianLabel = activeClinician ? activeClinician.name : "First available clinician";
    const kindObj = SESSION_KINDS.find(k => k.id === state.sessionKind) || SESSION_KINDS[1];
    const scheduledDates = state.rescheduleVisitId ? [state.date] : computeRecurringDates(state.date, state.cadence);
    const reschedOld = state.rescheduleVisitId
      ? state.visits.find(v => String(v.id) === String(state.rescheduleVisitId))
      : null;

    const now = today0();
    const firstWeek = mondayOf(now);
    const days = [...Array(7)].map((_, i) => addDays(state.weekStart, i));
    const selected = state.date ? fromIso(state.date) : null;
    const times = selected ? slotsFor(p, selected) : [];
    if (state.time && (!times.includes(state.time) || isPastSlot(state.date, state.time) || hasBookingConflict(state.date, state.time, state.rescheduleVisitId))) {
      state.time = null;
    }

    const typeBtn = (key, label, sub, icon) => `
      <button type="button" class="type" data-act="type" data-type="${key}" aria-pressed="${state.visitType === key}" ${types.includes(key) ? "" : "disabled"}>
        ${icon}<span><strong>${label}</strong><small>${types.includes(key) ? sub : "Video-only provider (In-person not offered)"}</small></span>
      </button>`;

    const stepperHTML = `
      <ol class="steps" aria-label="Booking progress">
        <li class="done"><span class="n">✓</span>1. Provider</li>
        <li class="${state.bookStep === 2 ? "current" : "done"}" ${state.bookStep === 2 ? 'aria-current="step"' : ""}><span class="n">${state.bookStep > 2 ? "✓" : "2"}</span>2. Appointment</li>
        <li class="${state.bookStep === 3 ? "current" : ""}" ${state.bookStep === 3 ? 'aria-current="step"' : ""}><span class="n">3</span>3. Review &amp; Confirm</li>
        <li><span class="n">4</span>4. Confirmed</li>
      </ol>`;

    if (state.bookStep === 3 && state.date && state.time) {
      root.innerHTML = `
        <div class="book-top">
          <button type="button" class="back" data-act="edit-step2">&larr; Back to edit time &amp; options</button>
          <button type="button" class="btn sm" data-act="change-provider">Change clinic</button>
        </div>
        ${stepperHTML}
        <h1 class="page-title">${reschedOld ? "Review rescheduled appointment" : "Review and confirm appointment"}</h1>
        <p class="sub">Please verify every detail below before confirming. Nothing is booked until you click Confirm.</p>

        <div class="layout" style="margin-top:16px">
          <div class="col-main">
            <div class="card">
              <div class="summary-head">
                <span>Booking Summary for ${esc(state.account.name)}</span>
                <span class="badge fmt">${esc(state.visitType === "video" ? "Video visit" : "In-person visit")}</span>
              </div>
              <div class="review-grid">
                <div class="review-item">
                  <div>
                    <small>Clinic &amp; Clinician</small>
                    <strong>${esc(p.name)}</strong>
                    <div class="sub">${esc(clinicianLabel)}</div>
                  </div>
                  <button type="button" class="text-link" data-act="edit-step2">Edit</button>
                </div>
                <div class="review-item">
                  <div>
                    <small>Session Type &amp; Format</small>
                    <strong>${esc(kindObj.label)}</strong>
                    <div class="sub">${esc(kindObj.desc)}</div>
                  </div>
                  <button type="button" class="text-link" data-act="edit-step2">Edit</button>
                </div>
                <div class="review-item">
                  <div>
                    <small>${scheduledDates.length > 1 ? `Dates (${scheduledDates.length} sessions)` : "Date & Time"}</small>
                    <strong>${scheduledDates.map(d => longDay(fromIso(d))).join(", ")}</strong>
                    <div class="sub">at ${esc(state.time)} ${TZ} · ${state.visitType === "video" ? "Secure video link" : esc(p.bio)}</div>
                  </div>
                  <button type="button" class="text-link" data-act="edit-step2">Edit</button>
                </div>
                <div class="review-item">
                  <div>
                    <small>Coverage &amp; Cost</small>
                    <strong>${esc(state.insurance || "No insurer set (view self-pay rates)")}</strong>
                    <div class="sub">${esc(benefitsText(p))}</div>
                  </div>
                  <button type="button" class="text-link" data-go="account">Edit insurance</button>
                </div>
              </div>

              <div class="notice-banner" style="margin-top:14px">
                <span><strong>Cancellation Policy:</strong> Free cancellation or reschedule at least 24 hours before your visit. Cancelling within 24 hours incurs a $25 late fee.</span>
              </div>

              <div class="summary-foot">
                <button type="button" class="btn" data-act="edit-step2">&larr; Back to edit</button>
                <button type="button" class="btn primary" data-act="confirm-now">
                  ${reschedOld ? "Confirm rescheduled appointment" : scheduledDates.length > 1 ? `Confirm ${scheduledDates.length} appointments` : "Confirm appointment"}
                </button>
              </div>
            </div>
          </div>

          <aside class="col-side" aria-label="Booking support">
            <div class="mini-card">
              <h3>Patient details on file</h3>
              <p class="sub" style="margin-top:4px">${esc(state.account.name)} (${esc(state.account.email)})<br>${esc(state.account.phone || "No phone set")}</p>
              <button type="button" class="text-link" style="margin-top:6px" data-go="account">Update patient profile &rarr;</button>
            </div>
          </aside>
        </div>`;
      return;
    }

    root.innerHTML = `
      <div class="book-top">
        <button type="button" class="back" data-act="back">&larr; Back to Find care</button>
        <button type="button" class="btn sm" data-act="change-provider">Change therapist / clinic</button>
      </div>
      ${stepperHTML}
      ${reschedOld ? `<div class="notice-banner" style="margin-bottom:14px">
        <span><strong>Rescheduling appointment:</strong> Previously ${longDay(fromIso(reschedOld.date))} at ${esc(reschedOld.time)}. Pick your new date and time below.</span>
        <button type="button" class="btn sm" data-act="cancel-reschedule">Keep old time</button>
      </div>` : ""}
      <h1 class="page-title">${reschedOld ? "Reschedule appointment" : "Choose appointment"}</h1>
      <p class="sub">Booking with <strong>${esc(p.name)}</strong> (${esc(p.city)}). Choose your clinician, session type, and time.</p>

      <div class="layout" style="margin-top:16px">
        <div>
          <div class="panel">
            <h3>1. Choose clinician</h3>
            <select id="book-clinician" class="full-select" style="margin-bottom:16px">
              ${(p.clinicians || []).map(c => `<option value="${esc(c.id)}" ${state.clinicianId === c.id ? "selected" : ""}>${esc(c.name)} — ${esc(c.focus)}</option>`).join("")}
              <option value="" ${!state.clinicianId ? "selected" : ""}>Any available clinician</option>
            </select>

            <h3>2. Session purpose (who is attending?)</h3>
            <div class="type-row three" style="margin-bottom:16px">
              ${SESSION_KINDS.map(k => `
                <button type="button" class="type" data-kind="${k.id}" aria-pressed="${state.sessionKind === k.id}">
                  <span><strong>${esc(k.label)}</strong><small>${esc(k.desc)}</small></span>
                </button>`).join("")}
            </div>

            <h3>3. Visit format</h3>
            <div class="type-row">
              ${typeBtn("person", "In person", p.city, ICON.person)}
              ${typeBtn("video", "Video", "Secure remote visit", ICON.video)}
            </div>
            ${p.format === "Online" ? `
              <div style="margin-top:8px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                <span class="sub">Prefer an in-person office visit?</span>
                <button type="button" class="text-link" data-act="browse-in-person">Switch to an in-person provider &rarr;</button>
              </div>` : ""}

            <div class="cal-head">
              <span>4. Pick a day (${state.weekStart.toLocaleDateString("en-US", { month: "short", year: "numeric" })})</span>
              <span class="cal-nav">
                <button type="button" class="btn" data-act="prev" aria-label="Previous week" ${state.weekStart <= firstWeek ? "disabled" : ""}>&larr;</button>
                <button type="button" class="btn" data-act="next" aria-label="Next week" ${state.weekStart >= addDays(firstWeek, 56) ? "disabled" : ""}>&rarr;</button>
              </span>
            </div>
            <div class="days" role="group" aria-label="Choose a day">
              ${days.map(d => `<button type="button" class="day" data-day="${iso(d)}" aria-pressed="${iso(d) === state.date}" ${d < now ? "disabled" : ""}>
                <small>${d.toLocaleDateString("en-US", { weekday: "short" })}</small><strong>${d.getDate()}</strong></button>`).join("")}
            </div>

            <div class="times-head">
              <span>${selected ? longDay(selected) : "Select a day to see times"}</span><span>${TZ} (past times today disabled)</span>
            </div>
            <div class="times" role="group" aria-label="Choose a time">
              ${selected ? times.map(t => {
                const passed = isPastSlot(state.date, t);
                const conflict = hasBookingConflict(state.date, t, state.rescheduleVisitId);
                const disabled = passed || conflict;
                const note = passed ? " (Passed)" : conflict ? " (Booked)" : "";
                return `<button type="button" class="time" data-time="${t}" aria-pressed="${t === state.time}" ${disabled ? `disabled title="${passed ? "This time today has already passed" : "You already have a visit at this time"}"` : ""}>${t}${note}${t === state.time ? " ✓" : ""}</button>`;
              }).join("") : ""}
            </div>

            ${!reschedOld ? `
              <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line)">
                <label style="font-size:13px;font-weight:700;display:grid;gap:6px">5. Single or recurring sessions
                  <select id="book-cadence" class="full-select">
                    <option value="single" ${state.cadence === "single" ? "selected" : ""}>Single appointment</option>
                    <option value="weekly2" ${state.cadence === "weekly2" ? "selected" : ""}>Weekly series — 2 sessions</option>
                    <option value="weekly3" ${state.cadence === "weekly3" ? "selected" : ""}>Weekly series — 3 sessions</option>
                    <option value="weekly4" ${state.cadence === "weekly4" ? "selected" : ""}>Weekly series — 4 sessions</option>
                    <option value="biweekly2" ${state.cadence === "biweekly2" ? "selected" : ""}>Biweekly series — 2 sessions</option>
                  </select>
                </label>
                ${scheduledDates.length > 1 ? `<p class="sub" style="margin-top:6px">Dates included: ${scheduledDates.map(d => longDay(fromIso(d))).join(" · ")}</p>` : ""}
              </div>` : ""}
          </div>

          <div class="card summary">
            <div class="summary-head"><span>Selected Summary</span><span class="tag">Booking for ${esc(state.account.name)}</span></div>
            <div class="summary-body">
              <div class="who-row"><span class="mini-avatar">${p.initials}</span>
                <div>
                  <strong>${esc(p.name)}</strong>
                  <div class="tag">${esc(clinicianLabel)} · ${esc(kindObj.label)}</div>
                </div>
              </div>
              <div>${state.time
                ? `<strong>${scheduledDates.length > 1 ? `${scheduledDates.length} dates starting ` : ""}${longDay(selected)} at ${state.time} ${TZ}</strong><div class="tag">${state.visitType === "video" ? "Video" : "In person"}</div>`
                : `<span class="tag">Select an available date and time above</span>`}</div>
            </div>
            <div class="summary-foot">
              <span class="tag">Next step: Review details before booking</span>
              <button type="button" class="btn mint" data-act="continue" ${state.time ? "" : "disabled"}>Review appointment &rarr;</button>
            </div>
          </div>
        </div>

        <aside class="col-side" aria-label="Help">
          <div class="mini-card">
            <h3>Patient Connections</h3>
            <p class="sub" style="margin-top:4px">${state.optedIn ? `Participating anonymously as ${esc(state.account.alias)}.` : "Anonymous peer groups optional."}</p>
            <div class="row two">
              <button type="button" class="btn" data-act="optin" aria-pressed="${state.optedIn}">${state.optedIn ? "Opted in ✓" : "Opt in"}</button>
              <button type="button" class="btn" data-act="learn" aria-expanded="${state.showBookPeerNote}">Learn more</button>
            </div>
            ${state.showBookPeerNote ? `<p class="note">Peer groups are anonymous. You choose an alias, and other members never see your legal name, insurance, or clinic.</p>` : ""}
          </div>
          <div class="mini-card">
            <h3>Insurance &amp; Cost</h3>
            <button type="button" class="link-btn" style="color:var(--green-dark)" data-act="benefits" aria-expanded="${state.showBenefits}">Check coverage &rarr;</button>
            ${state.showBenefits ? `<p class="sub" style="margin-top:6px">${esc(benefitsText(p))}</p>` : ""}
          </div>
          <div class="mini-card">
            <h3>Scheduling assistant</h3>
            <div class="chat-log" id="chat-log" aria-live="polite">
              ${state.chat.map(m => `<div class="bubble ${m.who === "me" ? "me" : ""}"><small>${m.who === "me" ? "You" : "Assistant"}</small>${esc(m.text)}</div>`).join("")}
            </div>
            <form class="chat-form" id="chat-form">
              <label class="sr" for="chat-input">Ask the assistant</label>
              <input id="chat-input" placeholder="Ask about insurance, times..." autocomplete="off">
              <button class="btn dark" type="submit" aria-label="Send">${ICON.send}</button>
            </form>
          </div>
        </aside>
      </div>`;

    const log = $("#chat-log");
    if (log) log.scrollTop = log.scrollHeight;
  }

  function benefitsText(p) {
    const ins = state.insurance;
    if (!ins) return `No insurance set. ${p.selfPayRate}.`;
    if (ins.toLowerCase() === "self-pay") return `Booking as Self-pay. Rate: ${p.selfPayRate}.`;
    return p.insurance.some(i => i.toLowerCase() === ins.toLowerCase())
      ? `${p.name} accepts ${ins}${state.account.memberId ? ` (Member ID: ${state.account.memberId})` : ""}.`
      : `${p.name} may not be in-network for ${ins}. Accepted: ${p.insurance.join(", ")}.`;
  }

  function assistantReply(text) {
    const t = text.toLowerCase();
    const p = byId(state.providerId);
    if (/insur|cover|cost|price|pay|benefit/.test(t)) return benefitsText(p);
    if (/time|when|slot|avail|date|day|recur|multi/.test(t)) return `Pick a day, choose an available time (past times today are locked), and optionally select a weekly cadence in ${TZ}.`;
    if (/video|person|online|remote|visit|couples|individual/.test(t)) return p.format === "Online" ? "This clinic offers video visits only. Use 'Switch to an in-person provider' if you prefer an office visit." : "Choose In person or Video, and Individual vs Couples therapy at the top.";
    return "I can help with clinicians, session types, recurring visits, or insurance coverage.";
  }

  function confirmBooking() {
    const p = byId(state.providerId);
    const activeClinician = (p.clinicians || []).find(c => c.id === state.clinicianId) || null;
    const clinicianName = activeClinician ? activeClinician.name : "First available clinician";
    const kindObj = SESSION_KINDS.find(k => k.id === state.sessionKind) || SESSION_KINDS[1];

    if (state.rescheduleVisitId) {
      const idx = state.visits.findIndex(v => String(v.id) === String(state.rescheduleVisitId));
      if (idx !== -1) {
        state.visits[idx] = {
          ...state.visits[idx],
          date: state.date,
          time: state.time,
          type: state.visitType,
          clinicianName,
          sessionKind: kindObj.label
        };
      }
      state.rescheduleVisitId = null;
      persist();
      const d = fromIso(state.date);
      const dlg = $("#confirm");
      dlg.className = "";
      dlg.innerHTML = `
        <button type="button" class="dlg-x" data-dlg="close" aria-label="Close confirmation">&times;</button>
        <div class="check" aria-hidden="true">✓</div>
        <h2 id="confirm-h">Appointment rescheduled</h2>
        <p><strong>${esc(p.name)}</strong> · ${esc(clinicianName)}</p>
        <p>${longDay(d)} at ${esc(state.time)} ${TZ}, ${state.visitType === "video" ? "Video" : "In person"}</p>
        <div class="row">
          <button type="button" class="btn primary" data-dlg="done">Back to Find care</button>
        </div>`;
      dlg.showModal();
      return;
    }

    const dates = computeRecurringDates(state.date, state.cadence);
    const created = [];
    for (let i = 0; i < dates.length; i++) {
      const dStr = dates[i];
      if (!isPastSlot(dStr, state.time) && !hasBookingConflict(dStr, state.time)) {
        const entry = {
          id: Date.now() + i,
          providerId: p.id,
          clinicianName,
          sessionKind: kindObj.label,
          date: dStr,
          time: state.time,
          type: state.visitType
        };
        state.visits.push(entry);
        created.push(entry);
      }
    }

    if (!created.length) {
      toast("Selected time conflicts with an existing appointment or has already passed.");
      state.bookStep = 2;
      renderBook();
      return;
    }

    persist();
    const dlg = $("#confirm");
    dlg.className = "";
    dlg.innerHTML = `
      <button type="button" class="dlg-x" data-dlg="close" aria-label="Close confirmation">&times;</button>
      <div class="check" aria-hidden="true">✓</div>
      <h2 id="confirm-h">${created.length > 1 ? `${created.length} appointments confirmed` : "Appointment confirmed"}</h2>
      <p><strong>${esc(p.name)}</strong> · ${esc(clinicianName)}</p>
      <p>${esc(kindObj.label)} · ${state.visitType === "video" ? "Video" : "In person"}</p>
      <p>${created.map(c => `${longDay(fromIso(c.date))} at ${c.time}`).join(" · ")} (${TZ})</p>
      <p>Booked for <strong>${esc(state.account.name)}</strong>. You now have ${plural(state.visits.length, "upcoming appointment")}.</p>
      <div class="row">
        <button type="button" class="btn" data-dlg="another">Book another time here</button>
        <button type="button" class="btn" data-dlg="browse-other">Pick another clinic</button>
        <button type="button" class="btn primary" data-dlg="done">Done</button>
      </div>`;
    dlg.showModal();
  }

  function initBook() {
    const root = $("#view-book");
    root.addEventListener("change", e => {
      if (e.target.id === "book-clinician") {
        state.clinicianId = e.target.value;
        renderBook();
      }
      if (e.target.id === "book-cadence") {
        state.cadence = e.target.value;
        renderBook();
      }
    });

    root.addEventListener("click", e => {
      const goBtn = e.target.closest("[data-go]");
      if (goBtn) return go(goBtn.dataset.go);
      const kind = e.target.closest("[data-kind]");
      if (kind) { state.sessionKind = kind.dataset.kind; return renderBook(); }
      const day = e.target.closest("[data-day]");
      if (day) { state.date = day.dataset.day; state.time = null; return renderBook(); }
      const time = e.target.closest("[data-time]");
      if (time) { state.time = time.dataset.time; return renderBook(); }
      const btn = e.target.closest("[data-act]");
      if (!btn) return;
      switch (btn.dataset.act) {
        case "back":
        case "change-provider":
          state.rescheduleVisitId = null;
          state.bookStep = 2;
          go("find");
          break;
        case "cancel-reschedule":
          state.rescheduleVisitId = null;
          go("find");
          break;
        case "browse-in-person":
          state.filters.delete("Online");
          state.filters.add("In-person");
          go("find");
          toast("Filtered to clinics offering in-person visits.");
          break;
        case "type":
          state.visitType = btn.dataset.type;
          renderBook();
          break;
        case "prev":
          state.weekStart = addDays(state.weekStart, -7); state.date = null; state.time = null; renderBook(); break;
        case "next":
          state.weekStart = addDays(state.weekStart, 7); state.date = null; state.time = null; renderBook(); break;
        case "continue":
          state.bookStep = 3;
          renderBook();
          window.scrollTo(0, 0);
          break;
        case "edit-step2":
          state.bookStep = 2;
          renderBook();
          break;
        case "confirm-now":
          confirmBooking();
          break;
        case "optin":
          state.optedIn = !state.optedIn;
          persist();
          toast(state.optedIn ? "Opted in to Patient Connections" : "Opted out of Patient Connections");
          renderBook();
          break;
        case "learn":
          state.showBookPeerNote = !state.showBookPeerNote;
          renderBook();
          break;
        case "benefits":
          state.showBenefits = !state.showBenefits;
          renderBook();
          break;
      }
    });

    root.addEventListener("submit", e => {
      if (e.target.id !== "chat-form") return;
      e.preventDefault();
      const input = $("#chat-input");
      const text = input.value.trim();
      if (!text) return;
      state.chat.push({ who: "me", text }, { who: "bot", text: assistantReply(text) });
      renderBook();
      $("#chat-input").focus();
    });
  }

  /* =========================================================
     SCREEN 3: GROUPS & MESSAGES (Interactive Peer Chat API)
     ========================================================= */
  const PEER_PERSONAS = {
    Cedar: {
      style: "warm, outdoorsy, notices little calming details",
      suggestion: "Even stepping outside for five minutes of fresh air usually resets my head a bit."
    },
    Maple: {
      style: "gentle, reflective, calm nighttime reader",
      suggestion: "A warm mug of tea and ten quiet minutes with a book helps me step back from the noise."
    },
    River: {
      style: "practical, encouraging, grounded in everyday habits",
      suggestion: "Doing one tiny low-effort task—like making warm soup or tidying one corner—helps me feel steady."
    },
    Sage: {
      style: "mindful, soothing, steady listener",
      suggestion: "Putting on a slow instrumental track and taking three longer exhales really takes the edge off."
    },
    Birch: {
      style: "upbeat, relatable, celebrates tiny progress",
      suggestion: "Showing up counts—even sending a message here or finishing one small thing is a real win."
    },
    Juniper: {
      style: "patient, nurturing, unhurried",
      suggestion: "Progress rarely happens all at once; giving yourself a little patience today goes a long way."
    },
    "Willow Creek": {
      style: "thoughtful, expressive, reflective",
      suggestion: "Sometimes writing two messy sentences in a notebook helps get the loop out of my head."
    }
  };

  function getSessionGeminiKey() {
    try { return (sessionStorage.getItem("mc-gemini-key") || "").trim(); } catch { return ""; }
  }

  function setSessionGeminiKey(key) {
    try {
      const k = String(key || "").trim();
      if (k) sessionStorage.setItem("mc-gemini-key", k);
      else sessionStorage.removeItem("mc-gemini-key");
    } catch { /* ignore */ }
  }

  function pickPeerResponder(threadId, thread, message) {
    if (!threadId.startsWith("g:")) return thread.title || "Cedar";
    const members = thread.members && thread.members.length ? thread.members : ["Birch", "Cedar", "Maple"];
    const t = String(message || "").toLowerCase();
    if (/walk|outside|sun|park|fresh air/.test(t) && members.includes("Cedar")) return "Cedar";
    if (/read|book|sleep|night|tea|bed/.test(t) && members.includes("Maple")) return "Maple";
    if (/music|breath|breathe|calm|meditat|ground/.test(t) && members.includes("Sage")) return "Sage";
    if (/cook|food|eat|meal|soup|dinner/.test(t) && members.includes("River")) return "River";
    const msgs = thread.msgs || [];
    const lastThem = [...msgs].reverse().find(m => m.who !== "me")?.name;
    const pool = members.filter(m => m !== lastThem);
    const candidates = pool.length ? pool : members;
    const sum = t.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return candidates[(msgs.length + sum) % candidates.length];
  }

  function localContextualPeerReply(responder, thread, message) {
    const persona = PEER_PERSONAS[responder] || PEER_PERSONAS.Cedar;
    const alias = COMMUNITY.alias || "Willow";
    const raw = String(message || "").trim();
    const t = raw.toLowerCase();
    const msgs = thread.msgs || [];

    if (CRISIS_RE.test(t)) {
      return {
        responder: "Crisis Support Notice",
        crisis: true,
        source: "safety-guard",
        text: "I'm glad you spoke up—you deserve immediate support right now. Peer chat isn't crisis care: please call or text 988 (Suicide & Crisis Lifeline, 24/7), text HOME to 741741, or call 911."
      };
    }

    let text;
    if (/^\s*(hi|hello|hey|good morning|good afternoon|good evening)\b/i.test(raw) && raw.split(/\s+/).length <= 5) {
      text = `Hey ${alias}! Glad you checked in here. How has your day been feeling so far?`;
    } else if (/thank|appreciate|grateful/.test(t)) {
      text = `Anytime, ${alias}. We're cheering you on—feel free to share however things go later today.`;
    } else if (/anxiet|anxious|stress|panic|overwhelm|nervous|worr|exam|test|deadline|school|work/.test(t)) {
      text = `That sounds heavy to carry right now, ${alias}. ${persona.suggestion} What's the biggest thing on your mind today?`;
    } else if (/depress|sad|down|lonely|alone|tired|exhaust|heavy|numb|hard day|rough/.test(t)) {
      text = `I'm really glad you posted instead of carrying that alone, ${alias}. On rough days I skip huge goals—${persona.suggestion.charAt(0).toLowerCase()}${persona.suggestion.slice(1)} Want to talk through it a bit?`;
    } else if (/therap|appointment|counsel|first visit|session|doctor|clinic|booking/.test(t)) {
      text = `Mixed nerves before a visit are totally normal, ${alias}. Writing down one or two questions beforehand helped me a lot—have you booked a time yet?`;
    } else if (/sleep|insomnia|awake|night|bedtime|rest/.test(t)) {
      text = `Broken sleep makes everything louder, ${alias}. Dimming lights earlier and writing tomorrow's worry onto paper sometimes takes the edge off—did last night feel restless?`;
    } else if (/win|proud|did it|managed|finished|walked|cooked|read|better|good news|yay/.test(t)) {
      text = `That's a real win, ${alias}—honestly worth celebrating! What helped you get through that step today?`;
    } else if (raw.includes("?")) {
      text = `That's a really good question, ${alias}. From my side, ${persona.suggestion.charAt(0).toLowerCase()}${persona.suggestion.slice(1)} Does something small like that sound doable today?`;
    } else if (msgs.length % 2 === 0) {
      text = `Thanks for sharing that, ${alias}. It really resonates—${persona.suggestion.charAt(0).toLowerCase()}${persona.suggestion.slice(1)} What's next on your plate today?`;
    } else {
      text = `I hear you, ${alias}, and it makes total sense that feels front-of-mind right now. Putting it into words here helps—what would make tonight feel a little lighter?`;
    }

    return { responder, text, crisis: false, source: "contextual-api" };
  }

  async function callBrowserGeminiPeer(responder, threadId, thread, message) {
    const key = getSessionGeminiKey();
    if (!key) return null;
    const persona = PEER_PERSONAS[responder] || PEER_PERSONAS.Cedar;
    const alias = COMMUNITY.alias || "Willow";
    const kind = threadId.startsWith("g:") ? "support group" : "1-on-1 peer chat";
    const sys = `You are ${responder}, an anonymous member in a peer mental-health ${kind} called "${thread.title}". You are chatting with ${alias}. Your tone is ${persona.style}. Reply directly to what they texted in 1-3 warm, natural sentences with one gentle follow-up question when appropriate. Never claim to be a therapist or diagnose.`;

    const contents = (thread.msgs || []).slice(-8).map(m => ({
      role: m.who === "me" ? "user" : "model",
      parts: [{ text: `${m.who === "me" ? alias : m.name}: ${m.text}` }]
    }));

    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: sys }] },
        contents,
        generationConfig: { temperature: 0.75, maxOutputTokens: 180 }
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("").trim();
    return text ? { responder, text, crisis: false, source: "gemini-browser" } : null;
  }

  async function requestPeerChatReply(threadId, thread, message) {
    if (CRISIS_RE.test(message)) {
      return localContextualPeerReply("Crisis Support Notice", thread, message);
    }

    try {
      const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 5000) : null;
      const res = await fetch("/api/peer-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl ? ctrl.signal : undefined,
        body: JSON.stringify({
          threadId,
          threadType: threadId.startsWith("g:") ? "group" : "dm",
          threadTitle: thread.title,
          peerName: threadId.startsWith("c:") ? thread.title : "",
          members: thread.members || [],
          userAlias: COMMUNITY.alias || "Willow",
          message,
          history: (thread.msgs || []).slice(-8)
        })
      });
      if (timer) clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        if (data && data.text) return data;
      }
    } catch { /* fallback below when hosted statically */ }

    const responder = pickPeerResponder(threadId, thread, message);
    try {
      const llm = await callBrowserGeminiPeer(responder, threadId, thread, message);
      if (llm) return llm;
    } catch { /* ignore invalid key or offline error */ }

    await new Promise(r => setTimeout(r, 600));
    return localContextualPeerReply(responder, thread, message);
  }

  function showPeerTyping(on, whoLabel = "Peer") {
    const log = $("#msgs");
    if (!log) return;
    const prev = $("#peer-typing");
    if (prev) prev.remove();
    if (!on) return;
    log.insertAdjacentHTML("beforeend", `
      <div class="msg" id="peer-typing">
        <span class="who"><span>${esc(whoLabel)}</span></span>
        <p class="peer-typing-bubble">
          <span class="typing-dots" aria-hidden="true"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></span>
          <span class="sub">typing…</span>
        </p>
      </div>`);
    log.scrollTop = log.scrollHeight;
  }

  function openPeerApiModal() {
    const current = getSessionGeminiKey();
    const dlg = $("#confirm");
    dlg.className = "align-left";
    dlg.innerHTML = `
      <button type="button" class="dlg-x" data-dlg="close" aria-label="Close settings">&times;</button>
      <h2 id="confirm-h">Interactive Peer Chat API Settings</h2>
      <p>Peer chats automatically call <code>POST /api/peer-chat</code> when running with <code>server.py</code>, and fall back to contextual responses on static hosting.</p>
      <p class="sub">Optional: Paste a Gemini API key for live AI peer responses in this browser session only (stored in <code>sessionStorage</code>, never uploaded to GitHub).</p>
      <form id="peer-api-form" style="margin-top:14px;display:grid;gap:10px">
        <label style="font-size:13px;font-weight:600">Optional Gemini API key (session only)
          <input id="peer-gemini-key" type="password" value="${esc(current)}" placeholder="AIza... (leave empty for built-in replies)" style="margin-top:4px" autocomplete="off">
        </label>
        <div class="row">
          <button type="button" class="btn" id="clear-peer-key">Clear key</button>
          <button type="submit" class="btn primary">Save API setting</button>
        </div>
      </form>`;
    dlg.showModal();
  }

  function openDirectMessage(peerName) {
    const cleanName = String(peerName || "").trim();
    if (!cleanName || cleanName === COMMUNITY.alias || cleanName === "You") return;
    const key = "c:" + cleanName;
    if (!COMMUNITY.threads[key]) {
      COMMUNITY.threads[key] = {
        title: cleanName,
        sub: "Private direct message · Anonymous alias chat",
        msgs: [{ who: "them", name: cleanName, text: `Hi ${COMMUNITY.alias}, feel free to send a private message anytime.` }]
      };
    }
    if (!COMMUNITY.connections.includes(cleanName)) {
      COMMUNITY.connections.push(cleanName);
    }
    state.comm.tab = "groups";
    state.comm.active = key;
    persist();
    renderCommunity();
    toast(`Opened private conversation with ${cleanName}`);
  }

  function renderCommunity() {
    const root = $("#view-community");
    const c = state.comm;
    const thread = COMMUNITY.threads[c.active] || COMMUNITY.threads["c:Cedar"];
    const isGroup = c.active.startsWith("g:");
    const hasSessionKey = Boolean(getSessionGeminiKey());
    COMMUNITY.alias = state.account.alias || "Willow";

    const discover = `
      <div class="suggest">
        ${COMMUNITY.suggestions.map(s => `
          <div class="card"><div class="who-row"><span class="dot">${s.name[0]}</span><div><strong>${esc(s.name)}</strong><div class="tag">${esc(s.interest)}</div></div></div>
          <div class="row two">
            <button type="button" class="btn ${c.requested.has(s.name) ? "" : "primary"}" data-req="${esc(s.name)}" ${c.requested.has(s.name) ? "disabled" : ""}>${c.requested.has(s.name) ? "Connected ✓" : "Connect"}</button>
            <button type="button" class="btn" data-dm="${esc(s.name)}">Message privately</button>
          </div></div>`).join("")}
      </div>`;

    const groupMembers = isGroup
      ? (thread.members || []).map(member => `
          <div class="member-row">
            <div class="conn-main"><span class="dot">${esc(member[0])}</span><strong>${esc(member)}</strong></div>
            <button type="button" class="btn sm" data-dm="${esc(member)}">Message privately</button>
          </div>`).join("")
      : `<div class="member-row">
           <div class="conn-main"><span class="dot">${esc(thread.title[0])}</span><div><strong>${esc(thread.title)}</strong><div class="sub">1-on-1 anonymous chat</div></div></div>
         </div>
         <p class="sub" style="margin-top:8px">Other members only see your alias (<strong>${esc(COMMUNITY.alias)}</strong>), never your real name or clinic.</p>
         <button type="button" class="btn sm" style="margin-top:10px;width:100%" data-go="account">Edit alias in Account</button>`;

    const starterChips = isGroup
      ? ["Share a small win", "Feeling stressed about exams", "Looking for a mindful pause"]
      : ["How has your week been?", "Nervous before my first therapy visit", "Trouble sleeping lately"];

    const conversation = `
      <div class="comm">
        <section class="card" aria-label="All conversations">
          <h2>Messages &amp; groups</h2>
          <div class="label-s">Direct messages (1-on-1)</div>
          ${COMMUNITY.connections.map(n => `
            <button type="button" class="conn" data-open="c:${esc(n)}" aria-current="${c.active === "c:" + n}">
              <span class="conn-main"><span class="dot">${esc(n[0])}</span>${esc(n)}</span>
              <span class="badge">DM</span>
            </button>`).join("")}
          <div class="label-s">Support groups</div>
          ${COMMUNITY.groups.map(n => `
            <button type="button" class="conn" data-open="g:${esc(n)}" aria-current="${c.active === "g:" + n}">
              <span class="conn-main"><span class="dot">${esc(n[0])}</span>${esc(n)}</span>
              <span class="badge fmt">Group</span>
            </button>`).join("")}
        </section>

        <section class="card chat" aria-label="Conversation with ${esc(thread.title)}">
          <div class="chat-head" style="justify-content:space-between">
            <div style="display:flex;align-items:center;gap:10px">
              <span class="dot">${esc(thread.title[0])}</span>
              <div><strong>${esc(thread.title)}</strong><small>${esc(thread.sub)}</small></div>
            </div>
            <span class="badge fmt">Live interactive replies</span>
          </div>
          <div class="msgs" id="msgs" aria-live="polite">
            ${thread.msgs.map(m => `
              <div class="msg ${m.who === "me" ? "me" : ""} ${m.crisis ? "crisis" : ""}">
                <span class="who">
                  <span>${esc(m.name)}</span>
                  ${isGroup && m.who !== "me" && !m.crisis ? `<button type="button" class="msg-dm-btn" data-dm="${esc(m.name)}">Message privately</button>` : ""}
                </span>
                <p>${esc(m.text)}</p>
              </div>`).join("")}
          </div>
          <div class="peer-prompts" aria-label="Conversation starters">
            <span class="sub">Try saying:</span>
            ${starterChips.map(prompt => `<button type="button" class="suggest-pill" data-peer-prompt="${esc(prompt)}">${esc(prompt)}</button>`).join("")}
          </div>
          <form class="composer" id="composer">
            <label class="sr" for="msg-input">Message ${esc(thread.title)}</label>
            <input id="msg-input" placeholder="Message ${esc(thread.title)} as ${esc(COMMUNITY.alias)}..." autocomplete="off">
            <button type="submit" class="btn dark">Send &rarr;</button>
          </form>
        </section>

        <section class="card" aria-label="Participants and details">
          <h2>${isGroup ? "Group members" : "Connection details"}</h2>
          ${isGroup ? `<p class="sub" style="margin-top:4px">${esc(thread.desc)}</p>` : ""}
          <div style="margin-top:10px">${groupMembers}</div>
        </section>
      </div>`;

    root.innerHTML = `
      <div class="book-top">
        <button type="button" class="back" data-go="find">&larr; Back to Find care</button>
        <p class="crumbs" style="margin:0"><a href="#find">Find care</a> / Peer connections</p>
      </div>
      <div class="crisis-banner">
        <span><strong>Need immediate crisis support?</strong> Peer chats are not emergency care. Call or text <strong>988</strong> (24/7 Suicide &amp; Crisis Lifeline) or text <strong>HOME to 741741</strong>.</span>
        <button type="button" class="btn danger sm" data-dlg="crisis-help">Crisis resources</button>
      </div>
      <div class="comm-top">
        <div>
          <h1>Groups &amp; messages</h1>
          <p class="sub">Send a message in any group or 1-on-1 chat—peers respond interactively to what you share.</p>
        </div>
        <div class="alias"><span class="dot">${esc(COMMUNITY.alias[0] || "W")}</span><div><strong>${esc(COMMUNITY.alias)}</strong><small>Your anonymous alias</small></div></div>
      </div>
      <div class="tabs" role="group" aria-label="Community sections">
        <button type="button" class="tab" data-tab="groups" aria-pressed="${c.tab === "groups"}">Groups &amp; messages</button>
        <button type="button" class="tab" data-tab="discover" aria-pressed="${c.tab === "discover"}">Discover peers</button>
        <span class="demo">
          ${hasSessionKey ? "AI Key active (session)" : "Peer Chat API active"}
          · <button type="button" class="text-link" id="peer-api-btn">API settings</button>
        </span>
      </div>
      ${c.tab === "discover" ? discover : conversation}`;

    const m = $("#msgs");
    if (m) m.scrollTop = m.scrollHeight;
  }

  function initCommunity() {
    const root = $("#view-community");
    root.addEventListener("click", e => {
      const c = state.comm;
      if (e.target.id === "peer-api-btn") return openPeerApiModal();
      const promptBtn = e.target.closest("[data-peer-prompt]");
      if (promptBtn) {
        const inp = $("#msg-input");
        if (inp) {
          inp.value = promptBtn.dataset.peerPrompt;
          inp.focus();
        }
        return;
      }
      const tab = e.target.closest("[data-tab]");
      if (tab) { c.tab = tab.dataset.tab; return renderCommunity(); }
      const open = e.target.closest("[data-open]");
      if (open) { c.active = open.dataset.open; return renderCommunity(); }
      const dm = e.target.closest("[data-dm]");
      if (dm) return openDirectMessage(dm.dataset.dm);
      const req = e.target.closest("[data-req]");
      if (req) {
        c.requested.add(req.dataset.req);
        if (!COMMUNITY.connections.includes(req.dataset.req)) COMMUNITY.connections.push(req.dataset.req);
        persist();
        toast(`Connected with ${req.dataset.req}`);
        renderCommunity();
      }
    });
    root.addEventListener("submit", async e => {
      if (e.target.id !== "composer") return;
      e.preventDefault();
      const input = $("#msg-input");
      const text = input.value.trim();
      if (!text) return;

      const targetId = state.comm.active;
      const thread = COMMUNITY.threads[targetId];
      if (!thread) return;

      thread.msgs.push({ who: "me", name: "You", text });
      persist();
      renderCommunity();
      const afterInp = $("#msg-input");
      if (afterInp) afterInp.focus();

      const typingWho = targetId.startsWith("g:") ? "Group member" : thread.title;
      showPeerTyping(true, typingWho);

      const reply = await requestPeerChatReply(targetId, thread, text);
      showPeerTyping(false);

      thread.msgs.push({
        who: "them",
        name: reply.responder || typingWho,
        text: reply.text,
        crisis: Boolean(reply.crisis)
      });
      persist();

      if (!$("#view-community").hidden && state.comm.tab === "groups" && state.comm.active === targetId) {
        renderCommunity();
        const refocus = $("#msg-input");
        if (refocus) refocus.focus();
      }
    });
  }

  /* =========================================================
     SCREEN 4: RESOURCES
     ========================================================= */
  function filteredResources() {
    const words = extractKeywords(state.res.query);
    return RESOURCES.filter(r => {
      if (state.res.savedOnly && !state.res.saved.has(r.id)) return false;
      if (state.res.cat !== "All" && r.cat !== state.res.cat) return false;
      if (words.length) {
        const hay = `${r.title} ${r.cat} ${r.summary} ${r.steps.join(" ")}`.toLowerCase();
        if (!words.every(w => hay.includes(w))) return false;
      }
      return true;
    });
  }

  function renderResources() {
    const root = $("#view-resources");
    const list = filteredResources();
    const rState = state.res;

    root.innerHTML = `
      <div class="book-top">
        <button type="button" class="back" data-go="find">&larr; Back to Find care</button>
        <p class="crumbs" style="margin:0"><a href="#find">Find care</a> / Resources</p>
      </div>
      <div class="comm-top">
        <div>
          <h1 class="page-title">Mental health resources &amp; guides</h1>
          <p class="sub">Self-guided exercises, first-visit preparation, and educational insurance cost guides.</p>
        </div>
        <button type="button" class="btn" data-res-act="toggle-saved" aria-pressed="${rState.savedOnly}">
          Saved guides (${rState.saved.size})
        </button>
      </div>

      <div class="layout" style="margin-top:16px">
        <div class="col-main">
          <form class="card search-card" id="res-search-form" role="search">
            <div class="search-row">
              <label class="sr" for="res-q">Search guides and exercises</label>
              <div class="field">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
                <input id="res-q" type="search" value="${esc(rState.query)}" placeholder="Search guides using your own words (e.g. calming anxiety, copay, sleep)..." autocomplete="off">
              </div>
              <button class="btn primary" type="submit">Search</button>
            </div>
          </form>

          <div class="card filters-panel">
            <div class="chips" role="group" aria-label="Resource categories">
              ${RESOURCE_CATS.map(c => `<button type="button" class="chip" data-res-cat="${esc(c)}" aria-pressed="${rState.cat === c}">${esc(c)}</button>`).join("")}
            </div>
            <p class="count">${plural(list.length, "guide")} shown</p>
          </div>

          <div class="plist">
            ${list.length ? list.map(r => {
              const isOpen = rState.open.has(r.id);
              const isSaved = rState.saved.has(r.id);
              return `
                <article class="card res-card">
                  <div class="p-head">
                    <div>
                      <span class="badge fmt">${esc(r.cat)}</span>
                      <h3 style="margin-top:6px">${esc(r.title)}</h3>
                    </div>
                    <span class="badge">${ICON.clock} ${esc(r.readTime)}</span>
                  </div>
                  <p class="bio">${esc(r.summary)}</p>
                  ${isOpen ? `
                    <div class="profile" style="margin-top:12px">
                      <strong>Key takeaways &amp; steps:</strong>
                      <ol class="res-steps">
                        ${r.steps.map(s => `<li>${esc(s)}</li>`).join("")}
                      </ol>
                    </div>` : ""}
                  <div class="p-foot">
                    <span class="sub">Educational guide · Not insurance settings (<a href="#account" class="text-link">manage coverage in Account</a>)</span>
                    <div class="p-actions">
                      <button type="button" class="btn sm" data-res-save="${r.id}" aria-pressed="${isSaved}">${isSaved ? "Saved ✓" : "Bookmark"}</button>
                      <button type="button" class="btn primary sm" data-res-open="${r.id}" aria-expanded="${isOpen}">${isOpen ? "Close guide" : "Read guide"}</button>
                    </div>
                  </div>
                </article>`;
            }).join("") : `
              <div class="card empty">
                <h2>No matching guides found</h2>
                <p class="sub">Try switching category to All or using fewer keywords.</p>
                <button type="button" class="btn primary" data-res-act="reset">Reset filters</button>
              </div>`}
          </div>
        </div>

        <aside class="col-side" aria-label="Immediate support and tools">
          <section class="card side crisis-card">
            <h2>Immediate crisis support</h2>
            <p class="sub" style="margin-top:4px">Free, confidential 24/7 support if you or someone you know is in crisis.</p>
            <div class="crisis-list">
              <div><strong>988 Suicide &amp; Crisis Lifeline</strong><small>Call or text 988 (Available 24/7)</small></div>
              <div><strong>Crisis Text Line</strong><small>Text HOME to 741741</small></div>
              <div><strong>Emergency Services</strong><small>Call 911 or visit the nearest emergency room</small></div>
            </div>
          </section>

          <section class="card side">
            <h2>Ready to schedule?</h2>
            <p class="sub" style="margin-top:4px">Find in-network clinics or explore anonymous peer connections.</p>
            <div class="row two">
              <button type="button" class="btn primary" data-go="find">Find care</button>
              <button type="button" class="btn" data-go="community">Peer groups</button>
            </div>
          </section>
        </aside>
      </div>`;
  }

  function initResources() {
    const root = $("#view-resources");
    root.addEventListener("click", e => {
      const cat = e.target.closest("[data-res-cat]");
      if (cat) { state.res.cat = cat.dataset.resCat; return renderResources(); }
      const open = e.target.closest("[data-res-open]");
      if (open) {
        const id = open.dataset.resOpen;
        state.res.open.has(id) ? state.res.open.delete(id) : state.res.open.add(id);
        return renderResources();
      }
      const save = e.target.closest("[data-res-save]");
      if (save) {
        const id = save.dataset.resSave;
        state.res.saved.has(id) ? state.res.saved.delete(id) : state.res.saved.add(id);
        persist();
        toast(state.res.saved.has(id) ? "Guide bookmarked" : "Removed from bookmarks");
        return renderResources();
      }
      const act = e.target.closest("[data-res-act]");
      if (act) {
        if (act.dataset.resAct === "toggle-saved") state.res.savedOnly = !state.res.savedOnly;
        if (act.dataset.resAct === "reset") { state.res.query = ""; state.res.cat = "All"; state.res.savedOnly = false; }
        return renderResources();
      }
    });

    root.addEventListener("submit", e => {
      if (e.target.id !== "res-search-form") return;
      e.preventDefault();
      state.res.query = $("#res-q").value;
      renderResources();
    });

    root.addEventListener("input", e => {
      if (e.target.id !== "res-q") return;
      state.res.query = e.target.value;
      const cursor = e.target.selectionStart;
      renderResources();
      const input = $("#res-q");
      if (input) { input.focus(); input.setSelectionRange(cursor, cursor); }
    });
  }

  /* =========================================================
     SCREEN 5: SUPPORT (Searchable FAQs + Unified Phone Number)
     ========================================================= */
  function filteredFaqs() {
    const words = extractKeywords(state.sup.faqQuery);
    if (!words.length) return FAQS;
    return FAQS.filter(f => {
      const hay = `${f.cat} ${f.q} ${f.a}`.toLowerCase();
      return words.every(w => hay.includes(w));
    });
  }

  function renderSupport() {
    const root = $("#view-support");
    const sState = state.sup;
    const faqList = filteredFaqs();
    const allOpen = faqList.length > 0 && faqList.every(f => sState.openFaq.has(f.id));

    root.innerHTML = `
      <div class="book-top">
        <button type="button" class="back" data-go="find">&larr; Back to Find care</button>
        <p class="crumbs" style="margin:0"><a href="#find">Find care</a> / Support</p>
      </div>
      <div class="comm-top">
        <div>
          <h1 class="page-title">Help &amp; support center</h1>
          <p class="sub">Search answers to common questions, message our 24/7 assistant, or request a callback at <strong>${SUPPORT_PHONE}</strong>.</p>
        </div>
        <div class="row" style="margin-top:0">
          <button type="button" class="btn" data-dlg="open-support">Live chat (24/7 bot)</button>
          <button type="button" class="btn dark" data-dlg="call-support">Call / Request callback</button>
        </div>
      </div>

      <div class="layout" style="margin-top:16px">
        <div class="col-main">
          <section class="card">
            <div class="p-head">
              <div>
                <h2>Frequently asked questions</h2>
                <p class="sub">Search by keyword or click any question to expand.</p>
              </div>
              <button type="button" class="btn sm" id="faq-toggle-all">${allOpen ? "Collapse all" : "Expand all"}</button>
            </div>
            <div class="faq-toolbar">
              <div class="field">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
                <label class="sr" for="sup-faq-q">Search FAQs and help guides</label>
                <input id="sup-faq-q" type="search" value="${esc(sState.faqQuery)}" placeholder="Search FAQs (e.g. cancel, insurance, couples, fee)..." autocomplete="off">
              </div>
            </div>
            <div class="faq-list">
              ${faqList.length ? faqList.map(f => {
                const open = sState.openFaq.has(f.id);
                return `
                  <div class="faq-item">
                    <button type="button" class="faq-q" data-faq="${f.id}" aria-expanded="${open}">
                      <span><span class="badge" style="margin-right:6px">${esc(f.cat)}</span>${esc(f.q)}</span>
                      <span>${open ? "−" : "+"}</span>
                    </button>
                    ${open ? `<p class="faq-a">${esc(f.a)}</p>` : ""}
                  </div>`;
              }).join("") : `<p class="sub" style="padding:12px 0">No FAQ answers matched &ldquo;${esc(sState.faqQuery)}&rdquo;. Try submitting a request below or opening Live chat.</p>`}
            </div>
          </section>

          <form class="card insurance" id="support-form" novalidate>
            <h2>Submit a support request</h2>
            <p class="sub">Need help with billing, insurance verification, or rescheduling? Fields marked <span class="req">*</span> are required.</p>
            <div id="sup-error-summary" class="error-summary" hidden></div>
            <div class="ins-grid">
              <label><span>Topic <span class="req">*</span></span>
                <select id="sup-topic" class="full-select">
                  <option value="Insurance & Billing">Insurance &amp; Billing</option>
                  <option value="Scheduling & Visits">Scheduling &amp; Visits</option>
                  <option value="Provider Matching">Provider Matching</option>
                  <option value="Peer Community">Peer Community</option>
                  <option value="Technical Issue">Technical Issue</option>
                </select>
              </label>
              <label><span>Your email <span class="req">*</span></span>
                <input id="sup-email" type="email" value="${esc(state.account.email)}" placeholder="you@example.com">
                <span class="field-error" id="err-sup-email"></span>
              </label>
            </div>
            <label class="block-label"><span>How can we help? <span class="req">*</span></span>
              <textarea id="sup-msg" rows="3" placeholder="Describe your question or issue..."></textarea>
              <span class="field-error" id="err-sup-msg"></span>
            </label>
            <div class="row">
              <button type="submit" class="btn primary">Send request</button>
            </div>
          </form>
        </div>

        <aside class="col-side" aria-label="Support status and tickets">
          <section class="card side">
            <h2>Support hours &amp; phone line</h2>
            <p class="sub" style="margin-top:4px">Automated chat: Available 24/7<br>Care coordinators: Mon&ndash;Fri, 8:00 AM &ndash; 8:00 PM CST<br>Ticket replies: Within 1 business day</p>
            <p class="note">Verified phone support: <strong>${SUPPORT_PHONE}</strong></p>
          </section>

          <section class="card side">
            <h2>Submitted support requests (${sState.tickets.length})</h2>
            ${sState.tickets.length ? `
              <div class="visit-list">
                ${sState.tickets.map(t => `
                  <div class="visit">
                    <div>
                      <strong>#${t.id} · ${esc(t.topic)}</strong>
                      <small>${esc(t.text)}</small>
                      <small style="color:var(--green-dark);font-weight:600">${esc(t.status)} · ${esc(t.date)}</small>
                    </div>
                    <div class="visit-actions">
                      <button type="button" class="btn sm" data-del-ticket="${t.id}">Resolve</button>
                    </div>
                  </div>`).join("")}
              </div>`
            : `<p class="sub" style="margin-top:6px">No open support requests.</p>`}
          </section>
        </aside>
      </div>`;
  }

  function initSupport() {
    const root = $("#view-support");
    root.addEventListener("click", e => {
      if (e.target.id === "faq-toggle-all") {
        const list = filteredFaqs();
        const allOpen = list.every(f => state.sup.openFaq.has(f.id));
        if (allOpen) state.sup.openFaq.clear();
        else list.forEach(f => state.sup.openFaq.add(f.id));
        return renderSupport();
      }
      const faq = e.target.closest("[data-faq]");
      if (faq) {
        const id = faq.dataset.faq;
        state.sup.openFaq.has(id) ? state.sup.openFaq.delete(id) : state.sup.openFaq.add(id);
        return renderSupport();
      }
      const del = e.target.closest("[data-del-ticket]");
      if (del) return openResolveTicketModal(del.dataset.delTicket);
    });

    root.addEventListener("input", e => {
      if (e.target.id === "sup-faq-q") {
        state.sup.faqQuery = e.target.value;
        const cursor = e.target.selectionStart;
        renderSupport();
        const inp = $("#sup-faq-q");
        if (inp) { inp.focus(); inp.setSelectionRange(cursor, cursor); }
      }
    });

    root.addEventListener("submit", e => {
      if (e.target.id !== "support-form") return;
      e.preventDefault();
      const emailErr = validateEmailValue($("#sup-email").value);
      const msgVal = $("#sup-msg").value.trim();
      const msgErr = msgVal.length < 5 ? "Please describe your question (at least 5 characters)." : "";

      $("#err-sup-email").textContent = emailErr;
      $("#err-sup-msg").textContent = msgErr;
      $("#sup-email").classList.toggle("input-invalid", Boolean(emailErr));
      $("#sup-msg").classList.toggle("input-invalid", Boolean(msgErr));

      const errs = [emailErr, msgErr].filter(Boolean);
      const sum = $("#sup-error-summary");
      if (errs.length) {
        sum.hidden = false;
        sum.innerHTML = `<strong>Please fix the following before sending:</strong><ul>${errs.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
        return;
      }
      sum.hidden = true;
      const topic = $("#sup-topic").value;
      const ticketId = Math.floor(1000 + Math.random() * 9000);
      state.sup.tickets.unshift({ id: ticketId, topic, text: msgVal, status: "Open", date: longDay(new Date()) });
      persist();
      renderSupport();
      toast(`Support ticket #${ticketId} submitted`);
    });
  }

  /* =========================================================
     SCREEN 6: ACCOUNT (Validation, Multi-Contacts, Synced Card, History)
     ========================================================= */
  function collectAccountValidation(root) {
    const val = id => { const el = $(id, root); return el ? el.value : ""; };
    const errors = {};
    const name = val("#acc-name").trim();
    const alias = val("#acc-alias").trim();
    const dob = val("#acc-dob");
    const email = val("#acc-email").trim();
    const phone = val("#acc-phone").trim();

    if (!name) errors["acc-name"] = "Full legal name is required.";
    if (!alias) errors["acc-alias"] = "Community alias is required.";
    const dobErr = validateDobValue(dob);
    if (dobErr) errors["acc-dob"] = dobErr;
    const emailErr = validateEmailValue(email);
    if (emailErr) errors["acc-email"] = emailErr;
    const phoneErr = validatePhoneValue(phone, false);
    if (phoneErr) errors["acc-phone"] = phoneErr;

    const contacts = state.account.emergencyContacts || [];
    contacts.forEach((_, idx) => {
      const cName = val(`#acc-em-name-${idx}`).trim();
      const cRel = val(`#acc-em-rel-${idx}`).trim();
      const cPhone = val(`#acc-em-phone-${idx}`).trim();
      if ((cName || cRel || cPhone) && !cName) {
        errors[`acc-em-name-${idx}`] = `Emergency contact #${idx + 1}: Name is required.`;
      }
      const cpErr = validatePhoneValue(cPhone, Boolean(cName));
      if (cpErr) errors[`acc-em-phone-${idx}`] = `Emergency contact #${idx + 1}: ${cpErr}`;
    });

    return errors;
  }

  function applyAccountValidationUI(root, errors) {
    state.accountErrors = errors;
    root.querySelectorAll(".field-error[data-err-for]").forEach(el => {
      const k = el.dataset.errFor;
      el.textContent = errors[k] || "";
    });
    root.querySelectorAll(".input-invalid").forEach(el => el.classList.remove("input-invalid"));
    Object.keys(errors).forEach(k => {
      const inp = $(`#${k}`, root);
      if (inp) inp.classList.add("input-invalid");
    });

    const summary = $("#acc-error-summary", root);
    const list = Object.values(errors);
    if (summary) {
      if (list.length) {
        summary.hidden = false;
        summary.innerHTML = `<strong>Please fix ${plural(list.length, "highlighted field")}:</strong><ul>${list.map(m => `<li>${esc(m)}</li>`).join("")}</ul>`;
      } else {
        summary.hidden = true;
        summary.innerHTML = "";
      }
    }
  }

  function readAccountFormIntoState({ formatPhones = false } = {}) {
    const root = $("#view-account");
    if (!root || root.hidden) return false;
    const val = id => { const el = $(id, root); return el ? el.value : ""; };
    const chk = id => { const el = $(id, root); return el ? el.checked : false; };

    const errors = collectAccountValidation(root);
    applyAccountValidationUI(root, errors);
    const valid = Object.keys(errors).length === 0;

    state.account.name = val("#acc-name").trim() || state.account.name;
    state.account.pronouns = val("#acc-pronouns").trim();
    if (!errors["acc-dob"]) state.account.dob = val("#acc-dob");
    if (!errors["acc-email"]) state.account.email = val("#acc-email").trim();
    if (!errors["acc-phone"]) {
      const formatted = formatPhones ? formatPhoneUS(val("#acc-phone")) : val("#acc-phone").trim();
      state.account.phone = formatted;
      if (formatPhones && $("#acc-phone", root)) $("#acc-phone", root).value = formatted;
    }
    if (!errors["acc-alias"]) {
      state.account.alias = val("#acc-alias").trim();
      COMMUNITY.alias = state.account.alias;
    }

    state.location = val("#acc-loc").trim();
    state.insurance = val("#acc-ins").trim();
    state.account.memberId = val("#acc-member").trim();
    state.account.groupNumber = val("#acc-group").trim();
    state.account.preferredFormat = val("#acc-format");
    state.optedIn = val("#acc-optin") === "true";

    state.account.emergencyContacts = (state.account.emergencyContacts || []).map((orig, idx) => {
      const n = val(`#acc-em-name-${idx}`).trim();
      const r = val(`#acc-em-rel-${idx}`).trim();
      const pRaw = val(`#acc-em-phone-${idx}`).trim();
      const pClean = !errors[`acc-em-phone-${idx}`] && formatPhones ? formatPhoneUS(pRaw) : pRaw;
      return { name: n, relation: r, phone: pClean };
    });

    state.account.careGoals = val("#acc-goals").trim();
    state.account.remindersEmail = chk("#acc-rem-email");
    state.account.remindersSms = chk("#acc-rem-sms");

    if ($("#ins-input")) $("#ins-input").value = state.insurance;
    if ($("#loc-input")) $("#loc-input").value = state.location;

    persist();
    renderAuthButton();
    return valid;
  }

  function renderAccountSidebar(sortedUpcoming, uniqueProvidersVisited) {
    const acc = state.account;
    const hasIns = Boolean(state.insurance && state.insurance !== "Self-pay");
    const isSelfPay = state.insurance === "Self-pay";

    const cardBadge = hasIns ? `<span class="badge fmt">On file</span>`
      : isSelfPay ? `<span class="badge accent">Self-pay</span>`
      : `<span class="badge warn-badge">Not set</span>`;
    const cardTitle = hasIns ? state.insurance : isSelfPay ? "Self-pay (no insurance)" : "No insurance on file";
    const cardMember = hasIns ? (acc.memberId || "—") : "—";
    const cardGroup = hasIns ? (acc.groupNumber || "—") : "—";

    return `
      <aside class="col-side" aria-label="Account summary and upcoming visits">
        <section class="card side">
          <h2>Digital insurance card</h2>
          <div class="ins-card-preview ${!state.insurance ? "is-unset" : ""}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <strong>${esc(cardTitle)}</strong>
              ${cardBadge}
            </div>
            <div class="ins-card-meta">
              <div><small>MEMBER</small><strong>${esc(acc.name)}</strong></div>
              <div><small>MEMBER ID</small><strong>${esc(cardMember)}</strong></div>
              <div><small>GROUP NO.</small><strong>${esc(cardGroup)}</strong></div>
              <div><small>LOCATION</small><strong>${esc(state.location || "—")}</strong></div>
            </div>
          </div>
        </section>

        <section class="card side visits-prominent" id="acc-upcoming">
          <h2>Upcoming appointments (${sortedUpcoming.length})</h2>
          ${sortedUpcoming.length ? `
            <div class="visit-list">
              ${sortedUpcoming.map(v => {
                const p = byId(v.providerId);
                const ready = canMarkAttended(v);
                return `
                  <div class="visit">
                    <div>
                      <strong>${esc(p ? p.name : "Clinic")}</strong>
                      <small>${v.clinicianName ? `${esc(v.clinicianName)} · ` : ""}${esc(v.sessionKind || "")}</small>
                      <small>${longDay(fromIso(v.date))} at ${v.time} (${v.type === "video" ? "Video" : "In person"})</small>
                    </div>
                    <div class="visit-actions">
                      <button type="button" class="btn sm" data-acc-resched="${v.id}">Reschedule</button>
                      <button type="button" class="btn sm" data-acc-complete="${v.id}" ${ready ? "" : `disabled title="Available after scheduled visit time"`}>Mark attended</button>
                      <button type="button" class="btn sm danger" data-acc-cancel="${v.id}">Cancel</button>
                    </div>
                  </div>`;
              }).join("")}
            </div>`
          : `<p class="sub" style="margin-top:6px">No upcoming visits scheduled.</p>`}
        </section>

        <section class="card side" id="acc-summary">
          <h2>My care summary</h2>
          <div class="visit-list">
            <div class="visit stat-row"><span>Completed visits</span><strong>${state.pastVisits.filter(v => v.status !== "Cancelled").length}</strong></div>
            <div class="visit stat-row"><span>Cancelled visits</span><strong>${state.pastVisits.filter(v => v.status === "Cancelled").length}</strong></div>
            <div class="visit stat-row"><span>Clinics visited</span><strong>${uniqueProvidersVisited}</strong></div>
            <div class="visit stat-row"><span>Upcoming appointments</span><strong>${state.visits.length}</strong></div>
            <div class="visit stat-row"><span>Saved therapists</span><strong>${state.saved.size}</strong></div>
            <div class="visit stat-row"><span>Bookmarked guides</span><strong>${state.res.saved.size}</strong></div>
            <div class="visit stat-row"><span>Submitted support requests</span><strong>${state.sup.tickets.length}</strong></div>
          </div>
        </section>
      </aside>`;
  }

  function renderAccount() {
    const root = $("#view-account");
    const acc = state.account;
    const initials = acc.name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0].toUpperCase()).join("") || "AR";
    const sortedUpcoming = [...state.visits].sort((a, b) =>
      (a.date + String(SLOTS.indexOf(a.time)).padStart(2, "0")).localeCompare(b.date + String(SLOTS.indexOf(b.time)).padStart(2, "0")));
    const sortedPast = [...state.pastVisits].sort((a, b) => b.date.localeCompare(a.date));
    const filteredPast = sortedPast.filter(v => state.historyFilter === "All" || (v.status || "Completed") === state.historyFilter);
    const uniqueProvidersVisited = new Set(state.pastVisits.filter(v => v.status !== "Cancelled").map(v => v.providerId)).size;

    root.innerHTML = `
      <div class="book-top">
        <button type="button" class="back" data-go="find">&larr; Back to Find care</button>
        <p class="crumbs" style="margin:0"><a href="#find">Find care</a> / Account</p>
      </div>

      ${!state.signedIn ? `<div class="crisis-banner">
        <span><strong>You are browsing in guest mode.</strong> Sign back in to sync changes under your patient profile.</span>
        <button type="button" class="btn primary sm" data-acc-act="toggle-signin">Sign in as ${esc(acc.name)}</button>
      </div>` : ""}

      <div class="comm-top">
        <div class="who-row">
          <div class="avatar" style="width:52px;height:52px;font-size:16px">${esc(initials)}</div>
          <div>
            <h1 class="page-title">${esc(acc.name)} ${acc.pronouns ? `<span class="badge">${esc(acc.pronouns)}</span>` : ""}</h1>
            <p class="sub">${esc(acc.email)} · ${esc(acc.phone || "No phone on file")} · Alias: <strong>${esc(acc.alias)}</strong></p>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="badge ${state.accountDirty ? "fmt" : ""}" id="acc-save-indicator">${esc(state.accountSaveStatus)}</span>
          <button type="button" class="btn sm" data-acc-act="toggle-signin">${state.signedIn ? "Sign out" : "Sign in"}</button>
        </div>
      </div>

      <div class="acc-jump-nav" aria-label="Account sections">
        <button type="button" class="btn sm" data-scroll-to="account-form">Profile &amp; Insurance</button>
        <button type="button" class="btn sm" data-scroll-to="acc-upcoming">Upcoming (${sortedUpcoming.length})</button>
        <button type="button" class="btn sm" data-scroll-to="visit-history">Visit History (${sortedPast.length})</button>
        <button type="button" class="btn sm" data-scroll-to="acc-summary">My Care Summary</button>
      </div>

      <div class="layout" style="margin-top:14px">
        <div class="col-main">
          <form class="card insurance" id="account-form" novalidate>
            <div class="p-head">
              <div>
                <h2>Personal information &amp; insurance details</h2>
                <p class="sub">Fields marked <span class="req">*</span> are required. Changes sync with Find Care filters.</p>
              </div>
            </div>

            <div id="acc-error-summary" class="error-summary" hidden></div>

            <div class="ins-grid">
              <label><span>Full legal name (private) <span class="req">*</span></span>
                <input id="acc-name" value="${esc(acc.name)}" required>
                <span class="field-error" data-err-for="acc-name"></span>
              </label>
              <label>Pronouns (optional)
                <input id="acc-pronouns" value="${esc(acc.pronouns)}" placeholder="e.g. she/her, he/him, they/them">
              </label>
              <label><span>Date of birth <span class="req">*</span></span>
                <input id="acc-dob" type="date" min="1900-01-01" max="${iso(today0())}" value="${esc(acc.dob)}" required>
                <span class="field-error" data-err-for="acc-dob"></span>
              </label>
              <label>Phone number (10 digits, e.g. (972) 555-0148)
                <input id="acc-phone" type="tel" inputmode="tel" value="${esc(acc.phone)}" placeholder="(972) 555-0148">
                <span class="field-error" data-err-for="acc-phone"></span>
              </label>
              <label><span>Email address <span class="req">*</span></span>
                <input id="acc-email" type="email" value="${esc(acc.email)}" required>
                <span class="field-error" data-err-for="acc-email"></span>
              </label>
              <label><span>Community alias (shown in peer groups) <span class="req">*</span></span>
                <input id="acc-alias" value="${esc(acc.alias)}" required>
                <span class="field-error" data-err-for="acc-alias"></span>
              </label>
            </div>

            <h3 class="sec-subhead">Insurance &amp; care preferences</h3>
            <div class="ins-grid">
              <label>Default insurance provider
                <select id="acc-ins" class="full-select">${insuranceOptions(state.insurance)}</select>
              </label>
              <label>Default location (city, state)
                <input id="acc-loc" value="${esc(state.location)}" placeholder="e.g. Richardson, TX">
              </label>
              <label>Subscriber / Member ID
                <input id="acc-member" value="${esc(acc.memberId)}" placeholder="e.g. BCBS-8849201">
              </label>
              <label>Group number
                <input id="acc-group" value="${esc(acc.groupNumber)}" placeholder="e.g. GRP-44210">
              </label>
              <label>Preferred visit format
                <select id="acc-format" class="full-select">
                  <option value="Either" ${acc.preferredFormat === "Either" ? "selected" : ""}>Either In-person or Video</option>
                  <option value="Video" ${acc.preferredFormat === "Video" ? "selected" : ""}>Video (Remote)</option>
                  <option value="In-person" ${acc.preferredFormat === "In-person" ? "selected" : ""}>In-person</option>
                </select>
              </label>
              <label>Peer connection visibility
                <select id="acc-optin" class="full-select">
                  <option value="true" ${state.optedIn ? "selected" : ""}>Opted in (visible via alias)</option>
                  <option value="false" ${!state.optedIn ? "selected" : ""}>Opted out</option>
                </select>
              </label>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;padding-top:14px;border-top:1px solid var(--line)">
              <h3 class="sec-subhead" style="margin:0;padding:0;border:0">Emergency contacts (${acc.emergencyContacts.length})</h3>
              <button type="button" class="btn sm" data-acc-act="add-em-contact">+ Add emergency contact</button>
            </div>
            <div id="em-contacts-list">
              ${acc.emergencyContacts.map((c, idx) => `
                <div class="em-contact-row">
                  <label style="font-size:12px;font-weight:600">Contact #${idx + 1} name
                    <input id="acc-em-name-${idx}" value="${esc(c.name)}" placeholder="Full name">
                    <span class="field-error" data-err-for="acc-em-name-${idx}"></span>
                  </label>
                  <label style="font-size:12px;font-weight:600">Relation
                    <input id="acc-em-rel-${idx}" value="${esc(c.relation)}" placeholder="e.g. Parent">
                  </label>
                  <label style="font-size:12px;font-weight:600">Phone (10 digits)
                    <input id="acc-em-phone-${idx}" type="tel" inputmode="tel" value="${esc(c.phone)}" placeholder="(555) 000-0000">
                    <span class="field-error" data-err-for="acc-em-phone-${idx}"></span>
                  </label>
                  ${acc.emergencyContacts.length > 1
                    ? `<button type="button" class="btn danger sm" style="margin-top:18px" data-remove-em="${idx}">Remove</button>`
                    : `<span></span>`}
                </div>`).join("")}
            </div>

            <label class="block-label">Personal therapy goals &amp; intake notes (optional)
              <textarea id="acc-goals" rows="2" placeholder="What would you like your provider to know before your session?">${esc(acc.careGoals)}</textarea>
            </label>

            <div class="chk-row">
              <label class="chk-label"><input type="checkbox" id="acc-rem-email" ${acc.remindersEmail ? "checked" : ""}> Email appointment reminders</label>
              <label class="chk-label"><input type="checkbox" id="acc-rem-sms" ${acc.remindersSms ? "checked" : ""}> SMS text reminders</label>
            </div>

            <div class="row">
              <button type="submit" class="btn primary">Save account settings</button>
              <button type="button" class="btn" data-acc-act="reset-demo">Reset demo data</button>
            </div>
          </form>

          <!-- Visit History -->
          <section class="card" id="visit-history" tabindex="-1">
            <div class="p-head">
              <div>
                <h2>Visit history (${sortedPast.length})</h2>
                <p class="sub">Review completed and cancelled appointments, edit notes, or log an outside session.</p>
              </div>
              <button type="button" class="btn primary" data-acc-act="toggle-log-form">
                ${state.showLogVisitForm ? "Cancel" : "+ Log a past visit"}
              </button>
            </div>

            <div class="chips" style="margin-top:12px" role="group" aria-label="Filter visit history">
              ${["All", "Completed", "Cancelled"].map(status => `
                <button type="button" class="chip" data-hist-filter="${status}" aria-pressed="${state.historyFilter === status}">${status}</button>`).join("")}
            </div>

            ${state.showLogVisitForm ? `
              <form id="log-visit-form" class="panel" style="margin-top:12px">
                <h3>Log a previous visit</h3>
                <div class="ins-grid">
                  <label><span>Clinic <span class="req">*</span></span>
                    <select id="log-provider" class="full-select" required>
                      ${PROVIDERS.map(p => `<option value="${p.id}">${esc(p.name)} (${esc(p.city)})</option>`).join("")}
                    </select>
                  </label>
                  <label><span>Visit date <span class="req">*</span></span>
                    <input id="log-date" type="date" value="${iso(addDays(today0(), -7))}" max="${iso(today0())}" required>
                  </label>
                  <label>Time
                    <select id="log-time" class="full-select">
                      ${SLOTS.map(s => `<option value="${s}">${s}</option>`).join("")}
                    </select>
                  </label>
                  <label>Visit format &amp; session type
                    <div style="display:grid;grid-template-columns:110px 1fr;gap:8px">
                      <select id="log-type" class="full-select">
                        <option value="video">Video</option>
                        <option value="person">In person</option>
                      </select>
                      <input id="log-kind" value="Individual Therapy (50 min)" placeholder="Session type">
                    </div>
                  </label>
                </div>
                <label class="block-label">Session reflections / key takeaways
                  <textarea id="log-notes" rows="2" placeholder="What did you work on or want to remember from this visit?"></textarea>
                </label>
                <div class="row">
                  <button type="submit" class="btn primary">Add to visit history</button>
                </div>
              </form>` : ""}

            <div class="plist" style="margin-top:14px">
              ${filteredPast.length ? filteredPast.map(v => {
                const p = byId(v.providerId);
                const status = v.status || "Completed";
                const isCancelled = status === "Cancelled";
                const isEditing = String(state.editingNoteId) === String(v.id);
                return `
                  <article class="card past-visit-card ${isCancelled ? "is-cancelled" : ""}">
                    <div class="p-head">
                      <div class="who-row">
                        <span class="mini-avatar">${esc(p ? p.initials : "PR")}</span>
                        <div>
                          <h3>${esc(p ? p.name : "Clinic")}</h3>
                          <span class="sub">${v.clinicianName ? `${esc(v.clinicianName)} · ` : ""}${esc(v.sessionKind || "Therapy Session")} · ${v.type === "video" ? "Video visit" : `In person (${p ? esc(p.city) : ""})`}</span>
                        </div>
                      </div>
                      <div class="badges">
                        <span class="badge ${isCancelled ? "cancelled-badge" : "fmt"}">${esc(status)}</span>
                        <span class="badge">${fullDate(fromIso(v.date))} · ${esc(v.time)}</span>
                      </div>
                    </div>

                    ${isEditing ? `
                      <div class="profile" style="margin-top:10px">
                        <label style="font-weight:600;font-size:12.5px">Edit your session notes:
                          <textarea id="edit-note-${v.id}" rows="2" style="margin-top:4px">${esc(v.notes)}</textarea>
                        </label>
                        <div class="row" style="margin-top:8px">
                          <button type="button" class="btn primary sm" data-save-note="${v.id}">Save note</button>
                          <button type="button" class="btn sm" data-cancel-note="${v.id}">Cancel</button>
                        </div>
                      </div>`
                    : `<div class="profile" style="margin-top:10px">
                        <p><strong>${isCancelled ? "Details" : "Session notes"}:</strong> ${esc(v.notes || "No notes recorded for this visit.")}</p>
                      </div>`}

                    <div class="p-foot">
                      <span class="sub">Saved in your visit history</span>
                      <div class="p-actions">
                        <button type="button" class="btn sm" data-edit-note="${v.id}">${isEditing ? "Editing..." : "Edit notes"}</button>
                        <button type="button" class="btn sm danger" data-del-past="${v.id}">Remove</button>
                        ${p ? `<button type="button" class="btn primary sm" data-rebook="${p.id}">Book again</button>` : ""}
                      </div>
                    </div>
                  </article>`;
              }).join("") : `
                <div class="empty">
                  <p class="sub">No ${state.historyFilter === "All" ? "" : state.historyFilter.toLowerCase() + " "}visits in your history yet.</p>
                </div>`}
            </div>
          </section>
        </div>

        ${renderAccountSidebar(sortedUpcoming, uniqueProvidersVisited)}
      </div>`;

    applyAccountValidationUI(root, state.accountErrors || {});
  }

  function initAccount() {
    const root = $("#view-account");

    root.addEventListener("input", e => {
      if (!e.target.closest("#account-form")) return;
      state.accountDirty = true;
      const valid = readAccountFormIntoState();
      state.accountSaveStatus = valid ? "Saved just now ✓" : "Fix highlighted fields";
      const ind = $("#acc-save-indicator");
      if (ind) {
        ind.textContent = state.accountSaveStatus;
        ind.className = `badge ${valid ? "fmt" : "cancelled-badge"}`;
      }
      const aside = root.querySelector("aside");
      if (aside) {
        const sortedUpcoming = [...state.visits].sort((a, b) =>
          (a.date + String(SLOTS.indexOf(a.time)).padStart(2, "0")).localeCompare(b.date + String(SLOTS.indexOf(b.time)).padStart(2, "0")));
        const uniqueProvidersVisited = new Set(state.pastVisits.filter(v => v.status !== "Cancelled").map(v => v.providerId)).size;
        aside.outerHTML = renderAccountSidebar(sortedUpcoming, uniqueProvidersVisited);
      }
    });

    root.addEventListener("submit", e => {
      if (e.target.id === "account-form") {
        e.preventDefault();
        state.accountDirty = true;
        const valid = readAccountFormIntoState({ formatPhones: true });
        if (!valid) {
          state.accountSaveStatus = "Please fix highlighted fields";
          toast("Please fix the highlighted fields in your profile.");
          return;
        }
        state.accountSaveStatus = "Saved just now ✓";
        renderAccount();
        toast("Account settings & insurance profile saved");
      }
      if (e.target.id === "log-visit-form") {
        e.preventDefault();
        const providerId = $("#log-provider").value;
        const date = $("#log-date").value || iso(today0());
        if (date > iso(today0())) {
          toast("Logged past visits must be today or earlier.");
          return;
        }
        const time = $("#log-time").value;
        const type = $("#log-type").value;
        const sessionKind = $("#log-kind").value.trim() || "Individual Therapy (50 min)";
        const notes = $("#log-notes").value.trim() || "Completed session.";

        state.pastVisits.unshift({
          id: Date.now(), providerId, date, time, type, sessionKind, status: "Completed", notes
        });
        state.showLogVisitForm = false;
        persist();
        renderAccount();
        toast("Previous visit added to your history");
      }
    });

    root.addEventListener("click", e => {
      const scrollBtn = e.target.closest("[data-scroll-to]");
      if (scrollBtn) {
        const target = $(`#${scrollBtn.dataset.scrollTo}`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          target.classList.remove("flash-section");
          void target.offsetWidth;
          target.classList.add("flash-section");
        }
        return;
      }

      const hf = e.target.closest("[data-hist-filter]");
      if (hf) { state.historyFilter = hf.dataset.histFilter; return renderAccount(); }

      const remEm = e.target.closest("[data-remove-em]");
      if (remEm) {
        const idx = Number(remEm.dataset.removeEm);
        state.account.emergencyContacts.splice(idx, 1);
        state.accountErrors = {};
        persist();
        renderAccount();
        toast("Emergency contact removed");
        return;
      }

      const act = e.target.closest("[data-acc-act]");
      if (act) {
        if (act.dataset.accAct === "toggle-signin") {
          state.signedIn = !state.signedIn;
          persist();
          renderAuthButton();
          renderAccount();
          toast(state.signedIn ? `Signed in as ${state.account.name}` : "Signed out to guest mode");
          return;
        }
        if (act.dataset.accAct === "add-em-contact") {
          state.account.emergencyContacts.push({ name: "", relation: "", phone: "" });
          state.accountDirty = true;
          renderAccount();
          return;
        }
        if (act.dataset.accAct === "toggle-log-form") {
          state.showLogVisitForm = !state.showLogVisitForm;
          return renderAccount();
        }
        if (act.dataset.accAct === "reset-demo") {
          localStorage.removeItem("mc-state");
          state.account = normalizeAccount(DEFAULT_ACCOUNT);
          state.pastVisits = DEFAULT_PAST_VISITS.map(v => ({ ...v }));
          state.visits = [];
          state.saved = new Set(["marcus"]);
          state.res.saved = new Set(["r1"]);
          state.sup.tickets = [];
          state.insurance = "";
          state.location = "Richardson, TX";
          state.includeOnline = true;
          state.accountErrors = {};
          state.accountDirty = false;
          state.accountSaveStatus = "Demo data restored";
          COMMUNITY.threads = JSON.parse(JSON.stringify(DEFAULT_COMMUNITY_THREADS));
          COMMUNITY.connections = [...DEFAULT_COMMUNITY_CONNECTIONS];
          COMMUNITY.alias = state.account.alias;
          persist();
          renderAuthButton();
          renderAccount();
          toast("Demo data restored to defaults");
          return;
        }
      }

      const rebook = e.target.closest("[data-rebook]");
      if (rebook) return startBooking(rebook.dataset.rebook);
      const editBtn = e.target.closest("[data-edit-note]");
      if (editBtn) { state.editingNoteId = editBtn.dataset.editNote; return renderAccount(); }
      const cancelNote = e.target.closest("[data-cancel-note]");
      if (cancelNote) { state.editingNoteId = null; return renderAccount(); }
      const saveNote = e.target.closest("[data-save-note]");
      if (saveNote) {
        const id = saveNote.dataset.saveNote;
        const textarea = $(`#edit-note-${id}`);
        const visit = state.pastVisits.find(v => String(v.id) === String(id));
        if (visit && textarea) {
          visit.notes = textarea.value.trim();
          persist();
          toast("Session notes updated");
        }
        state.editingNoteId = null;
        return renderAccount();
      }
      const delPast = e.target.closest("[data-del-past]");
      if (delPast) return openDeleteHistoryModal(delPast.dataset.delPast);
      const accComp = e.target.closest("[data-acc-complete]");
      if (accComp) return openCompleteConfirmModal(accComp.dataset.accComplete);
      const accCancel = e.target.closest("[data-acc-cancel]");
      if (accCancel) return openCancelConfirmModal(accCancel.dataset.accCancel);
      const accResched = e.target.closest("[data-acc-resched]");
      if (accResched) return startReschedule(accResched.dataset.accResched);
    });
  }

  /* =========================================================
     MODALS: SUPPORT CHAT, CALLBACK, CRISIS HELP, TOUR, AUTH
     ========================================================= */
  function chatBubbleHTML(m) {
    const mine = m.who === "me";
    const actions = (m.actions || []).map(a =>
      `<button type="button" class="btn chat-action" data-chat-go="${esc(a.go)}">${esc(a.label)}</button>`).join("");
    return `
      <div class="bubble ${mine ? "me" : ""}">
        <small>${mine ? "You" : "Automated assistant"}</small>${esc(m.text)}
        ${actions ? `<div class="chat-actions">${actions}</div>` : ""}
      </div>`;
  }

  function chatLog() {
    const dlg = $("#confirm");
    return dlg.open ? $("#modal-chat-log") : null;
  }

  function addChatMessage(m) {
    state.sup.liveChat.push(m);
    const log = chatLog();
    if (!log) return;
    log.insertAdjacentHTML("beforeend", chatBubbleHTML(m));
    log.scrollTop = log.scrollHeight;
  }

  function showTyping(on) {
    const log = chatLog();
    if (!log) return;
    const existing = $("#chat-typing");
    if (existing) existing.remove();
    if (!on) return;
    log.insertAdjacentHTML("beforeend", `
      <div class="bubble typing" id="chat-typing">
        <small>Automated assistant</small>
        <span class="typing-dots" aria-hidden="true"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></span>
        <span class="sr">Assistant is typing…</span>
      </div>`);
    log.scrollTop = log.scrollHeight;
  }

  function openSupportChatModal() {
    const dlg = $("#confirm");
    dlg.className = "chat-dialog";
    dlg.innerHTML = `
      <button type="button" class="dlg-x" data-dlg="close" aria-label="Close chat">&times;</button>
      <h2 id="confirm-h">Live Support Chat</h2>
      <p>Ask a question below. This is a 24/7 automated assistant — for emergencies, call <strong>988</strong> or <strong>911</strong>.</p>
      <div class="chat-log modal-chat-log" id="modal-chat-log" role="log" aria-live="polite" aria-label="Chat messages" tabindex="0">
        ${state.sup.liveChat.map(chatBubbleHTML).join("")}
      </div>
      <form class="chat-form" id="modal-chat-form" style="margin-top:10px">
        <label class="sr" for="modal-chat-input">Type your question</label>
        <input id="modal-chat-input" placeholder="Type your question..." autocomplete="off" required>
        <button class="btn primary" type="submit">Send</button>
      </form>
      <div class="row">
        <button type="button" class="btn" data-dlg="go-support">Open Support Center</button>
        <button type="button" class="btn dark" data-dlg="close">Close</button>
      </div>`;
    if (!dlg.open) dlg.showModal();
    const log = $("#modal-chat-log");
    if (log) log.scrollTop = log.scrollHeight;
    const inp = $("#modal-chat-input");
    if (inp) inp.focus();
  }

  function openCallSupportModal() {
    const dlg = $("#confirm");
    dlg.className = "align-left";
    dlg.innerHTML = `
      <button type="button" class="dlg-x" data-dlg="close" aria-label="Close callback form">&times;</button>
      <div class="check" aria-hidden="true">${ICON.phone}</div>
      <h2 id="confirm-h" style="text-align:center">Call MindConnect Support</h2>
      <p style="text-align:center">Speak directly with a care coordinator at <strong>${SUPPORT_PHONE}</strong>, or request a callback below.</p>
      <form id="modal-call-form" novalidate style="margin-top:14px;display:grid;gap:10px">
        <label style="font-size:13px;font-weight:600">Your 10-digit phone number <span class="req">*</span>
          <input id="call-phone" type="tel" inputmode="tel" value="${esc(state.account.phone)}" placeholder="(972) 555-0148" style="margin-top:4px">
          <span class="field-error" id="err-call-phone"></span>
        </label>
        <label style="font-size:13px;font-weight:600">Best time to call
          <select id="call-window" class="full-select" style="margin-top:4px">
            <option value="Within 15 minutes">Within 15 minutes</option>
            <option value="This afternoon">This afternoon</option>
            <option value="Tomorrow morning">Tomorrow morning</option>
          </select>
        </label>
        <div class="row">
          <button type="button" class="btn" data-dlg="close">Cancel</button>
          <button type="submit" class="btn primary">Request callback</button>
        </div>
      </form>`;
    if (!dlg.open) dlg.showModal();
  }

  function openCrisisModal() {
    const dlg = $("#confirm");
    dlg.className = "align-left";
    dlg.innerHTML = `
      <button type="button" class="dlg-x" data-dlg="close" aria-label="Close crisis help">&times;</button>
      <h2 id="confirm-h" style="color:var(--warm)">Immediate Crisis &amp; Emergency Support</h2>
      <p>If you or someone you know is overwhelmed, unsafe, or in immediate danger, free confidential help is available 24/7.</p>
      <div style="display:grid;gap:10px;margin-top:14px">
        <div class="review-item">
          <div>
            <strong>988 Suicide &amp; Crisis Lifeline</strong>
            <div class="sub">Free, confidential support 24/7 across the US.</div>
          </div>
          <a class="btn danger-solid sm" href="tel:988">Call 988</a>
        </div>
        <div class="review-item">
          <div>
            <strong>Crisis Text Line</strong>
            <div class="sub">Text <strong>HOME</strong> to <strong>741741</strong> to connect with a crisis counselor.</div>
          </div>
          <a class="btn danger sm" href="sms:741741">Text 741741</a>
        </div>
        <div class="review-item">
          <div>
            <strong>Emergency Services (911)</strong>
            <div class="sub">For immediate life-threatening emergencies.</div>
          </div>
          <a class="btn sm" href="tel:911">Call 911</a>
        </div>
      </div>
      <div class="row">
        <button type="button" class="btn primary" data-dlg="close">Close</button>
      </div>`;
    dlg.showModal();
  }

  function openQuickTourModal() {
    const dlg = $("#confirm");
    dlg.className = "align-left";
    dlg.innerHTML = `
      <button type="button" class="dlg-x" data-dlg="close" aria-label="Close guide">&times;</button>
      <h2 id="confirm-h">Quick Guide to Mind Connect</h2>
      <p>Navigate care, appointments, and peer support in three simple steps:</p>
      <div style="display:grid;gap:10px;margin-top:14px">
        <div class="review-item"><div><strong>1. Find &amp; filter clinics</strong><div class="sub">Filter at the top of Find Care by insurance, city, specialty (Anxiety, Depression, Couples), format, or saved clinics.</div></div></div>
        <div class="review-item"><div><strong>2. Compare clinicians &amp; review bookings</strong><div class="sub">Inspect specific doctors/therapists via View details, choose Single or Weekly sessions, and review all details before confirming.</div></div></div>
        <div class="review-item"><div><strong>3. Manage visits, history &amp; peer support</strong><div class="sub">Reschedule or safely cancel appointments from the sidebar, review past visits in Account, or message peers anonymously in Peer groups.</div></div></div>
      </div>
      <div class="row">
        <button type="button" class="btn primary" data-dlg="close">Got it</button>
      </div>`;
    dlg.showModal();
  }

  function openAuthStatusModal() {
    const dlg = $("#confirm");
    dlg.className = "align-left";
    dlg.innerHTML = `
      <button type="button" class="dlg-x" data-dlg="close" aria-label="Close account session">&times;</button>
      <h2 id="confirm-h">${state.signedIn ? "Account Session" : "Guest Mode"}</h2>
      <p>${state.signedIn
        ? `You are signed in as <strong>${esc(state.account.name)}</strong> (${esc(state.account.email)}). All bookings and settings are saved locally in your browser.`
        : "You are currently in guest mode. Sign back in anytime to manage appointments under your saved profile."}</p>
      <div class="row">
        <button type="button" class="btn" data-dlg="close">Close</button>
        <button type="button" class="btn" data-go="account" data-dlg-close-first="true">Open Account</button>
        <button type="button" class="btn primary" data-toggle-auth-dlg="true">${state.signedIn ? "Sign out" : `Sign in as ${esc(state.account.name)}`}</button>
      </div>`;
    dlg.showModal();
  }

  const CRISIS_RE = /suicid|kill myself|killing myself|end my life|want to die|don'?t want to (be here|live)|self[- ]?harm|hurt myself|harm myself|overdose|in danger|emergency/;

  function supportBotReply(text) {
    const t = text.toLowerCase();
    if (CRISIS_RE.test(t)) {
      return {
        urgent: true,
        actions: [],
        text: "I'm an automated assistant, so I can't give crisis support, but you deserve help right now. If you're in immediate danger, call 911. You can also call or text 988 (Suicide & Crisis Lifeline) or text HOME to 741741. Both are free and open 24/7."
      };
    }
    if (/insur|aetna|cigna|kaiser|blue|self-pay|cost|price/.test(t)) {
      return {
        text: "You can filter providers by insurance at the top of Find care, or manage your Member ID & card details in the Account tab.",
        actions: [{ label: "Open Find care filters", go: "find" }, { label: "Open Account", go: "account" }]
      };
    }
    if (/cancel|resched|visit|book|appoint|history|past/.test(t)) {
      return {
        text: "You can reschedule, cancel safely, or review past and cancelled appointments in the Your appointments panel or Account > Visit history.",
        actions: [{ label: "View visit history", go: "history" }, { label: "Go to Find care", go: "find" }]
      };
    }
    if (/peer|group|anon|alias/.test(t)) {
      return {
        text: `Peer groups use your anonymous alias (${state.account.alias}). Click 'Message privately' on any group member to start a 1-on-1 chat.`,
        actions: [{ label: "Open peer groups", go: "community" }, { label: "Edit alias in Account", go: "account" }]
      };
    }
    return {
      text: `Thanks for reaching out! I can help with filters, booking, visit history, or you can call a coordinator at ${SUPPORT_PHONE}.`,
      actions: [{ label: "Go to Find care", go: "find" }, { label: "Open Support Center", go: "support" }]
    };
  }

  /* =========================================================
     GLOBAL WIRING
     ========================================================= */
  function initGlobal() {
    document.addEventListener("click", e => {
      if (e.target.id === "clear-peer-key") {
        setSessionGeminiKey("");
        $("#confirm").close();
        if (!$("#view-community").hidden) renderCommunity();
        toast("Session API key cleared");
        return;
      }

      if (e.target.id === "toast-undo-btn" && state.undoSnapshot) {
        const snap = state.undoSnapshot;
        state.undoSnapshot = null;
        snap.undo();
        refreshVisitViews();
        toast(snap.label || "Action undone");
        return;
      }

      const jumpHist = e.target.closest("[data-jump-history]");
      if (jumpHist) {
        state.scrollToHistory = true;
        go("account");
        return;
      }

      const chatGo = e.target.closest("[data-chat-go]");
      if (chatGo) {
        const view = chatGo.dataset.chatGo;
        $("#confirm").close();
        if (view === "history") {
          state.scrollToHistory = true;
          go("account");
        } else {
          go(view === "insurance" ? "find" : view);
        }
        return;
      }

      const bookClin = e.target.closest("[data-book-clinician]");
      if (bookClin) {
        const [pId, cId] = bookClin.dataset.bookClinician.split(":");
        $("#confirm").close();
        startBooking(pId, cId || null);
        return;
      }

      const toggleSaveDlg = e.target.closest("[data-toggle-save-dlg]");
      if (toggleSaveDlg) {
        const pId = toggleSaveDlg.dataset.toggleSaveDlg;
        state.saved.has(pId) ? state.saved.delete(pId) : state.saved.add(pId);
        persist();
        renderList();
        openProviderModal(pId);
        return;
      }

      const reschedFromDlg = e.target.closest("[data-resched-from-dlg]");
      if (reschedFromDlg) {
        const id = reschedFromDlg.dataset.reschedFromDlg;
        $("#confirm").close();
        startReschedule(id);
        return;
      }

      const delPastBtn = e.target.closest("[data-confirm-del-past]");
      if (delPastBtn) {
        const id = delPastBtn.dataset.confirmDelPast;
        const idx = state.pastVisits.findIndex(v => String(v.id) === String(id));
        if (idx !== -1) {
          const removedItem = state.pastVisits[idx];
          state.pastVisits.splice(idx, 1);
          persist();
          $("#confirm").close();
          refreshVisitViews();
          toast("Removed from visit history", {
            label: "History entry restored",
            undo: () => {
              state.pastVisits.splice(idx, 0, removedItem);
              persist();
            }
          });
        }
        return;
      }

      const resolveBtn = e.target.closest("[data-confirm-resolve-ticket]");
      if (resolveBtn) {
        const id = resolveBtn.dataset.confirmResolveTicket;
        const idx = state.sup.tickets.findIndex(t => String(t.id) === String(id));
        if (idx !== -1) {
          const removedTicket = state.sup.tickets[idx];
          state.sup.tickets.splice(idx, 1);
          persist();
          $("#confirm").close();
          if (!$("#view-support").hidden) renderSupport();
          toast("Support request resolved", {
            label: "Support request reopened",
            undo: () => {
              state.sup.tickets.splice(idx, 0, removedTicket);
              persist();
              if (!$("#view-support").hidden) renderSupport();
            }
          });
        }
        return;
      }

      if (e.target.closest("[data-toggle-auth-dlg]")) {
        state.signedIn = !state.signedIn;
        persist();
        $("#confirm").close();
        renderAuthButton();
        if (!$("#view-account").hidden) renderAccount();
        toast(state.signedIn ? `Signed in as ${state.account.name}` : "Signed out to guest mode");
        return;
      }

      if (e.target.closest("[data-dlg-close-first]")) {
        $("#confirm").close();
      }

      const g = e.target.closest("[data-go]");
      if (g && !g.closest("#view-book")) go(g.dataset.go);

      const dlgBtn = e.target.closest("[data-dlg]");
      if (dlgBtn) {
        const act = dlgBtn.dataset.dlg;
        if (act === "open-support") return openSupportChatModal();
        if (act === "call-support") return openCallSupportModal();
        if (act === "crisis-help") return openCrisisModal();
        if (act === "quick-tour") return openQuickTourModal();
        if (act === "auth-status") return openAuthStatusModal();
        if (act === "close") return $("#confirm").close();
        if (act === "go-support") { $("#confirm").close(); return go("support"); }
        if (act === "another") {
          $("#confirm").close();
          const p = byId(state.providerId);
          state.bookStep = 2;
          state.time = null;
          state.date = p ? findInitialBookDate(p) : iso(today0());
          state.weekStart = mondayOf(fromIso(state.date));
          renderBook();
          window.scrollTo(0, 0);
          return;
        }
        if (act === "browse-other" || act === "done") {
          $("#confirm").close();
          state.bookStep = 2;
          return go("find");
        }
      }
    });

    $("#confirm").addEventListener("submit", e => {
      if (e.target.id === "peer-api-form") {
        e.preventDefault();
        setSessionGeminiKey($("#peer-gemini-key").value);
        $("#confirm").close();
        if (!$("#view-community").hidden) renderCommunity();
        toast(getSessionGeminiKey() ? "Live Gemini peer API key enabled for this session" : "Using built-in Peer Chat API");
      }

      if (e.target.id === "modal-chat-form") {
        e.preventDefault();
        const inp = $("#modal-chat-input");
        const text = inp.value.trim();
        if (!text) return;
        inp.value = "";
        addChatMessage({ who: "me", text });
        const reply = supportBotReply(text);
        showTyping(true);
        setTimeout(() => {
          showTyping(false);
          addChatMessage({ who: "bot", ...reply });
        }, reply.urgent ? 0 : 750);
      }

      if (e.target.id === "modal-call-form") {
        e.preventDefault();
        const rawPhone = $("#call-phone").value.trim();
        const phoneErr = validatePhoneValue(rawPhone, true);
        $("#err-call-phone").textContent = phoneErr;
        $("#call-phone").classList.toggle("input-invalid", Boolean(phoneErr));
        if (phoneErr) return;
        const win = $("#call-window").value;
        $("#confirm").close();
        toast(`Callback requested for ${formatPhoneUS(rawPhone)} (${win}).`);
      }

      if (e.target.id === "cancel-visit-form") {
        e.preventDefault();
        const id = e.target.dataset.visitId;
        const reason = $("#cancel-reason").value;
        const result = moveVisitToHistory(id, "Cancelled", { reason });
        $("#confirm").close();
        refreshVisitViews();
        if (result) {
          toast("Appointment cancelled and logged in history", {
            label: "Appointment restored",
            undo: () => {
              state.visits.push(result.removed);
              state.pastVisits = state.pastVisits.filter(h => h.id !== result.historyId);
              persist();
            }
          });
        }
      }

      if (e.target.id === "complete-visit-form") {
        e.preventDefault();
        const id = e.target.dataset.visitId;
        const notes = $("#complete-note").value.trim();
        const result = moveVisitToHistory(id, "Completed", { notes });
        $("#confirm").close();
        refreshVisitViews();
        if (result) toast("Marked as attended and saved to Visit history");
      }
    });

    $("#saved-btn").addEventListener("click", () => {
      state.filters.has("Saved") ? state.filters.delete("Saved") : state.filters.add("Saved");
      go("find");
      renderList();
      if (state.filters.has("Saved") && state.saved.size === 0) {
        toast("No saved therapists yet. Click Save on a clinic card.");
      }
    });

    $("#confirm").addEventListener("close", () => {
      $("#confirm").className = "";
    });

    window.addEventListener("hashchange", route);
  }

  /* ---------- Start ---------- */
  initFind();
  initBook();
  initCommunity();
  initResources();
  initSupport();
  initAccount();
  initGlobal();
  route();
})();
