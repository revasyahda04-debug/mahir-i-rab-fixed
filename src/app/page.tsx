import Link from "next/link";
import Header from "@/components/Header";
import { levels } from "@/data/lessons";
export default function Home(){
 const stages=["Fondasi","Dasar Menengah","Menengah","Lanjutan","Mahir","Master"];
 return <><Header/><main className="mx-auto max-w-6xl px-5 pb-20">
  <section className="relative mt-8 overflow-hidden rounded-[2rem] bg-emerald-950 px-7 py-14 text-white md:px-14 md:py-20">
   <div className="absolute -right-12 -top-20 text-[18rem] leading-none text-white/[0.045] arabic">إعراب</div>
   <div className="relative max-w-2xl"><span className="rounded-full border border-emerald-300/30 px-3 py-1 text-xs text-emerald-200">Belajar • Berlatih • Menguasai</span>
    <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">Pahami struktur.<br/><span className="text-emerald-300">Kuasai i'rab.</span></h1>
    <p className="mt-5 max-w-xl leading-7 text-emerald-100/80">Asah kemampuan menganalisis kalimat bahasa Arab, kata demi kata. Dari kaidah dasar hingga susunan nahwu yang kompleks.</p>
    <a href="#level" className="mt-8 inline-flex rounded-xl bg-emerald-300 px-6 py-3 font-bold text-emerald-950 hover:bg-emerald-200">Mulai belajar <span className="ml-2">→</span></a>
   </div>
  </section>
  <section className="grid gap-4 py-8 sm:grid-cols-3">
   {[["30","Level bertahap"],["Per kata","Analisis mendalam"],["Gratis","Akses tanpa login"]].map(([a,b])=><div key={a} className="rounded-2xl border border-slate-200 bg-white p-5"><div className="text-2xl font-extrabold text-emerald-900">{a}</div><div className="mt-1 text-sm text-slate-500">{b}</div></div>)}
  </section>
  <section id="level" className="scroll-mt-24 pt-8">
   <div className="mb-7 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-700">Jalur pembelajaran</p><h2 className="mt-2 text-3xl font-extrabold">Pilih levelmu</h2></div><span className="text-sm text-slate-500">30 level tersedia</span></div>
   <div className="space-y-8">{stages.map((stage,si)=><div key={stage}><div className="mb-3 flex items-center gap-3"><h3 className="font-bold">{si+1}. {stage}</h3><div className="h-px flex-1 bg-slate-200"/></div>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{levels.slice(si*5,si*5+5).map(l=><Link href={`/latihan/${l.level}`} key={l.level} className={`rounded-2xl border p-4 transition hover:-translate-y-1 hover:shadow-md ${l.available?"border-emerald-200 bg-white":"border-slate-200 bg-slate-100/70"}`}>
     <div className="flex items-center justify-between"><span className="text-xs font-bold text-emerald-700">LEVEL {l.level}</span><span className="text-xs text-slate-400">{l.available?"●":"○"}</span></div>
     <div className="mt-3 min-h-10 font-bold leading-snug">{l.topic}</div><div className="mt-3 text-xs text-slate-500">{l.difficulty}</div>
     <div className="mt-4 text-xs font-bold text-emerald-800">{l.available?"Mulai latihan →":"Mode tantangan →"}</div>
    </Link>)}</div></div>)}</div>
  </section>
  <section className="mt-14 rounded-3xl bg-white p-7 md:p-10"><div className="grid gap-7 md:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-700">Metode latihan</p><h2 className="mt-2 text-2xl font-extrabold">Bukan sekadar memilih jawaban</h2><p className="mt-3 leading-7 text-slate-600">Tentukan kedudukan kata, hukum i'rab, tanda i'rab, dan alasan gramatikalnya. Setelah dikirim, pelajari pembahasan dan hubungan setiap unsur kalimat.</p></div><div className="grid grid-cols-2 gap-3">{["Kedudukan kata","Hukum i'rab","Tanda i'rab","Alasan nahwu"].map(x=><div key={x} className="rounded-xl bg-emerald-50 p-4 text-sm font-bold text-emerald-950">✓ {x}</div>)}</div></div></section>
 </main><footer className="border-t bg-white py-8 text-center text-xs text-slate-500">ITQĀN AL-I'RĀB · Platform belajar terbuka untuk semua</footer></>;
}
