export type Word = {
  token: string; role: string; case: string; sign: string; reason: string;
  relation: string; detail: string; acceptedRoles?: string[];
};
export type Lesson = {
  id: string; level: number; title: string; difficulty: string; topic: string;
  text: string; instruction: string; words: Word[];
};
const mk = (id:string, level:number, title:string, difficulty:string, topic:string, text:string, words:Word[]):Lesson =>
  ({id,level,title,difficulty,topic,text,instruction:"Analisis setiap kata: tentukan kedudukan, hukum i'rab, tanda i'rab, dan alasan nahwunya.",words});

export const lessons: Lesson[] = [
mk("l1-01",1,"Jumlah ismiyah sederhana","Pemula","Mubtada' dan khabar","الطَّالِبُ مُجْتَهِدٌ",[
{token:"الطَّالِبُ",role:"مبتدأ",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Karena menjadi pokok pembicaraan dalam jumlah ismiyah.",relation:"مبتدأ ← خبر",detail:"Isim yang berada di awal jumlah ismiyah dan membutuhkan khabar untuk menyempurnakan makna."},
{token:"مُجْتَهِدٌ",role:"خبر",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Karena menjadi khabar bagi mubtada' الطَّالِبُ.",relation:"خبر المبتدأ",detail:"Khabar menyempurnakan informasi tentang mubtada'. Khabar mufrad berstatus marfu'."}
]),
mk("l2-01",2,"Fi'il, fa'il, dan maf'ul bih","Pemula","Jumlah fi'liyah","قَرَأَ الطَّالِبُ الْكِتَابَ",[
{token:"قَرَأَ",role:"فعل ماض",case:"مبني على الفتح",sign:"الفتحة",reason:"Fi'il madhi pada asalnya mabni di atas fathah.",relation:"فعل + فاعل + مفعول به",detail:"Fi'il menunjukkan perbuatan yang telah terjadi."},
{token:"الطَّالِبُ",role:"فاعل",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Menjadi pelaku dari fi'il قَرَأَ.",relation:"فاعل الفعل قَرَأَ",detail:"Fa'il adalah isim marfu' yang menunjukkan pelaku perbuatan."},
{token:"الْكِتَابَ",role:"مفعول به",case:"منصوب",sign:"الفتحة الظاهرة",reason:"Menjadi objek yang dikenai perbuatan membaca.",relation:"مفعول به للفعل قَرَأَ",detail:"Maf'ul bih adalah isim manshub yang menerima tindakan fi'il muta'addi."}
]),
mk("l3-01",3,"Jar majrur dalam jumlah","Pemula","Huruf jar","ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَةِ",[
{token:"ذَهَبَ",role:"فعل ماض",case:"مبني على الفتح",sign:"الفتحة",reason:"Fi'il madhi mabni di atas fathah.",relation:"الفعل",detail:"Menunjukkan perbuatan pergi yang telah terjadi."},
{token:"الْوَلَدُ",role:"فاعل",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Menjadi pelaku dari ذَهَبَ.",relation:"فاعل ذَهَبَ",detail:"Fa'il menjelaskan siapa yang melakukan perbuatan."},
{token:"إِلَى",role:"حرف جر",case:"مبني لا محل له",sign:"السكون",reason:"إلى adalah huruf jar yang menjarkan isim sesudahnya.",relation:"حرف جر + اسم مجرور",detail:"Huruf jar tidak memiliki mahal i'rab; ia memengaruhi kata setelahnya."},
{token:"الْمَدْرَسَةِ",role:"اسم مجرور",case:"مجرور",sign:"الكسرة الظاهرة",reason:"Didahului huruf jar إِلَى.",relation:"مجرور بإلى",detail:"Isim setelah huruf jar berstatus majrur."}
]),
mk("l4-01",4,"Na'at dan man'ut","Dasar","Na'at","جَاءَ الطَّالِبُ الْمُجْتَهِدُ",[
{token:"جَاءَ",role:"فعل ماض",case:"مبني على الفتح",sign:"الفتحة",reason:"Fi'il madhi mabni.",relation:"فعل + فاعل",detail:"Kata kerja yang menunjukkan datang."},
{token:"الطَّالِبُ",role:"فاعل",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Menjadi pelaku dari جَاءَ.",relation:"منعوت",detail:"Isim yang diterangkan oleh na'at sesudahnya."},
{token:"الْمُجْتَهِدُ",role:"نعت",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Na'at mengikuti man'ut dalam i'rab; الطَّالِبُ berstatus marfu'.",relation:"نعت يتبع المنعوت",detail:"Na'at mengikuti man'ut dalam i'rab, definiteness, gender, jumlah, dan kasus yang relevan."}
]),
mk("l5-01",5,"Kalimat dengan keterangan tempat","Dasar","Zharaf","وَقَفَ الْمُعَلِّمُ أَمَامَ الْفَصْلِ",[
{token:"وَقَفَ",role:"فعل ماض",case:"مبني على الفتح",sign:"الفتحة",reason:"Fi'il madhi mabni.",relation:"الفعل",detail:"Menunjukkan perbuatan berdiri."},
{token:"الْمُعَلِّمُ",role:"فاعل",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Pelaku dari وَقَفَ.",relation:"فاعل",detail:"Menunjukkan orang yang melakukan perbuatan."},
{token:"أَمَامَ",role:"ظرف مكان",case:"منصوب",sign:"الفتحة الظاهرة",reason:"Zharaf makan menunjukkan tempat terjadinya perbuatan dan umumnya manshub.",relation:"ظرف متعلق بالفعل وَقَفَ",detail:"أمامَ menjadi zharaf sekaligus mudhaf."},
{token:"الْفَصْلِ",role:"مضاف إليه",case:"مجرور",sign:"الكسرة الظاهرة",reason:"Menjadi mudhaf ilaih bagi أَمَامَ.",relation:"مضاف إليه",detail:"Mudhaf ilaih berstatus majrur."}
]),
mk("l6-01",6,"Idhafah dan susunan bertingkat","Menengah","Idhafah","قَرَأَ طَالِبُ الْعِلْمِ كِتَابَ النَّحْوِ",[
{token:"قَرَأَ",role:"فعل ماض",case:"مبني على الفتح",sign:"الفتحة",reason:"Fi'il madhi mabni di atas fathah.",relation:"فعل الجملة",detail:"Fi'il menjadi inti jumlah fi'liyah."},
{token:"طَالِبُ",role:"فاعل",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Menjadi pelaku قَرَأَ dan sekaligus mudhaf.",relation:"فاعل وهو مضاف",detail:"Kata ini berstatus marfu' sebagai fa'il; kedudukannya sebagai mudhaf tidak mengubah i'rab."},
{token:"الْعِلْمِ",role:"مضاف إليه",case:"مجرور",sign:"الكسرة الظاهرة",reason:"Menjadi mudhaf ilaih dari طَالِبُ.",relation:"مضاف إليه",detail:"Idhafah menghubungkan mudhaf dengan mudhaf ilaih."},
{token:"كِتَابَ",role:"مفعول به",case:"منصوب",sign:"الفتحة الظاهرة",reason:"Menjadi objek dari قَرَأَ dan mudhaf kepada النحوِ.",relation:"مفعول به وهو مضاف",detail:"Kedudukan utamanya manshub sebagai maf'ul bih."},
{token:"النَّحْوِ",role:"مضاف إليه",case:"مجرور",sign:"الكسرة الظاهرة",reason:"Menjadi mudhaf ilaih dari كِتَابَ.",relation:"مضاف إليه",detail:"Menjelaskan jenis kitab yang dibaca."}
]),
mk("l7-01",7,"Athaf dalam jumlah fi'liyah","Menengah","Athaf","حَضَرَ الْمُعَلِّمُ وَالطَّالِبُ",[
{token:"حَضَرَ",role:"فعل ماض",case:"مبني على الفتح",sign:"الفتحة",reason:"Fi'il madhi mabni.",relation:"فعل",detail:"Menunjukkan peristiwa hadir."},
{token:"الْمُعَلِّمُ",role:"فاعل",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Pelaku pertama dari حَضَرَ.",relation:"معطوف عليه",detail:"Menjadi fa'il dan menjadi ma'thuf 'alaih."},
{token:"وَ",role:"حرف عطف",case:"مبني لا محل له",sign:"الفتح",reason:"Huruf waw menghubungkan dua unsur yang memiliki hubungan athaf.",relation:"أداة العطف",detail:"Ma'thuf mengikuti i'rab ma'thuf 'alaih."},
{token:"الطَّالِبُ",role:"معطوف",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Mengikuti الْمُعَلِّمُ yang marfu' sebagai fa'il.",relation:"معطوف على الْمُعَلِّمُ",detail:"Ma'thuf mengikuti hukum i'rab ma'thuf 'alaih."}
]),
mk("l8-01",8,"Inna dan isim-khabarnya","Menengah","Inna wa akhawatuha","إِنَّ الطَّالِبَ الْمُجْتَهِدَ نَاجِحٌ",[
{token:"إِنَّ",role:"حرف توكيد ونصب",case:"مبني لا محل له",sign:"الفتح",reason:"إِنَّ termasuk huruf nasikh yang menashabkan isim dan merafa'kan khabar.",relation:"عامل ناسخ",detail:"Masuk pada jumlah ismiyah dan mengubah hukum mubtada' menjadi isim inna."},
{token:"الطَّالِبَ",role:"اسم إنّ",case:"منصوب",sign:"الفتحة الظاهرة",reason:"Menjadi isim إِنَّ.",relation:"اسم إنّ",detail:"Isim inna berstatus manshub."},
{token:"الْمُجْتَهِدَ",role:"نعت",case:"منصوب",sign:"الفتحة الظاهرة",reason:"Na'at mengikuti man'ut الطَّالِبَ yang manshub.",relation:"نعت اسم إنّ",detail:"Na'at mengikuti man'ut dalam hukum i'rab."},
{token:"نَاجِحٌ",role:"خبر إنّ",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Menjadi khabar إِنَّ yang berstatus marfu'.",relation:"خبر إنّ",detail:"Khabar inna tetap marfu'."}
]),
mk("l9-01",9,"Kana dan khabarnya","Menengah","Kana wa akhawatuha","كَانَ الْجَوُّ جَمِيلًا فِي الصَّبَاحِ",[
{token:"كَانَ",role:"فعل ماض ناقص",case:"مبني على الفتح",sign:"الفتحة",reason:"Kana termasuk fi'il naqish yang merafa'kan isim dan menashabkan khabar.",relation:"ناسخ",detail:"Membutuhkan isim dan khabar untuk menyempurnakan makna."},
{token:"الْجَوُّ",role:"اسم كان",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Menjadi isim كَانَ.",relation:"اسم كان",detail:"Isim kana berstatus marfu'."},
{token:"جَمِيلًا",role:"خبر كان",case:"منصوب",sign:"الفتحة الظاهرة",reason:"Menjadi khabar كَانَ.",relation:"خبر كان",detail:"Khabar kana berstatus manshub."},
{token:"فِي",role:"حرف جر",case:"مبني لا محل له",sign:"السكون",reason:"Huruf jar yang menjarkan isim setelahnya.",relation:"جار ومجرور",detail:"Membentuk keterangan waktu sesuai konteks."},
{token:"الصَّبَاحِ",role:"اسم مجرور",case:"مجرور",sign:"الكسرة الظاهرة",reason:"Didahului فِي.",relation:"متعلق بجميلًا أو بمحذوف",detail:"Frasa jar-majrur menjadi keterangan waktu; keterkaitannya dapat dijelaskan menurut analisis konteks."}
]),
mk("l10-01",10,"Jumlah panjang dengan beberapa unsur","Menengah","Integrasi nahwu","إِنَّ الطَّالِبَ الْمُجْتَهِدَ يَقْرَأُ كِتَابَ النَّحْوِ فِي الْمَكْتَبَةِ",[
{token:"إِنَّ",role:"حرف توكيد ونصب",case:"مبني لا محل له",sign:"الفتح",reason:"Termasuk huruf nasikh.",relation:"عامل ناسخ",detail:"Menashabkan isim dan merafa'kan khabar."},
{token:"الطَّالِبَ",role:"اسم إنّ",case:"منصوب",sign:"الفتحة الظاهرة",reason:"Menjadi isim إِنَّ.",relation:"اسم إنّ",detail:"Isim inna manshub."},
{token:"الْمُجْتَهِدَ",role:"نعت",case:"منصوب",sign:"الفتحة الظاهرة",reason:"Mengikuti الطَّالِبَ sebagai na'at.",relation:"نعت اسم إنّ",detail:"Na'at mengikuti man'ut."},
{token:"يَقْرَأُ",role:"فعل مضارع",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Tidak didahului amil nashab atau jazm.",relation:"جملة فعلية في محل رفع خبر إنّ",detail:"Jumlah fi'liyah يقرأ كتاب النحو في المكتبة menjadi khabar inna dalam محل رفع."},
{token:"كِتَابَ",role:"مفعول به",case:"منصوب",sign:"الفتحة الظاهرة",reason:"Objek dari يَقْرَأُ.",relation:"مفعول به وهو مضاف",detail:"Maf'ul bih manshub sekaligus mudhaf."},
{token:"النَّحْوِ",role:"مضاف إليه",case:"مجرور",sign:"الكسرة الظاهرة",reason:"Mudhaf ilaih dari كِتَابَ.",relation:"مضاف إليه",detail:"Menjelaskan kitab yang dibaca."},
{token:"فِي",role:"حرف جر",case:"مبني لا محل له",sign:"السكون",reason:"Huruf jar.",relation:"جار ومجرور",detail:"Memasukkan isim sesudahnya ke dalam keadaan jar."},
{token:"الْمَكْتَبَةِ",role:"اسم مجرور",case:"مجرور",sign:"الكسرة الظاهرة",reason:"Didahului فِي.",relation:"متعلق بالفعل يقرأ",detail:"Keterangan tempat yang terkait dengan perbuatan membaca."}
])
];

const topics = [
["Mubtada' dan khabar","Fi'il, fa'il, maf'ul bih","Jar majrur","Na'at dan man'ut","Zharaf dan idhafah"],
["Idhafah kompleks","Athaf dan ma'thuf","Taukid dan badal","Inna wa akhawatuha","Kana wa akhawatuha"],
["Fi'il mudhari'","Amil nashab","Amil jazm","Hal dan tamyiz","Maf'ul-maf'ul"],
["Jumlah shilah","Jumlah syarthiyah","Jumlah mahal i'rab","Jumlah la mahal","Mashdar mu'awwal"],
["Tanaazu'","Isytighal","Ta'liq dan ilgha'","Hadfz dan taqdir","Tarkib bertingkat"],
["Teks turats","Analisis balaghah-nahwu","I'rab ayat pilihan","Ikhtilaf wajah i'rab","Ujian analisis menyeluruh"]
];
const labels = ["Fondasi","Dasar Menengah","Menengah","Lanjutan","Mahir","Master"];
export const levels = Array.from({length:30},(_,i)=>({
  level:i+1, stage:labels[Math.floor(i/5)], topic:topics[Math.floor(i/5)][i%5],
  difficulty:i<5?"Pemula":i<10?"Dasar":i<15?"Menengah":i<20?"Lanjutan":i<25?"Mahir":"Sangat sulit",
  available:i<10
}));
export function getLesson(level:number):Lesson {
  const found=lessons.find(x=>x.level===level);
  if(found) return found;
  const topic=levels[level-1]?.topic ?? "Analisis i'rab";
  return mk(`l${level}-practice`,level,`Tantangan ${topic}`,levels[level-1]?.difficulty ?? "Lanjutan",topic,
    "يَجْتَهِدُ الطَّالِبُ فِي دِرَاسَةِ النَّحْوِ لِيَفْهَمَ تَرَاكِيبَ اللُّغَةِ الْعَرَبِيَّةِ",
    [
      {token:"يَجْتَهِدُ",role:"فعل مضارع",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Tidak didahului amil nashab atau jazm.",relation:"فعل الجملة",detail:"Fi'il mudhari' pada asalnya marfu' jika tidak dimasuki amil."},
      {token:"الطَّالِبُ",role:"فاعل",case:"مرفوع",sign:"الضمة الظاهرة",reason:"Menjadi pelaku dari يَجْتَهِدُ.",relation:"فاعل",detail:"Fa'il adalah isim marfu'."},
      {token:"فِي",role:"حرف جر",case:"مبني لا محل له",sign:"السكون",reason:"Huruf jar.",relation:"جار ومجرور",detail:"Huruf jar memengaruhi isim sesudahnya."},
      {token:"دِرَاسَةِ",role:"اسم مجرور",case:"مجرور",sign:"الكسرة الظاهرة",reason:"Didahului فِي dan menjadi mudhaf.",relation:"اسم مجرور وهو مضاف",detail:"Isim majrur karena huruf jar."},
      {token:"النَّحْوِ",role:"مضاف إليه",case:"مجرور",sign:"الكسرة الظاهرة",reason:"Menjadi mudhaf ilaih dari دِرَاسَةِ.",relation:"مضاف إليه",detail:"Mudhaf ilaih berstatus majrur."},
      {token:"لِيَفْهَمَ",role:"فعل مضارع منصوب",case:"منصوب",sign:"الفتحة الظاهرة",reason:"Didahului لام التعليل yang menashabkan fi'il mudhari'.",relation:"لام التعليل + فعل مضارع",detail:"Fi'il mudhari' manshub setelah lam ta'lil menurut analisis yang digunakan."},
      {token:"تَرَاكِيبَ",role:"مفعول به",case:"منصوب",sign:"الفتحة الظاهرة",reason:"Objek dari يَفْهَمَ.",relation:"مفعول به وهو مضاف",detail:"Menjadi objek pemahaman dan mudhaf."},
      {token:"اللُّغَةِ",role:"مضاف إليه",case:"مجرور",sign:"الكسرة الظاهرة",reason:"Menjadi mudhaf ilaih dari تَرَاكِيبَ.",relation:"مضاف إليه",detail:"Mudhaf ilaih majrur."},
      {token:"الْعَرَبِيَّةِ",role:"نعت",case:"مجرور",sign:"الكسرة الظاهرة",reason:"Na'at mengikuti اللُّغَةِ yang majrur.",relation:"نعت مجرور",detail:"Na'at mengikuti man'ut dalam i'rab."}
    ]);
}
