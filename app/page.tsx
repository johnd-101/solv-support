import { prisma } from "@/lib/prisma";
import NoteCard from "@/components/NoteCard";
import NoteForm from "@/components/NoteForm";
import ThemeToggle from "@/components/ThemeToggle";

export const dynamic = "force-dynamic";

export default async function Home() {
  const notes = await prisma.note.findMany({ orderBy: [{ pinned: "desc" }, { updatedAt: "desc" }] });
  const pinnedCount = notes.filter((n: any) => n.pinned).length

  return (
    <main className="min-h-screen bg-[#fcfcf9] dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <div className="max-w-5xl mx-auto p-6">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Solv & Notes</h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">{notes.length} notes • {pinnedCount} pinned</p>
          </div>
          <ThemeToggle />
        </header>

        {/* COLORFUL INFO CARDS WITH HEAVY SHADOWS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="group relative p-5 rounded-[20px] bg-gradient-to-br from-violet-500 via-indigo-500 to-indigo-600 text-white shadow-[0_10px_40px_rgba(99,102,241,0.4)] hover:shadow-[0_15px_50px_rgba(99,102,241,0.5)] hover:-translate-y-1 transition-all duration-300 border border-white/20">
            <div className="absolute inset-0 rounded-[20px] bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <p className="relative text-[11px] font-semibold tracking-widest opacity-80 uppercase">Total Notes</p>
            <p className="relative text-4xl font-black mt-2 tracking-tight">{notes.length}</p>
            <p className="relative text-xs mt-3 opacity-80 flex items-center gap-1">📌 {pinnedCount} pinned • {notes.length - pinnedCount} active</p>
          </div>
          
          <div className="group relative p-5 rounded-[20px] bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 text-white shadow-[0_10px_40px_rgba(16,185,129,0.4)] hover:shadow-[0_15px_50px_rgba(16,185,129,0.5)] hover:-translate-y-1 transition-all duration-300 border border-white/20">
            <div className="absolute inset-0 rounded-[20px] bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <p className="relative text-[11px] font-semibold tracking-widest opacity-80 uppercase">Last Activity</p>
            <p className="relative text-xl font-bold mt-2">{notes[0] ? new Date(notes[0].updatedAt).toLocaleDateString() : 'No notes yet'}</p>
            <p className="relative text-xs mt-3 opacity-80">✨ Keep the streak going</p>
          </div>
          
          <div className="group relative p-5 rounded-[20px] bg-gradient-to-br from-orange-400 via-pink-500 to-rose-500 text-white shadow-[0_10px_40px_rgba(244,63,94,0.4)] hover:shadow-[0_15px_50px_rgba(244,63,94,0.5)] hover:-translate-y-1 transition-all duration-300 border border-white/20">
            <div className="absolute inset-0 rounded-[20px] bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <p className="relative text-[11px] font-semibold tracking-widest opacity-80 uppercase">Quick Stats</p>
            <p className="relative text-2xl font-black mt-2">{Math.round(notes.reduce((acc: number, n: any) => acc + (n.content?.length || 0), 0) / 100) / 10}k chars</p>
            <p className="relative text-xs mt-3 opacity-80">📝 {notes.reduce((acc: number, n: any) => acc + (n.title?.split(' ').length || 0), 0)} words total</p>
          </div>
        </div>

        <NoteForm />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {notes.map((n) => <NoteCard key={n.id} note={n} />)}
        </div>

        {notes.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-flex p-6 rounded-3xl bg-white dark:bg-zinc-900 border dark:border-zinc-800 shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
              <p className="text-zinc-500 dark:text-zinc-400">No notes yet. Create your first one above 👆</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
