import { useMemo, useState } from 'react';
import { Pencil, Plus, RotateCcw, Search, Trash2, X } from 'lucide-react';

export function Card({ children, className = '' }) {
  return <section className={`rounded-3xl border border-[#d1fae5] bg-white p-3 shadow-[0_10px_30px_-18px_rgba(20,83,45,0.35)] sm:p-5 ${className}`}>{children}</section>;
}

export function PageHeader({ title, subtitle, actionLabel, onAction }) {
  return (
    <div className="mb-4 flex flex-wrap items-start justify-between gap-2 sm:mb-5 sm:gap-3">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-[#064e3b] md:text-2xl">{title}</h1>
        {subtitle && <p className="mt-1 max-w-2xl text-[13px] leading-5 text-[#6b7c72]">{subtitle}</p>}
      </div>
      {actionLabel && (
        <button onClick={onAction} className="inline-flex items-center gap-2 rounded-full bg-[#10b981] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-[#059669]">
          <Plus size={17} /> {actionLabel}
        </button>
      )}
    </div>
  );
}

export function Badge({ children, tone = 'green' }) {
  const tones = {
    green: 'bg-[#d1fae5] text-[#047857]',
    yellow: 'bg-amber-100 text-amber-800',
    red: 'bg-red-100 text-red-700',
    blue: 'bg-sky-100 text-sky-700',
    gray: 'bg-slate-100 text-slate-600',
  };
  return <span className={`inline-flex max-w-full items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] leading-4 font-semibold ${tones[tone] || tones.green}`}>{children}</span>;
}

export function statusTone(status) {
  if (!status) return 'gray';
  const s = String(status).toLowerCase();
  if (String(status) === 'Hadir') return 'green';
  if (s.includes('lunas') || s.includes('aktif') || s.includes('terbit') || s.includes('berhasil') || s.includes('diterima') || s.includes('selesai') || s.includes('terdaftar')) return 'green';
  if (s.includes('belum') || s.includes('proses') || s.includes('verifikasi') || s.includes('seleksi') || s.includes('sakit')) return 'yellow';
  if (s.includes('tempo') || s.includes('izin') || s.includes('nonaktif') || s.includes('alpa')) return 'red';
  return 'blue';
}

export function SearchBox({ value, onChange, placeholder = 'Cari data…' }) {
  return (
    <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-[#d1fae5] bg-[#ecfdf5] px-4 py-2.5 md:max-w-sm">
      <Search size={17} className="shrink-0 text-[#10b981]" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full bg-transparent text-[13px] font-medium text-[#064e3b] outline-none placeholder:text-[#8aa396]" />
    </label>
  );
}

const inputCls = 'w-full rounded-2xl border border-[#d1fae5] bg-[#ecfdf5] px-3 py-2.5 text-[13px] text-[#064e3b] outline-none focus:border-[#10b981] focus:bg-white';
const labelCls = 'mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#047857]';

export function CrudModal({ title, fields, initial = {}, onClose, onSave }) {
  const [values, setValues] = useState(initial);
  const set = (key, v) => setValues((prev) => ({ ...prev, [key]: v }));

  const submit = (e) => {
    e.preventDefault();
    onSave({ ...initial, ...values });
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-[#064e3b]/50" onClick={onClose} />
      <form onSubmit={submit} className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-[#064e3b]">{title}</h2>
          <button type="button" onClick={onClose} className="rounded-full bg-[#ecfdf5] p-2 text-[#064e3b]" aria-label="Tutup"><X size={17} /></button>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          {fields.map((f) => (
            <label key={f.key} className={`block ${f.full ? 'col-span-2' : ''}`}>
              <span className={labelCls}>{f.label}</span>
              {f.type === 'select' ? (
                <select required={f.required} value={values[f.key] ?? ''} onChange={(e) => set(f.key, e.target.value)} className={inputCls}>
                  <option value="">Pilih {f.label}</option>
                  {(f.options || []).map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : f.type === 'textarea' ? (
                <textarea rows={3} value={values[f.key] ?? ''} onChange={(e) => set(f.key, e.target.value)} className={inputCls} placeholder={f.placeholder || ''} />
              ) : (
                <input required={f.required} type={f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : 'text'} value={values[f.key] ?? ''} onChange={(e) => set(f.key, f.type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value)} className={inputCls} placeholder={f.placeholder || ''} />
              )}
            </label>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#064e3b] ring-1 ring-[#d1fae5] hover:bg-[#ecfdf5]">Batal</button>
          <button className="inline-flex items-center gap-2 rounded-full bg-[#10b981] px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 hover:bg-[#059669]"><Plus size={16} /> Simpan</button>
        </div>
      </form>
    </div>
  );
}

export function useCrudModal() {
  const [editing, setEditing] = useState(null);
  return {
    editing,
    openAdd: () => setEditing({ mode: 'add', row: {} }),
    openEdit: (row) => setEditing({ mode: 'edit', row }),
    close: () => setEditing(null),
  };
}

export function DataTable({ columns, rows, searchPlaceholder, onAdd, onEdit, onDelete, onReset, addLabel = 'Tambah', fields = null, title = 'Data' }) {
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(null);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) => Object.values(row).join(' ').toLowerCase().includes(q));
  }, [query, rows]);

  const canCrud = Boolean(onAdd && onEdit && onDelete && fields);
  const openAdd = () => setModal({ mode: 'add', row: {} });
  const openEdit = (row) => setModal({ mode: 'edit', row });
  const save = (values) => {
    if (modal.mode === 'add') onAdd(values);
    else onEdit(modal.row.id, values);
    setModal(null);
  };
  const askDelete = (row) => {
    const name = row.name || row.title || row.student || row.class || row.id;
    if (window.confirm('Hapus data "' + name + '"? Tindakan ini tidak bisa dibatalkan.')) onDelete(row.id);
  };

  return (
    <Card className="overflow-hidden !p-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d1fae5] p-3 sm:gap-3 sm:p-4">
        <SearchBox value={query} onChange={setQuery} placeholder={searchPlaceholder} />
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#6b7c72]">{filtered.length} data ditampilkan</span>
          {onReset && <button type="button" onClick={() => { if (window.confirm('Kembalikan data contoh awal? Perubahan Anda akan hilang.')) onReset(); }} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#064e3b] ring-1 ring-[#d1fae5] hover:bg-[#ecfdf5]"><RotateCcw size={13} /> Contoh awal</button>}
          {canCrud && <button type="button" onClick={openAdd} className="inline-flex items-center gap-1.5 rounded-full bg-[#10b981] px-3.5 py-1.5 text-xs font-semibold text-white shadow hover:bg-[#059669]"><Plus size={14} /> {addLabel}</button>}
        </div>
      </div>
      <div className="overflow-x-auto [-webkit-overflow-scrolling:touch]">
        <table className="w-full min-w-[560px] table-auto text-left text-[13px] sm:min-w-[680px]">
          <thead>
            <tr className="bg-[#ecfdf5] text-[10px] uppercase tracking-wide text-[#047857]">
              {columns.map((col) => <th key={col.key} className="px-3 py-2.5 font-semibold whitespace-nowrap">{col.label}</th>)}
              {canCrud && <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Aksi</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => (
              <tr key={row.id || i} className="border-t border-[#ecfdf5] transition hover:bg-[#ecfdf5]">
                {columns.map((col) => (
                  <td key={col.key} className="max-w-44 px-3 py-2 align-middle text-[13px] leading-5 text-[#33523f]">
                    {col.render ? col.render(row[col.key], row) : (col.badge ? <Badge tone={statusTone(row[col.key])}>{row[col.key]}</Badge> : <span title={String(row[col.key] ?? '')} className="block truncate font-medium">{row[col.key] ?? '—'}</span>)}
                  </td>
                ))}
                {canCrud && (
                  <td className="px-3 py-2 align-middle whitespace-nowrap">
                    <span className="inline-flex gap-1.5">
                      <button type="button" onClick={() => openEdit(row)} className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-200"><Pencil size={12} /> Edit</button>
                      <button type="button" onClick={() => askDelete(row)} className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-200"><Trash2 size={12} /> Hapus</button>
                    </span>
                  </td>
                )}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={columns.length + (canCrud ? 1 : 0)} className="px-4 py-10 text-center text-sm font-semibold text-[#6b7c72]">Tidak ada data yang cocok. Coba kata pencarian lain.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      {modal && (
        <CrudModal
          title={(modal.mode === 'add' ? 'Tambah ' : 'Edit ') + title}
          fields={fields}
          initial={modal.row}
          onClose={() => setModal(null)}
          onSave={save}
        />
      )}
    </Card>
  );
}

export function InfoList({ items, onEdit, onDelete, fields = null, title = 'Info' }) {
  const [modal, setModal] = useState(null);
  const canCrud = Boolean(onEdit && onDelete && fields);
  const save = (values) => { onEdit(modal.id, values); setModal(null); };
  const askDelete = (item) => {
    if (window.confirm('Hapus "' + (item.title || item.id) + '"?')) onDelete(item.id);
  };
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <article key={item.id || item.title} className="rounded-2xl border border-[#d1fae5] bg-[#ecfdf5] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#064e3b]">{item.title}</h3>
            <span className="inline-flex items-center gap-2">
              {(item.category || item.status) && <Badge tone={statusTone(item.status || item.category)}>{item.status || item.category}</Badge>}
              {canCrud && (
                <>
                  <button type="button" onClick={() => setModal(item)} className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-200"><Pencil size={12} /> Edit</button>
                  <button type="button" onClick={() => askDelete(item)} className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-200"><Trash2 size={12} /> Hapus</button>
                </>
              )}
            </span>
          </div>
          {item.message && <p className="mt-1 text-[13px] leading-5 text-[#5f7267]">{item.message}</p>}
          {item.excerpt && <p className="mt-1 text-[13px] leading-5 text-[#5f7267]">{item.excerpt}</p>}
          <p className="mt-2 text-xs font-semibold text-[#10b981]">{item.date || item.time || ''} {item.place ? `· ${item.place}` : ''} {item.target ? `· ${item.target}` : ''}</p>
        </article>
      ))}
      {items.length === 0 && <p className="rounded-2xl border border-dashed border-[#d1fae5] bg-white p-6 text-center text-sm font-medium text-[#6b7c72]">Belum ada data. Tekan tombol tambah untuk membuat data baru.</p>}
      {modal && <CrudModal title={'Edit ' + title} fields={fields} initial={modal} onClose={() => setModal(null)} onSave={save} />}
    </div>
  );
}
