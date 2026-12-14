import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell, BookOpen, CalendarDays, ClipboardList, FileBarChart, FileText,
  GraduationCap, LayoutDashboard, LogOut, Mail, Megaphone, Menu, Settings,
  ShieldCheck, Users, Wallet, X,
} from 'lucide-react';

export const menuGroups = [
  {
    title: 'Utama',
    items: [{ to: '/', label: 'Dashboard Utama', icon: LayoutDashboard, color: 'text-emerald-300' }],
  },
  {
    title: 'Data Master',
    items: [
      { to: '/master/siswa', label: 'Data Siswa', icon: GraduationCap, color: 'text-sky-300' },
      { to: '/master/guru', label: 'Data Guru', icon: Users, color: 'text-teal-300' },
      { to: '/master/kelas', label: 'Data Kelas', icon: BookOpen, color: 'text-violet-300' },
      { to: '/master/mata-pelajaran', label: 'Mata Pelajaran', icon: ClipboardList, color: 'text-amber-300' },
      { to: '/master/orang-tua', label: 'Orang Tua / Wali', icon: Users, color: 'text-rose-300' },
      { to: '/master/tahun-ajaran', label: 'Tahun Ajaran', icon: CalendarDays, color: 'text-cyan-300' },
      { to: '/master/semester', label: 'Semester', icon: CalendarDays, color: 'text-lime-300' },
    ],
  },
  {
    title: 'Akademik',
    items: [
      { to: '/akademik/jadwal', label: 'Jadwal Pelajaran', icon: CalendarDays, color: 'text-sky-300' },
      { to: '/akademik/absensi-siswa', label: 'Absensi Siswa', icon: ClipboardList, color: 'text-emerald-300' },
      { to: '/akademik/absensi-guru', label: 'Absensi Guru', icon: ClipboardList, color: 'text-teal-300' },
      { to: '/akademik/nilai', label: 'Nilai Siswa', icon: FileText, color: 'text-amber-300' },
      { to: '/akademik/rapor', label: 'Manajemen Rapor', icon: FileText, color: 'text-violet-300' },
      { to: '/akademik/kalender', label: 'Kalender Akademik', icon: CalendarDays, color: 'text-rose-300' },
      { to: '/akademik/wali-kelas', label: 'Wali Kelas', icon: Users, color: 'text-cyan-300' },
      { to: '/akademik/guru-pengampu', label: 'Guru Pengampu', icon: BookOpen, color: 'text-lime-300' },
    ],
  },
  {
    title: 'Administrasi',
    items: [
      { to: '/administrasi/ppdb', label: 'PPDB Siswa Baru', icon: GraduationCap, color: 'text-amber-300' },
      { to: '/administrasi/alumni', label: 'Data Alumni', icon: GraduationCap, color: 'text-sky-300' },
      { to: '/administrasi/spp', label: 'Pembayaran SPP', icon: Wallet, color: 'text-emerald-300' },
      { to: '/administrasi/tagihan', label: 'Tagihan Siswa', icon: Wallet, color: 'text-rose-300' },
      { to: '/administrasi/riwayat-pembayaran', label: 'Riwayat Pembayaran', icon: Wallet, color: 'text-teal-300' },
      { to: '/administrasi/surat', label: 'Pengelolaan Surat', icon: Mail, color: 'text-violet-300' },
    ],
  },
  {
    title: 'Komunikasi & Informasi',
    items: [
      { to: '/komunikasi/pengumuman', label: 'Pengumuman Sekolah', icon: Megaphone, color: 'text-amber-300' },
      { to: '/komunikasi/berita', label: 'Berita Sekolah', icon: FileText, color: 'text-sky-300' },
      { to: '/komunikasi/kegiatan', label: 'Kegiatan Sekolah', icon: CalendarDays, color: 'text-rose-300' },
      { to: '/komunikasi/notifikasi', label: 'Notifikasi', icon: Bell, color: 'text-cyan-300' },
      { to: '/komunikasi/info-orang-tua', label: 'Info untuk Orang Tua', icon: Users, color: 'text-lime-300' },
    ],
  },
  {
    title: 'Pengguna & Hak Akses',
    items: [
      { to: '/pengguna/akun', label: 'Akun Pengguna', icon: ShieldCheck, color: 'text-rose-300' },
      { to: '/pengguna/role', label: 'Role & Hak Akses', icon: ShieldCheck, color: 'text-violet-300' },
    ],
  },
  {
    title: 'Laporan',
    items: [{ to: '/laporan', label: 'Laporan & Rekapitulasi', icon: FileBarChart, color: 'text-amber-300' }],
  },
  {
    title: 'Sistem',
    items: [{ to: '/pengaturan', label: 'Pengaturan Sistem', icon: Settings, color: 'text-slate-200' }],
  },
];

function Logo({ compact = false }) {
  const [broken, setBroken] = useState(false);
  if (broken) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-xs font-semibold text-[#059669]">SMP<br />IT</div>
        {!compact && <div><p className="font-semibold leading-tight text-white">SMP IT</p><p className="text-[11px] font-semibold text-[#d1fae5]">YASPIMIYAH</p></div>}
      </div>
    );
  }
  return (
    <div className="flex items-center gap-3">
      <img src="/logo-smp.png" alt="Logo SMP IT Yaspimiyah" onError={() => setBroken(true)} className="h-12 w-12 shrink-0 rounded-2xl border border-[#d1fae5] bg-white object-contain p-1" />
      {!compact && <div><p className="font-semibold leading-tight text-white">SMP IT Yaspimiyah</p><p className="text-[11px] font-semibold tracking-wide text-[#d1fae5]">SISTEM INFORMASI SEKOLAH</p></div>}
    </div>
  );
}

export default function Layout({ user, onLogout, unread = 2 }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const current = menuGroups.flatMap((g) => g.items).find((i) => i.to === location.pathname)?.label || 'Dashboard Utama';

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="border-b border-white/20 p-4"><Logo /></div>
      <nav className="flex-1 space-y-5 overflow-y-auto p-3">
        {menuGroups.map((group) => (
          <div key={group.title}>
            <p className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a7f3d0]">{group.title}</p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.to;
                return (
                  <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition ${isActive ? 'bg-white text-[#064e3b] shadow-lg shadow-emerald-950/30' : 'text-emerald-50 hover:bg-white/10 hover:text-white'}`}>
                    <span className={`inline-flex shrink-0 ${active ? 'text-[#047857]' : (item.color || 'text-emerald-300')}`}><Icon size={18} /></span> {item.label}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="border-t border-white/20 p-3">
        <div className="rounded-2xl bg-white p-3">
          <p className="text-sm font-semibold text-[#064e3b]">{user?.name}</p>
          <p className="text-xs font-semibold text-[#10b981]">{user?.role}</p>
          <button onClick={onLogout} className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold text-red-600 ring-1 ring-red-100 transition hover:bg-red-50"><LogOut size={15} /> Keluar</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#ecfdf5]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[280px] border-r border-emerald-900 bg-[#065f46] lg:block">{sidebar}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-[#064e3b]/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[85vw] max-w-[280px] bg-[#065f46] shadow-2xl">{sidebar}</aside>
        </div>
      )}
      <div className="lg:pl-[280px]">
        <header className="sticky top-0 z-30 border-b border-[#d1fae5] bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-3 sm:px-4 md:px-6">
            <div className="flex items-center gap-3">
              <button onClick={() => setOpen(true)} className="rounded-xl bg-[#d1fae5] p-2 text-[#064e3b] lg:hidden" aria-label="Buka menu"><Menu size={20} /></button>
              <div>
                <p className="truncate text-[10px] font-semibold uppercase tracking-wide text-[#10b981] sm:text-[11px]">Tahun Ajaran 2026/2027 · Ganjil</p>
                <p className="truncate font-semibold text-[#064e3b]">{current}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => navigate('/komunikasi/notifikasi')} className="relative rounded-full bg-[#d1fae5] p-2.5 text-[#064e3b]" aria-label="Notifikasi">
                <Bell size={19} />
                {unread > 0 && <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#10b981] text-[10px] font-semibold text-white">{unread}</span>}
              </button>
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold leading-tight text-[#064e3b]">{user?.name}</p>
                <p className="text-[11px] font-semibold text-[#6b7c72]">{user?.role}</p>
              </div>
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl px-2.5 py-4 sm:px-4 sm:py-6 md:px-6"><Outlet /></main>
      </div>
    </div>
  );
}
