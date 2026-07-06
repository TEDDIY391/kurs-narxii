import React, { useState, useMemo } from "react";
import {
  Wallet,
  UserPlus,
  Plus,
  Calendar,
  Users,
  TrendingUp,
  Clock,
  X,
  Search,
  ChevronRight,
  CircleDollarSign,
  BadgeCheck,
  AlertTriangle,
  LayoutDashboard,
  BarChart3,
  Trash2,
  Pencil,
  History,
  Check,
  Layers,
  Bell,
  CalendarClock,
  ListOrdered,
  GraduationCap,
  Save,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// ---------- Yordamchi funksiyalar ----------
const formatSum = (n) =>
  new Intl.NumberFormat("uz-UZ").format(Math.round(n)) + " so'm";

const formatDate = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  const oylar = [
    "yanvar", "fevral", "mart", "aprel", "may", "iyun",
    "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr",
  ];
  return `${d.getDate()} ${oylar[d.getMonth()]} ${d.getFullYear()}`;
};

const todayISO = () => new Date().toISOString();

const initials = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

const isOverdue = (student) => {
  const qoldiq = student.kursNarxi - student.jamiTolangan;
  if (qoldiq <= 0 || !student.muddat) return false;
  return new Date(student.muddat).getTime() < new Date().setHours(0, 0, 0, 0);
};

const statusOf = (student) => {
  const qoldiq = student.kursNarxi - student.jamiTolangan;
  if (qoldiq <= 0) return { label: "To'liq to'langan", tone: "emerald" };
  if (isOverdue(student)) return { label: "Muddati o'tgan", tone: "rose" };
  if (student.jamiTolangan === 0) return { label: "To'lanmagan", tone: "amber" };
  return { label: "Qisman to'langan", tone: "amber" };
};

const toneClasses = {
  emerald: { text: "text-emerald-400", bg: "bg-emerald-500/10", ring: "ring-emerald-500/30", bar: "bg-emerald-400", hex: "#34d399" },
  amber: { text: "text-amber-400", bg: "bg-amber-500/10", ring: "ring-amber-500/30", bar: "bg-amber-400", hex: "#fbbf24" },
  rose: { text: "text-rose-400", bg: "bg-rose-500/10", ring: "ring-rose-500/30", bar: "bg-rose-400", hex: "#fb7185" },
  indigo: { text: "text-indigo-400", bg: "bg-indigo-500/10", ring: "ring-indigo-500/30", bar: "bg-indigo-400", hex: "#818cf8" },
};

// ---------- Boshlang'ich ma'lumotlar ----------
const seedCourses = ["Frontend-101", "Backend-204", "Dizayn-303"];

const seedStudents = [
  {
    id: 1, ism: "Sardor Aliyev", guruh: "Frontend-101",
    kursNarxi: 3000000, jamiTolangan: 3000000, muddat: "2026-07-01", oxirgiTolov: "2026-06-28",
    tarix: [
      { sana: "2026-04-05", summa: 1000000 },
      { sana: "2026-05-10", summa: 1000000 },
      { sana: "2026-06-28", summa: 1000000 },
    ],
  },
  {
    id: 2, ism: "Madina Yusupova", guruh: "Frontend-101",
    kursNarxi: 2500000, jamiTolangan: 1200000, muddat: "2026-07-05", oxirgiTolov: "2026-06-15",
    tarix: [
      { sana: "2026-05-02", summa: 600000 },
      { sana: "2026-06-15", summa: 600000 },
    ],
  },
  {
    id: 3, ism: "Jasur Karimov", guruh: "Backend-204",
    kursNarxi: 3500000, jamiTolangan: 0, muddat: "2026-06-25", oxirgiTolov: null, tarix: [],
  },
  {
    id: 4, ism: "Nilufar Rashidova", guruh: "Backend-204",
    kursNarxi: 2800000, jamiTolangan: 2800000, muddat: "2026-07-01", oxirgiTolov: "2026-07-01",
    tarix: [
      { sana: "2026-06-01", summa: 1400000 },
      { sana: "2026-07-01", summa: 1400000 },
    ],
  },
  {
    id: 5, ism: "Otabek Nazarov", guruh: "Dizayn-303",
    kursNarxi: 3200000, jamiTolangan: 1600000, muddat: "2026-06-30", oxirgiTolov: "2026-06-20",
    tarix: [
      { sana: "2026-05-15", summa: 800000 },
      { sana: "2026-06-20", summa: 800000 },
    ],
  },
];

// ---------- Modal qobiq ----------
function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm animate-[fadeIn_.15s_ease-out]" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/50 animate-[popIn_.18s_ease-out]">
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <h3 className="text-base font-semibold text-slate-100">{title}</h3>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-slate-100">
            <X size={18} />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-6 py-5">{children}</div>
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes popIn { from { opacity: 0; transform: translateY(8px) scale(.98) } to { opacity: 1; transform: translateY(0) scale(1) } }
      `}</style>
    </div>
  );
}

// ---------- Metrik karta ----------
function MetricCard({ icon: Icon, label, value, sub, tone }) {
  const t = toneClasses[tone] || toneClasses.emerald;
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-900/40 p-5 transition hover:border-slate-700">
      <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full ${t.bg} blur-2xl transition group-hover:scale-125`} />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</p>
          <p className="mt-2 font-mono-tech text-2xl font-semibold text-slate-50 tabular-nums">{value}</p>
          {sub && <p className="mt-1 text-xs text-slate-500">{sub}</p>}
        </div>
        <div className={`rounded-xl ${t.bg} p-2.5 ${t.text}`}>
          <Icon size={20} strokeWidth={2} />
        </div>
      </div>
    </div>
  );
}

// ---------- Sidebar ----------
function Sidebar({ page, setPage }) {
  const items = [
    { key: "dashboard", label: "Bosh sahifa", icon: LayoutDashboard },
    { key: "students", label: "O'quvchilar", icon: Users },
    { key: "list", label: "O'quvchilar ro'yxati", icon: ListOrdered },
    { key: "courses", label: "Kurslar", icon: GraduationCap },
    { key: "reports", label: "Hisobotlar", icon: BarChart3 },
  ];
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-800 bg-slate-950/80 backdrop-blur-md sm:flex">
      <div className="flex items-center gap-2.5 border-b border-slate-800 px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-lg shadow-indigo-950/50">
          <Wallet size={18} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-bold leading-none text-white">To'lov Nazorati</p>
          <p className="mt-1 text-[11px] text-slate-500">Talabalar tizimi</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {items.map((it) => {
          const Icon = it.icon;
          const active = page === it.key;
          return (
            <button
              key={it.key}
              onClick={() => setPage(it.key)}
              className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-500/30"
                  : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
              }`}
            >
              <Icon size={17} />
              {it.label}
            </button>
          );
        })}
      </nav>
      <div className="border-t border-slate-800 px-5 py-4 text-[11px] text-slate-600">
        Ma'lumotlar joriy sessiyada saqlanadi.
      </div>
    </aside>
  );
}

// ---------- Mobil tab bar ----------
function MobileTabs({ page, setPage }) {
  const items = [
    { key: "dashboard", label: "Bosh", icon: LayoutDashboard },
    { key: "students", label: "O'quvchi", icon: Users },
    { key: "list", label: "Ro'yxat", icon: ListOrdered },
    { key: "courses", label: "Kurslar", icon: GraduationCap },
    { key: "reports", label: "Hisobot", icon: BarChart3 },
  ];
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex border-t border-slate-800 bg-slate-950/95 backdrop-blur sm:hidden">
      {items.map((it) => {
        const Icon = it.icon;
        const active = page === it.key;
        return (
          <button
            key={it.key}
            onClick={() => setPage(it.key)}
            className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[10px] font-medium ${
              active ? "text-indigo-400" : "text-slate-500"
            }`}
          >
            <Icon size={17} />
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

export default function OquvchilarTolovTracker() {
  const [page, setPage] = useState("dashboard");
  const [students, setStudents] = useState(seedStudents);
  const [courses, setCourses] = useState(seedCourses);
  const [query, setQuery] = useState("");
  const [guruhFilter, setGuruhFilter] = useState("Barchasi");
  const [listQuery, setListQuery] = useState("");

  const [addOpen, setAddOpen] = useState(false);
  const [payOpen, setPayOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [activeStudent, setActiveStudent] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [notifOpen, setNotifOpen] = useState(false);

  const [newName, setNewName] = useState("");
  const [newGuruh, setNewGuruh] = useState("Guruhsiz");
  const [newPrice, setNewPrice] = useState("");
  const [newInitial, setNewInitial] = useState("");
  const [newMuddat, setNewMuddat] = useState("");

  const [payAmount, setPayAmount] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editMuddat, setEditMuddat] = useState("");
  const [editGuruh, setEditGuruh] = useState("");

  const [newCourseName, setNewCourseName] = useState("");
  const [editingCourse, setEditingCourse] = useState(null); // { index, value }
  const [deleteCourseConfirm, setDeleteCourseConfirm] = useState(null);

  // ---------- Hisob-kitoblar ----------
  const jamiYigilgan = useMemo(() => students.reduce((s, o) => s + o.jamiTolangan, 0), [students]);
  const kutilayotgan = useMemo(
    () => students.reduce((s, o) => s + Math.max(o.kursNarxi - o.jamiTolangan, 0), 0),
    [students]
  );
  const faolSoni = students.length;

  const overdueStudents = useMemo(() => students.filter((s) => isOverdue(s)), [students]);

  const guruhlar = useMemo(
    () => ["Barchasi", ...courses, "Guruhsiz"],
    [courses]
  );

  const filtered = students.filter((s) => {
    const matchQuery = s.ism.toLowerCase().includes(query.toLowerCase());
    const matchGuruh = guruhFilter === "Barchasi" || (s.guruh || "Guruhsiz") === guruhFilter;
    return matchQuery && matchGuruh;
  });

  const chartData = useMemo(() => {
    const map = {};
    students.forEach((s) =>
      s.tarix.forEach((t) => {
        const d = new Date(t.sana);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        map[key] = (map[key] || 0) + t.summa;
      })
    );
    const oyQisqa = ["Yan", "Fev", "Mar", "Apr", "May", "Iyun", "Iyul", "Avg", "Sen", "Okt", "Noy", "Dek"];
    return Object.keys(map).sort().map((k) => {
      const [, m] = k.split("-");
      return { oy: oyQisqa[Number(m) - 1], summa: map[k] };
    });
  }, [students]);

  const guruhChartData = useMemo(() => {
    const map = {};
    [...courses, "Guruhsiz"].forEach((g) => {
      map[g] = { guruh: g, tolangan: 0, qoldiq: 0, soni: 0 };
    });
    students.forEach((s) => {
      const key = s.guruh || "Guruhsiz";
      if (!map[key]) map[key] = { guruh: key, tolangan: 0, qoldiq: 0, soni: 0 };
      map[key].tolangan += s.jamiTolangan;
      map[key].qoldiq += Math.max(s.kursNarxi - s.jamiTolangan, 0);
      map[key].soni += 1;
    });
    return Object.values(map);
  }, [students, courses]);

  const donutData = [
    { name: "To'langan", value: jamiYigilgan },
    { name: "Kutilmoqda", value: kutilayotgan },
  ];
  const donutColors = [toneClasses.emerald.hex, toneClasses.amber.hex];

  const engKopQarzdorlar = useMemo(
    () =>
      [...students]
        .map((s) => ({ ...s, qoldiq: Math.max(s.kursNarxi - s.jamiTolangan, 0) }))
        .filter((s) => s.qoldiq > 0)
        .sort((a, b) => b.qoldiq - a.qoldiq)
        .slice(0, 5),
    [students]
  );

  const alifboRoyxat = useMemo(() => {
    const list = students
      .filter((s) => s.ism.toLowerCase().includes(listQuery.toLowerCase()))
      .slice()
      .sort((a, b) => a.ism.localeCompare(b.ism, "uz"));
    const groups = {};
    list.forEach((s) => {
      const harf = s.ism.trim()[0]?.toUpperCase() || "#";
      if (!groups[harf]) groups[harf] = [];
      groups[harf].push(s);
    });
    return Object.keys(groups).sort().map((harf) => ({ harf, students: groups[harf] }));
  }, [students, listQuery]);

  // ---------- Amallar: to'lov / tahrirlash / o'chirish ----------
  const openPayModal = (student) => {
    setActiveStudent(student);
    setPayAmount("");
    setPayOpen(true);
  };

  const openEditModal = (student) => {
    setActiveStudent(student);
    setEditPrice(String(student.kursNarxi));
    setEditMuddat(student.muddat ? student.muddat.slice(0, 10) : "");
    setEditGuruh(student.guruh || "Guruhsiz");
    setEditOpen(true);
  };

  const openHistoryModal = (student) => {
    setActiveStudent(student);
    setHistoryOpen(true);
  };

  const goToStudent = (student) => {
    setPage("students");
    setQuery(student.ism);
    setNotifOpen(false);
  };

  const submitPayment = () => {
    const amount = Number(payAmount);
    if (!amount || amount <= 0 || !activeStudent) return;
    setStudents((prev) =>
      prev.map((s) =>
        s.id === activeStudent.id
          ? {
              ...s,
              jamiTolangan: s.jamiTolangan + amount,
              oxirgiTolov: todayISO(),
              tarix: [...s.tarix, { sana: todayISO(), summa: amount }],
            }
          : s
      )
    );
    setPayOpen(false);
    setActiveStudent(null);
  };

  const submitEditPrice = () => {
    const price = Number(editPrice);
    if (!price || price <= 0 || !activeStudent) return;
    setStudents((prev) =>
      prev.map((s) =>
        s.id === activeStudent.id
          ? { ...s, kursNarxi: price, muddat: editMuddat || null, guruh: editGuruh }
          : s
      )
    );
    setEditOpen(false);
    setActiveStudent(null);
  };

  const submitNewStudent = () => {
    if (!newName.trim() || !newPrice) return;
    const id = Math.max(0, ...students.map((s) => s.id)) + 1;
    const boshlangich = Number(newInitial) || 0;
    setStudents((prev) => [
      ...prev,
      {
        id,
        ism: newName.trim(),
        guruh: newGuruh || "Guruhsiz",
        kursNarxi: Number(newPrice),
        jamiTolangan: boshlangich,
        muddat: newMuddat || null,
        oxirgiTolov: boshlangich > 0 ? todayISO() : null,
        tarix: boshlangich > 0 ? [{ sana: todayISO(), summa: boshlangich }] : [],
      },
    ]);
    setNewName("");
    setNewGuruh("Guruhsiz");
    setNewPrice("");
    setNewInitial("");
    setNewMuddat("");
    setAddOpen(false);
  };

  const confirmDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setDeleteConfirmId(null);
  };

  // ---------- Amallar: kurslar ----------
  const addCourse = () => {
    const name = newCourseName.trim();
    if (!name || courses.includes(name)) return;
    setCourses((prev) => [...prev, name]);
    setNewCourseName("");
  };

  const startEditCourse = (index) => setEditingCourse({ index, value: courses[index] });

  const saveEditCourse = () => {
    if (!editingCourse) return;
    const newValue = editingCourse.value.trim();
    if (!newValue) return;
    const oldValue = courses[editingCourse.index];
    setCourses((prev) => prev.map((c, i) => (i === editingCourse.index ? newValue : c)));
    setStudents((prev) => prev.map((s) => (s.guruh === oldValue ? { ...s, guruh: newValue } : s)));
    setEditingCourse(null);
  };

  const deleteCourse = (index) => {
    const name = courses[index];
    setCourses((prev) => prev.filter((_, i) => i !== index));
    setStudents((prev) => prev.map((s) => (s.guruh === name ? { ...s, guruh: "Guruhsiz" } : s)));
    setDeleteCourseConfirm(null);
  };

  // ---------- Bosh sahifa ----------
  const DashboardPage = () => (
    <>
      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard icon={CircleDollarSign} label="Jami yig'ilgan mablag'" value={formatSum(jamiYigilgan)} sub="Barcha o'quvchilardan tushgan" tone="emerald" />
        <MetricCard icon={Clock} label="Kutilayotgan to'lovlar" value={formatSum(kutilayotgan)} sub="Hali to'lanmagan qoldiq" tone="amber" />
        <MetricCard icon={Users} label="Faol o'quvchilar soni" value={faolSoni} sub="Ro'yxatdagi jami o'quvchilar" tone="rose" />
      </section>

      <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-100">To'lovlar dinamikasi</h2>
            <p className="text-xs text-slate-500">Oylar kesimida tushgan to'lovlar summasi</p>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
            <TrendingUp size={13} /> Trend
          </div>
        </div>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData.length ? chartData : [{ oy: "—", summa: 0 }]} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="tolovGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="oy" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000000}M`} />
              <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, fontSize: 12, color: "#e2e8f0" }} formatter={(v) => [formatSum(v), "Summa"]} labelStyle={{ color: "#94a3b8" }} />
              <Area type="monotone" dataKey="summa" stroke="#818cf8" strokeWidth={2} fill="url(#tolovGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-100">So'nggi to'lovlar</h2>
          <button onClick={() => setPage("students")} className="flex items-center gap-1 text-xs font-medium text-indigo-400 hover:text-indigo-300">
            Barchasini ko'rish <ChevronRight size={13} />
          </button>
        </div>
        <div className="divide-y divide-slate-800/70">
          {[...students]
            .filter((s) => s.oxirgiTolov)
            .sort((a, b) => new Date(b.oxirgiTolov) - new Date(a.oxirgiTolov))
            .slice(0, 5)
            .map((s) => (
              <div key={s.id} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 text-[11px] font-bold text-indigo-300">{initials(s.ism)}</div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">{s.ism}</p>
                    <p className="text-xs text-slate-500">{formatDate(s.oxirgiTolov)}</p>
                  </div>
                </div>
                <p className="font-mono-tech text-sm font-semibold text-emerald-400">+{formatSum(s.tarix[s.tarix.length - 1]?.summa || 0)}</p>
              </div>
            ))}
          {students.every((s) => !s.oxirgiTolov) && <p className="py-6 text-center text-sm text-slate-500">Hozircha to'lovlar mavjud emas</p>}
        </div>
      </section>
    </>
  );

  // ---------- O'quvchilar (boshqaruv) sahifasi ----------
  const StudentsPage = () => (
    <>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative max-w-sm flex-1">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="O'quvchini qidirish..."
              className="w-full rounded-xl border border-slate-800 bg-slate-900/60 py-2.5 pl-9 pr-3 text-sm text-slate-200 placeholder-slate-500 outline-none transition focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <select
            value={guruhFilter}
            onChange={(e) => setGuruhFilter(e.target.value)}
            className="rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-indigo-500/50"
          >
            {guruhlar.map((g) => (
              <option key={g} value={g} className="bg-slate-900">{g}</option>
            ))}
          </select>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/40 transition hover:bg-indigo-500 active:scale-[0.98]"
        >
          <UserPlus size={17} /> Yangi o'quvchi qo'shish
        </button>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40">
        <div className="hidden grid-cols-[1.8fr_1.1fr_1.4fr_1.1fr_auto] gap-4 border-b border-slate-800 px-5 py-3 text-xs font-medium uppercase tracking-wider text-slate-500 sm:grid">
          <span>Ism-familiya</span>
          <span>Jami to'langan pul</span>
          <span>Holat / Qoldiq</span>
          <span>Oxirgi to'lov sanasi</span>
          <span className="text-right">Amallar</span>
        </div>

        <div className="divide-y divide-slate-800/70">
          {filtered.map((s) => {
            const qoldiq = Math.max(s.kursNarxi - s.jamiTolangan, 0);
            const foiz = Math.min(100, Math.round((s.jamiTolangan / s.kursNarxi) * 100));
            const st = statusOf(s);
            const t = toneClasses[st.tone];
            const confirming = deleteConfirmId === s.id;
            return (
              <div key={s.id} className="grid grid-cols-1 gap-3 px-5 py-4 transition hover:bg-slate-800/30 sm:grid-cols-[1.8fr_1.1fr_1.4fr_1.1fr_auto] sm:items-center sm:gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-xs font-bold text-indigo-300">{initials(s.ism)}</div>
                  <div>
                    <p className="text-sm font-medium text-slate-100">{s.ism}</p>
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><Layers size={11} /> {s.guruh || "Guruhsiz"}</span>
                      <span>· Narx: {formatSum(s.kursNarxi)}</span>
                      {s.muddat && (
                        <span className={`flex items-center gap-1 ${isOverdue(s) ? "text-rose-400" : ""}`}>
                          <CalendarClock size={11} /> Muddat: {formatDate(s.muddat)}
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="font-mono-tech text-sm font-semibold text-slate-100 tabular-nums">{formatSum(s.jamiTolangan)}</p>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 rounded-full ${t.bg} px-2 py-0.5 text-[11px] font-medium ${t.text} ring-1 ${t.ring}`}>
                      {st.tone === "emerald" ? <BadgeCheck size={11} /> : <AlertTriangle size={11} />}
                      {st.label}
                    </span>
                    {qoldiq > 0 && <span className="text-[11px] text-slate-500">Qoldiq: {formatSum(qoldiq)}</span>}
                  </div>
                  <div className="h-1.5 w-full max-w-[160px] overflow-hidden rounded-full bg-slate-800">
                    <div className={`h-full ${t.bar} transition-all duration-500`} style={{ width: `${foiz}%` }} />
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-sm text-slate-400">
                  <Calendar size={13} className="text-slate-600" /> {formatDate(s.oxirgiTolov)}
                </div>

                <div className="flex flex-wrap items-center justify-start gap-1.5 sm:justify-end">
                  {confirming ? (
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-rose-400">O'chirilsinmi?</span>
                      <button onClick={() => confirmDelete(s.id)} className="rounded-lg bg-rose-600 p-1.5 text-white transition hover:bg-rose-500" title="Tasdiqlash"><Check size={13} /></button>
                      <button onClick={() => setDeleteConfirmId(null)} className="rounded-lg bg-slate-700 p-1.5 text-white transition hover:bg-slate-600" title="Bekor qilish"><X size={13} /></button>
                    </div>
                  ) : (
                    <>
                      <button onClick={() => openPayModal(s)} className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1.5 text-xs font-semibold text-indigo-300 transition hover:bg-indigo-500/20 active:scale-[0.97]" title="To'lov qo'shish">
                        <Plus size={13} /> To'lov
                      </button>
                      <button onClick={() => openHistoryModal(s)} className="rounded-lg border border-slate-700 bg-slate-800/60 p-1.5 text-slate-300 transition hover:bg-slate-700" title="To'lov tarixi"><History size={13} /></button>
                      <button onClick={() => openEditModal(s)} className="rounded-lg border border-slate-700 bg-slate-800/60 p-1.5 text-slate-300 transition hover:bg-slate-700" title="Shartlarni tahrirlash"><Pencil size={13} /></button>
                      <button onClick={() => setDeleteConfirmId(s.id)} className="rounded-lg border border-rose-900/50 bg-rose-950/30 p-1.5 text-rose-400 transition hover:bg-rose-900/40" title="O'quvchini olib tashlash"><Trash2 size={13} /></button>
                    </>
                  )}
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-2 py-14 text-center">
              <Users size={28} className="text-slate-700" />
              <p className="text-sm text-slate-500">Hech qanday o'quvchi topilmadi</p>
            </div>
          )}
        </div>
      </section>
    </>
  );

  // ---------- O'quvchilar ro'yxati (alifbo bo'yicha) ----------
  const StudentListPage = () => (
    <>
      <div className="relative mb-5 max-w-sm">
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          value={listQuery}
          onChange={(e) => setListQuery(e.target.value)}
          placeholder="Ism yoki familiya bo'yicha qidirish..."
          className="w-full rounded-xl border border-slate-800 bg-slate-900/60 py-2.5 pl-9 pr-3 text-sm text-slate-200 placeholder-slate-500 outline-none transition focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {alifboRoyxat.map((grup) => (
          <div key={grup.harf} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-500/15 text-xs font-bold text-indigo-300">
                {grup.harf}
              </span>
              <span className="text-xs text-slate-500">{grup.students.length} ta o'quvchi</span>
            </div>
            <div className="space-y-1">
              {grup.students.map((s) => (
                <button
                  key={s.id}
                  onClick={() => goToStudent(s)}
                  className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-left transition hover:bg-slate-800/60"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-800 text-[10px] font-bold text-slate-300">
                      {initials(s.ism)}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-slate-200">{s.ism}</span>
                      <span className="block text-[11px] text-slate-500">{s.guruh || "Guruhsiz"}</span>
                    </span>
                  </span>
                  <ChevronRight size={14} className="shrink-0 text-slate-600" />
                </button>
              ))}
            </div>
          </div>
        ))}
        {alifboRoyxat.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/40 py-14 text-center">
            <Users size={28} className="text-slate-700" />
            <p className="text-sm text-slate-500">Hech qanday o'quvchi topilmadi</p>
          </div>
        )}
      </div>
    </>
  );

  // ---------- Kurslar boshqaruvi ----------
  const CoursesPage = () => (
    <>
      <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/40 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <GraduationCap size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={newCourseName}
            onChange={(e) => setNewCourseName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCourse()}
            placeholder="Yangi kurs nomi, masalan: Frontend-102"
            className="w-full rounded-xl border border-slate-700 bg-slate-800/60 py-2.5 pl-9 pr-3 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
        <button
          onClick={addCourse}
          disabled={!newCourseName.trim()}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/40 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus size={16} /> Kurs qo'shish
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {guruhChartData
          .filter((g) => g.guruh !== "Guruhsiz")
          .map((g) => {
            const index = courses.indexOf(g.guruh);
            const isEditing = editingCourse?.index === index;
            const isDeleting = deleteCourseConfirm === index;
            return (
              <div key={g.guruh} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
                <div className="mb-3 flex items-start justify-between gap-2">
                  {isEditing ? (
                    <input
                      autoFocus
                      value={editingCourse.value}
                      onChange={(e) => setEditingCourse({ index, value: e.target.value })}
                      onKeyDown={(e) => e.key === "Enter" && saveEditCourse()}
                      className="w-full rounded-lg border border-indigo-500/50 bg-slate-800 px-2.5 py-1.5 text-sm font-semibold text-slate-100 outline-none"
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                        <GraduationCap size={17} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-100">{g.guruh}</p>
                        <p className="text-xs text-slate-500">{g.soni} ta o'quvchi</p>
                      </div>
                    </div>
                  )}
                  <div className="flex shrink-0 items-center gap-1.5">
                    {isEditing ? (
                      <button onClick={saveEditCourse} className="rounded-lg bg-emerald-600 p-1.5 text-white transition hover:bg-emerald-500" title="Saqlash">
                        <Save size={13} />
                      </button>
                    ) : isDeleting ? null : (
                      <>
                        <button onClick={() => startEditCourse(index)} className="rounded-lg border border-slate-700 bg-slate-800/60 p-1.5 text-slate-300 transition hover:bg-slate-700" title="Nomini o'zgartirish">
                          <Pencil size={13} />
                        </button>
                        <button onClick={() => setDeleteCourseConfirm(index)} className="rounded-lg border border-rose-900/50 bg-rose-950/30 p-1.5 text-rose-400 transition hover:bg-rose-900/40" title="Kursni o'chirish">
                          <Trash2 size={13} />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {isDeleting && (
                  <div className="mb-3 flex items-center justify-between gap-2 rounded-lg bg-rose-950/30 px-3 py-2 text-xs text-rose-300">
                    <span>Kursni o'chirasizmi? O'quvchilar "Guruhsiz" bo'lib qoladi.</span>
                    <div className="flex shrink-0 gap-1.5">
                      <button onClick={() => deleteCourse(index)} className="rounded-md bg-rose-600 p-1 text-white hover:bg-rose-500"><Check size={12} /></button>
                      <button onClick={() => setDeleteCourseConfirm(null)} className="rounded-md bg-slate-700 p-1 text-white hover:bg-slate-600"><X size={12} /></button>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs">
                  <span className="text-emerald-400">To'langan: {formatSum(g.tolangan)}</span>
                  <span className="text-amber-400">Qoldiq: {formatSum(g.qoldiq)}</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full bg-emerald-400"
                    style={{ width: `${g.tolangan + g.qoldiq > 0 ? Math.round((g.tolangan / (g.tolangan + g.qoldiq)) * 100) : 0}%` }}
                  />
                </div>
              </div>
            );
          })}

        {courses.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/40 py-14 text-center">
            <GraduationCap size={28} className="text-slate-700" />
            <p className="text-sm text-slate-500">Hozircha kurslar qo'shilmagan</p>
          </div>
        )}
      </div>
    </>
  );

  // ---------- Hisobotlar sahifasi ----------
  const ReportsPage = () => (
    <>
      <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
          <h2 className="mb-1 text-sm font-semibold text-slate-100">Guruhlar bo'yicha yig'indi</h2>
          <p className="mb-4 text-xs text-slate-500">To'langan va kutilayotgan summalar taqqoslanmasi</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={guruhChartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="guruh" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000000}M`} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, fontSize: 12, color: "#e2e8f0" }} formatter={(v) => formatSum(v)} />
                <Bar dataKey="tolangan" name="To'langan" fill="#34d399" radius={[6, 6, 0, 0]} />
                <Bar dataKey="qoldiq" name="Qoldiq" fill="#fbbf24" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
          <h2 className="mb-1 text-sm font-semibold text-slate-100">Umumiy holat</h2>
          <p className="mb-4 text-xs text-slate-500">To'langan / kutilayotgan nisbati</p>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={donutData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3}>
                  {donutData.map((_, i) => (<Cell key={i} fill={donutColors[i]} stroke="none" />))}
                </Pie>
                <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, fontSize: 12, color: "#e2e8f0" }} formatter={(v) => formatSum(v)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex justify-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-slate-400"><span className="h-2 w-2 rounded-full bg-emerald-400" /> To'langan</span>
            <span className="flex items-center gap-1.5 text-slate-400"><span className="h-2 w-2 rounded-full bg-amber-400" /> Kutilmoqda</span>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
        <h2 className="mb-1 text-sm font-semibold text-slate-100">Eng ko'p qarzdor o'quvchilar</h2>
        <p className="mb-4 text-xs text-slate-500">Qoldiq summasi bo'yicha reyting</p>
        <div className="space-y-3">
          {engKopQarzdorlar.map((s, i) => (
            <div key={s.id} className="flex items-center gap-3">
              <span className="w-5 font-mono-tech text-xs text-slate-600">{i + 1}</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/10 text-[11px] font-bold text-rose-300">{initials(s.ism)}</div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-200">{s.ism}</p>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full bg-rose-400" style={{ width: `${Math.round((s.jamiTolangan / s.kursNarxi) * 100)}%` }} />
                </div>
              </div>
              <p className="font-mono-tech text-sm font-semibold text-rose-400">{formatSum(s.qoldiq)}</p>
            </div>
          ))}
          {engKopQarzdorlar.length === 0 && <p className="py-4 text-center text-sm text-slate-500">Qarzdor o'quvchilar mavjud emas 🎉</p>}
        </div>
      </section>
    </>
  );

  const pageTitles = {
    dashboard: { title: "Bosh sahifa", sub: "Umumiy ko'rsatkichlar va to'lov dinamikasi" },
    students: { title: "O'quvchilar", sub: "Qo'shish, tahrirlash va boshqarish" },
    list: { title: "O'quvchilar ro'yxati", sub: "Ism-familiya bo'yicha alifbo tartibida" },
    courses: { title: "Kurslar", sub: "Kurs/guruhlarni qo'shish, nomini o'zgartirish, o'chirish" },
    reports: { title: "Hisobotlar", sub: "Guruhlar va qarzdorlik tahlili" },
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 font-[Manrope] text-slate-200">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
        .font-\\[Manrope\\] { font-family: 'Manrope', sans-serif; }
        .font-mono-tech { font-family: 'JetBrains Mono', monospace; }
        ::selection { background: rgba(99,102,241,0.35); }
      `}</style>

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-emerald-600/10 blur-[120px]" />
      </div>

      <div className="relative flex min-h-screen w-full">
        <Sidebar page={page} setPage={setPage} />

        <div className="min-w-0 flex-1">
          <div className="mx-auto max-w-6xl px-4 py-8 pb-24 sm:px-6 sm:pb-8 lg:px-8">
            <header className="mb-8 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-lg shadow-indigo-950/50 sm:hidden">
                  <Wallet size={22} className="text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold tracking-tight text-white">{pageTitles[page].title}</h1>
                  <p className="text-xs text-slate-500">{pageTitles[page].sub}</p>
                </div>
              </div>

              <div className="relative">
                <button
                  onClick={() => setNotifOpen((v) => !v)}
                  className="relative rounded-xl border border-slate-800 bg-slate-900/60 p-2.5 text-slate-300 transition hover:bg-slate-800"
                  title="Bildirishnomalar"
                >
                  <Bell size={18} />
                  {overdueStudents.length > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white ring-2 ring-slate-950">
                      {overdueStudents.length}
                    </span>
                  )}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 top-full z-40 mt-2 w-72 rounded-2xl border border-slate-800 bg-slate-900 p-3 shadow-2xl shadow-black/50">
                    <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Muddati o'tgan to'lovlar</p>
                    <div className="max-h-64 space-y-1 overflow-y-auto">
                      {overdueStudents.map((s) => (
                        <button key={s.id} onClick={() => goToStudent(s)} className="flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left transition hover:bg-slate-800/70">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-[11px] font-bold text-rose-300">{initials(s.ism)}</div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-slate-200">{s.ism}</p>
                            <p className="flex items-center gap-1 text-[11px] text-rose-400"><CalendarClock size={11} /> Muddat: {formatDate(s.muddat)}</p>
                          </div>
                        </button>
                      ))}
                      {overdueStudents.length === 0 && <p className="px-2 py-4 text-center text-xs text-slate-500">Muddati o'tgan to'lovlar yo'q 🎉</p>}
                    </div>
                  </div>
                )}
              </div>
            </header>

            {page === "dashboard" && DashboardPage()}
            {page === "students" && StudentsPage()}
            {page === "list" && StudentListPage()}
            {page === "courses" && CoursesPage()}
            {page === "reports" && ReportsPage()}
          </div>
        </div>
      </div>

      <MobileTabs page={page} setPage={setPage} />

      {/* Yangi o'quvchi modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Yangi o'quvchi qo'shish">
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-400">Ism-familiya</label>
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Masalan: Alisher Navoiy"
              className="w-full rounded-xl border border-slate-700 bg-slate-800/60 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-400">Kurs / guruh</label>
            <select
              value={newGuruh}
              onChange={(e) => setNewGuruh(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800/60 px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="Guruhsiz" className="bg-slate-900">Guruhsiz</option>
              {courses.map((c) => (<option key={c} value={c} className="bg-slate-900">{c}</option>))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-400">Maksimal to'lov / kurs narxi (so'm)</label>
            <input
              type="number"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              placeholder="3000000"
              className="w-full rounded-xl border border-slate-700 bg-slate-800/60 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-400">Boshlang'ich to'lov (ixtiyoriy)</label>
            <input
              type="number"
              value={newInitial}
              onChange={(e) => setNewInitial(e.target.value)}
              placeholder="0"
              className="w-full rounded-xl border border-slate-700 bg-slate-800/60 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-400">To'lov muddati (ixtiyoriy)</label>
            <input
              type="date"
              value={newMuddat}
              onChange={(e) => setNewMuddat(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800/60 px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 [color-scheme:dark]"
            />
          </div>
          <button
            onClick={submitNewStudent}
            disabled={!newName.trim() || !newPrice}
            className="mt-2 w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Qo'shish
          </button>
        </div>
      </Modal>

      {/* To'lov qo'shish modal */}
      <Modal open={payOpen} onClose={() => setPayOpen(false)} title={`To'lov qo'shish — ${activeStudent?.ism ?? ""}`}>
        {activeStudent && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-800/40 px-4 py-3">
              <div>
                <p className="text-xs text-slate-500">Joriy to'langan</p>
                <p className="font-mono-tech text-sm font-semibold text-slate-100">{formatSum(activeStudent.jamiTolangan)}</p>
              </div>
              <ChevronRight size={16} className="text-slate-600" />
              <div className="text-right">
                <p className="text-xs text-slate-500">Maksimal to'lov</p>
                <p className="font-mono-tech text-sm font-semibold text-slate-100">{formatSum(activeStudent.kursNarxi)}</p>
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">To'lov summasi (so'm)</label>
              <input
                type="number"
                autoFocus
                value={payAmount}
                onChange={(e) => setPayAmount(e.target.value)}
                placeholder="500000"
                className="w-full rounded-xl border border-slate-700 bg-slate-800/60 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20"
              />
              <p className="mt-1.5 text-xs text-slate-500">
                Summa avtomatik ravishda jami to'langan pulga qo'shiladi va bugungi sana oxirgi to'lov sifatida belgilanadi.
              </p>
            </div>
            <button
              onClick={submitPayment}
              disabled={!payAmount || Number(payAmount) <= 0}
              className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Tasdiqlash
            </button>
          </div>
        )}
      </Modal>

      {/* Shartlarni tahrirlash modal */}
      <Modal open={editOpen} onClose={() => setEditOpen(false)} title={`Shartlarni tahrirlash — ${activeStudent?.ism ?? ""}`}>
        {activeStudent && (
          <div className="space-y-4">
            <p className="text-xs text-slate-500">O'quvchining kursi, maksimal to'lovi va muddatini shu yerda yangilang.</p>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">Kurs / guruh</label>
              <select
                value={editGuruh}
                onChange={(e) => setEditGuruh(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800/60 px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="Guruhsiz" className="bg-slate-900">Guruhsiz</option>
                {courses.map((c) => (<option key={c} value={c} className="bg-slate-900">{c}</option>))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">Yangi maksimal to'lov (so'm)</label>
              <input
                type="number"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800/60 px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">To'lov muddati</label>
              <input
                type="date"
                value={editMuddat}
                onChange={(e) => setEditMuddat(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800/60 px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 [color-scheme:dark]"
              />
            </div>
            <button
              onClick={submitEditPrice}
              disabled={!editPrice || Number(editPrice) <= 0}
              className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Saqlash
            </button>
          </div>
        )}
      </Modal>

      {/* To'lov tarixi modal */}
      <Modal open={historyOpen} onClose={() => setHistoryOpen(false)} title={`To'lov tarixi — ${activeStudent?.ism ?? ""}`}>
        {activeStudent && (
          <div className="space-y-3">
            {[...activeStudent.tarix].reverse().map((t, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-800/40 px-4 py-3">
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Calendar size={14} className="text-slate-500" /> {formatDate(t.sana)}
                </div>
                <p className="font-mono-tech text-sm font-semibold text-emerald-400">+{formatSum(t.summa)}</p>
              </div>
            ))}
            {activeStudent.tarix.length === 0 && <p className="py-6 text-center text-sm text-slate-500">To'lovlar tarixi hali mavjud emas</p>}
          </div>
        )}
      </Modal>
    </div>
  );
}
