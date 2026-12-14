import { BarChart3, Bell, CalendarDays, Megaphone, UserRound } from 'lucide-react';
import { useCollection } from '../lib/crud';
import {
  activities as seedActivities, announcements as seedAnnouncements, classes as seedClasses,
  notifications as seedNotifications, subjects as seedSubjects, teachers as seedTeachers,
  students as seedStudents,
} from '../data/dummy';
import { Badge, Card, PageHeader } from '../components/ui';

const barColors = ['bg-sky-500', 'bg-violet-500', 'bg-amber-500'];

export default function Dashboard() {
  const { rows: classes } = useCollection('classes', seedClasses);
  const { rows: teachers } = useCollection('teachers', seedTeachers);
  const { rows: subjects } = useCollection('subjects', seedSubjects);
  const { rows: students } = useCollection('students', seedStudents);
  const { rows: announcements } = useCollection('announcements', seedAnnouncements);
  const { rows: activities } = useCollection('activities', seedActivities);
  const { rows: notifications } = useCollection('notifications', seedNotifications);

  const perClass = classes.map((c) => { const list = students.filter((s) => s.class === c.name); return { name: c.name, total: list.length, male: list.filter((s) => s.gender === 'L').length, female: list.filter((s) => s.gender === 'P').length }; });
  const totalStudents = students.length;
  const maxStudents = Math.max(1, ...perClass.map((c) => c.total));
  const unread = notifications.filter((n) => !n.read).length;

  const cards = [
    { label: 'Total Siswa', value: totalStudents, note: 'Kelas 7, 8, dan 9', bg: 'bg-sky-500', icon: UserRound },
    { label: 'Guru dan Staf', value: teachers.length, note: 'Tenaga pendidik aktif', bg: 'bg-teal-500', icon: BarChart3 },
    { label: 'Jumlah Kelas', value: classes.length, note: 'Rombel tahun ini', bg: 'bg-violet-500', icon: CalendarDays },
    { label: 'Mata Pelajaran', value: subjects.length, note: 'Kurikulum sekolah', bg: 'bg-amber-500', icon: Megaphone },
  ];

  return (
    <div>
      <PageHeader title="Dashboard Utama" subtitle="Ringkasan SMP IT Yaspimiyah tahun ajaran 2026/2027 semester ganjil. Angka mengikuti data yang Anda ubah di halaman lain." />

      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 xl:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.label} className="!p-3 sm:!p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] text-[#6b7c72]">{c.label}</p>
                <p className="mt-1 text-2xl font-semibold text-[#064e3b] sm:text-3xl">{c.value}</p>
                <p className="mt-1 text-xs text-[#6b7c72]">{c.note}</p>
              </div>
              <span className={`shrink-0 rounded-2xl ${c.bg} p-2 text-white shadow-lg sm:p-3`}><c.icon size={20} /></span>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-2.5 grid gap-2.5 sm:mt-4 sm:gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold text-[#064e3b]">Siswa per kelas</h2>
            <Badge tone="green">{unread} notifikasi belum dibaca</Badge>
          </div>
          <div className="mt-5 space-y-4">
            {perClass.map((c, i) => {
              const total = c.total;
              return (
                <div key={c.id} className="grid grid-cols-[64px_1fr_56px] items-center gap-2 sm:grid-cols-[72px_1fr_64px] sm:gap-3">
                  <span className="text-[13px] font-semibold text-[#064e3b]">{c.name}</span>
                  <span className="h-3 overflow-hidden rounded-full bg-[#ecfdf5]">
                    <span className={`block h-full rounded-full ${barColors[i % barColors.length]}`} style={{ width: Math.round((total / maxStudents) * 100) + '%' }} />
                  </span>
                  <span className="text-right text-[13px] font-semibold text-[#064e3b]">{total} siswa</span>
                </div>
              );
            })}
            {perClass.length === 0 && <p className="text-sm text-[#6b7c72]">Belum ada data kelas. Tambah kelas di menu Data Master.</p>}
          </div>
          <p className="mt-4 text-xs text-[#6b7c72]">Jumlah tiap kelas dihitung langsung dari Data Siswa, jadi selalu sama dengan halaman Data Siswa. Laki-laki dan perempuan tampil pada Data Kelas.</p>
        </Card>

        <Card>
          <h2 className="flex items-center gap-2 font-semibold text-[#064e3b]"><Bell size={18} className="text-[#10b981]" /> Notifikasi terbaru</h2>
          <div className="mt-3 space-y-3">
            {notifications.slice(0, 4).map((n) => (
              <div key={n.id} className="rounded-2xl bg-[#ecfdf5] p-3">
                <p className="text-[13px] font-semibold text-[#064e3b]">{n.title}</p>
                <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-[#5f7267]">{n.message}</p>
                <p className="mt-1 text-[11px] font-semibold text-[#10b981]">{n.time}</p>
              </div>
            ))}
            {notifications.length === 0 && <p className="text-sm text-[#6b7c72]">Belum ada notifikasi.</p>}
          </div>
        </Card>
      </div>

      <div className="mt-2.5 grid gap-2.5 sm:mt-4 sm:gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="font-semibold text-[#064e3b]">Pengumuman terbaru</h2>
          <div className="mt-3 space-y-3">
            {announcements.slice(0, 3).map((a) => (
              <article key={a.id} className="rounded-2xl border border-[#d1fae5] p-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#064e3b]">{a.title}</h3>
                  <Badge>{a.category}</Badge>
                </div>
                <p className="mt-1 line-clamp-2 text-[13px] leading-5 text-[#5f7267]">{a.excerpt}</p>
                <p className="mt-1 text-[11px] font-semibold text-[#10b981]">{a.date}</p>
              </article>
            ))}
            {announcements.length === 0 && <p className="text-sm text-[#6b7c72]">Belum ada pengumuman.</p>}
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold text-[#064e3b]">Kegiatan mendatang</h2>
          <div className="mt-3 space-y-3">
            {activities.slice(0, 3).map((a) => (
              <article key={a.id} className="flex items-center justify-between gap-3 rounded-2xl bg-[#ecfdf5] p-3">
                <div>
                  <h3 className="text-sm font-semibold text-[#064e3b]">{a.title}</h3>
                  <p className="text-xs text-[#5f7267]">{a.place}</p>
                </div>
                <div className="text-right">
                  <Badge>{a.category}</Badge>
                  <p className="mt-1 text-[11px] font-semibold text-[#10b981]">{a.date}</p>
                </div>
              </article>
            ))}
            {activities.length === 0 && <p className="text-sm text-[#6b7c72]">Belum ada kegiatan.</p>}
          </div>
        </Card>
      </div>
    </div>
  );
}
