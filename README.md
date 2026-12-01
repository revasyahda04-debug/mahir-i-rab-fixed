# إتقان الإعراب — Itqan al-I'rab

Aplikasi fullstack latihan analisis i'rab bahasa Arab, tanpa login dan dapat diakses publik.

## Fitur
- 30 level bertahap (6 tahap × 5 level).
- Latihan satu kalimat Arab dengan analisis per kata.
- Isian manual: kedudukan, hukum i'rab, tanda i'rab, dan alasan.
- Evaluasi jawaban di sisi server, pembahasan kata demi kata, dan skor.
- Materi ringkas, progres lokal di browser, dan mode tantangan.
- API route untuk mengambil level dan mengirim jawaban.
- Data contoh tersedia di `src/data/lessons.ts`; aplikasi tetap bisa berjalan tanpa database eksternal.

## Menjalankan lokal
1. Pasang Node.js 18.17+.
2. Ekstrak ZIP, buka folder proyek.
3. Jalankan:
   ```bash
   npm install
   npm run dev
   ```
4. Buka http://localhost:3000

## Deploy ke Vercel
1. Upload repository ini ke GitHub.
2. Import repository di Vercel.
3. Framework akan terdeteksi sebagai Next.js. Build command: `npm run build`.
4. Deploy. Tidak perlu environment variable untuk mode demo.

## Mengaktifkan Supabase (opsional)
Aplikasi ini memakai data latihan statis terstruktur agar bisa langsung dijalankan. Untuk penyimpanan konten dinamis, isi `.env.local` dari `.env.example`, lalu jalankan SQL di `supabase/schema.sql`.
Catatan: jangan menaruh service-role key di frontend. Tabel bacaan dapat dibaca publik; jangan menyimpan data pribadi karena aplikasi memang tanpa akun.

## Menambah soal
Edit `src/data/lessons.ts`. Setiap lesson berisi:
- `id`, `level`, `title`, `difficulty`, `text`
- `words`: token Arab per kata, jawaban acuan, dan pembahasan
- `acceptedRoles`, `acceptedCases`, `acceptedSigns`: daftar jawaban yang diterima

Jawaban siswa tidak harus identik secara redaksional; sistem memeriksa kategori utama dan menyediakan pembahasan. Untuk variasi wajah i'rab, tambahkan alternatif yang telah diverifikasi ahli.

## Struktur
- `src/app`: halaman Next.js dan API routes
- `src/components`: komponen antarmuka
- `src/data`: bank soal
- `src/lib`: evaluasi dan Supabase client
- `supabase/schema.sql`: skema opsional
