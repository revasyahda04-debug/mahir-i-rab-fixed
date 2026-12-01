import Link from "next/link";
export default function Header(){return <header className="sticky top-0 z-20 border-b border-emerald-900/10 bg-white/90 backdrop-blur">
  <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
    <Link href="/" className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-900 text-xl text-white arabic">إ</div><div><div className="font-extrabold tracking-tight">ITQĀN AL-I'RĀB</div><div className="text-[11px] text-slate-500">Laboratorium Analisis Nahwu</div></div></Link>
    <nav className="flex gap-5 text-sm font-semibold text-slate-600"><Link href="/#level" className="hover:text-emerald-800">Level</Link><Link href="/materi" className="hover:text-emerald-800">Materi</Link></nav>
  </div>
</header>}
