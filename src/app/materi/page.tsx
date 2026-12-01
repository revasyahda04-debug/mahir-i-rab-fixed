import Header from "@/components/Header";
const topics=[
["المبتدأ والخبر","Mubtada' adalah isim yang menjadi pokok pembicaraan, sedangkan khabar menyempurnakan informasi tentangnya. Keduanya pada bentuk asalnya marfu'.","الْعِلْمُ نَافِعٌ"],
["الفاعل","Fa'il adalah isim marfu' yang menunjukkan pelaku perbuatan. Fa'il dapat berupa isim zhahir atau dhamir.","حَضَرَ الْمُعَلِّمُ"],
["المفعول به","Maf'ul bih adalah isim manshub yang dikenai tindakan fi'il muta'addi.","قَرَأَ الطَّالِبُ الْكِتَابَ"],
["النعت والمنعوت","Na'at menerangkan sifat man'ut. Na'at mengikuti man'ut dalam i'rab, ma'rifah-nakirah, gender, dan jumlah sesuai kaidahnya.","جَاءَ الطَّالِبُ الْمُجْتَهِدُ"],
["الإضافة","Idhafah adalah penyandaran satu isim kepada isim lain. Mudhaf ilaih berstatus majrur.","كِتَابُ الطَّالِبِ"],
["إن وأخواتها","Inna dan kelompoknya menashabkan isim serta merafa'kan khabar.","إِنَّ الْعِلْمَ نَافِعٌ"],
["كان وأخواتها","Kana dan kelompoknya merafa'kan isim serta menashabkan khabar.","كَانَ الْجَوُّ مُعْتَدِلًا"],
["الجملة التي لها محل من الإعراب","Sebagian jumlah menempati posisi i'rab dalam kalimat yang lebih besar, misalnya jumlah yang menjadi khabar atau shilah sesuai rinciannya.","عَلِمْتُ أَنَّكَ مُجْتَهِدٌ"]
];
export default function Materi(){return <><Header/><main className="mx-auto max-w-4xl px-5 py-12"><p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-700">Pusat belajar</p><h1 className="mt-2 text-4xl font-extrabold">Materi dasar i'rab</h1><p className="mt-3 text-slate-600">Ringkasan awal untuk membantu memahami pola analisis. Pendalaman materi tersedia bertahap dalam pengembangan bank materi.</p><div className="mt-8 space-y-4">{topics.map(([ar,id,ex],i)=><article key={ar} className="rounded-2xl border border-slate-200 bg-white p-6"><div className="flex items-start gap-4"><span className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-800">{i+1}</span><div className="flex-1"><h2 className="text-xl font-bold">{id}</h2><p className="mt-2 leading-7 text-slate-600">{ex}</p><p className="arabic mt-4 text-2xl text-right text-emerald-950">{ar}</p></div></div></article>)}</div></main></>}
