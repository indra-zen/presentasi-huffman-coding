# Naskah Presentasi: Pengkodean Huffman (Estimasi Waktu: 20-25 Menit)

**Pembagian Tugas Presentator:**
1. **Indra Pranata**: Slide 1 - 3 (Pembukaan & Pengenalan Masalah)
2. **Muhammad Ikran**: Slide 4 - 5 (Analisis Masalah & Pengenalan Solusi)
3. **Muhammad Yazin Duta**: Slide 6 - 9 (Teori & Konsep Dasar)
4. **Andhica Hamlan**: Slide 10 - 13 (Langkah-langkah Algoritma)
5. **Muhammad Ainur Fiqri**: Slide 14 - 18 (Simulasi & Studi Kasus)
6. **Muhammad Rizky Hidayatullah**: Slide 19 - 20 (Implementasi Nyata & Kesimpulan)

---

## Bagian 1: Indra Pranata (Estimasi: 3 Menit)

**[Slide 1: Title]**
"Assalamualaikum Warahmatullahi Wabarakatuh dan selamat pagi/siang semuanya. Terima kasih atas waktu yang diberikan. Pada kesempatan kali ini, kami akan mempresentasikan materi tentang salah satu algoritma yang sangat penting di dunia ilmu komputer, yaitu **Pengkodean Huffman** atau *Huffman Coding*. Algoritma ini adalah teknik kompresi data tanpa hilang atau *lossless compression*."

**[Slide 2: Group Intro]**
"Sebelum kita masuk ke materi, perkenalkan kami dari Kelompok 4. Saya sendiri Indra Pranata, dan presentasi ini akan dibawakan bersama rekan-rekan saya: Muhammad Ikran, Muhammad Yazin Duta, Andhica Hamlan, Muhammad Ainur Fiqri, dan Muhammad Rizky Hidayatullah."

**[Slide 3: Masalahnya?]**
"Mari kita mulai dari sebuah pertanyaan mendasar: Mengapa kita butuh kompresi data? Masalah terbesarnya adalah saat kita berurusan dengan file teks atau data yang berukuran besar. Jika kita menyimpannya secara mentah-mentah, file tersebut membutuhkan terlalu banyak memori. Untuk lebih detail mengenai masalah ini, akan dijelaskan oleh rekan saya, Muhammad Ikran. Silakan."

---

## Bagian 2: Muhammad Ikran (Estimasi: 3 Menit)

**[Slide 4: Kode ASCII 8-Bit]**
"Terima kasih, Indra. Mengapa memori yang dibutuhkan bisa sangat besar? Standar yang biasa kita gunakan untuk menyimpan karakter adalah kode ASCII, di mana setiap karakter mutlak memakan ruang sebesar 8 bit atau 1 byte. 
Misalnya, karakter 'A' menggunakan 8 bit (01000001), dan karakter 'Z' juga menggunakan 8 bit. Masalahnya, meskipun di sebuah buku huruf 'A' muncul 1000 kali dan huruf 'Z' hanya muncul 1 kali, sistem tetap memberikan porsi memori yang sama rata. Ini tentu saja merupakan sebuah pemborosan kapasitas memori."

**[Slide 5: Solusinya: Variable Length]**
"Lalu, apa solusinya? Alih-alih menggunakan panjang bit yang tetap atau *fixed-length* seperti ASCII, kita bisa menggunakan *Variable Length* atau panjang bit yang bervariasi. 
Logikanya sederhana: Kita berikan kode bit yang *pendek* untuk karakter yang paling sering muncul, dan kode bit yang *panjang* untuk karakter yang jarang muncul. Dengan cara ini, secara keseluruhan memori yang terpakai akan jauh lebih kecil. Nah, bagaimana konsep ini diwujudkan? Yazin akan menjelaskan teorinya."

---

## Bagian 3: Muhammad Yazin Duta (Estimasi: 4 Menit)

**[Slide 6: Siapa Huffman?]**
"Terima kasih, Ikran. Konsep brilian tadi diwujudkan oleh seorang mahasiswa MIT bernama David A. Huffman pada tahun 1952. Uniknya, beliau menemukan algoritma ini bukan sebagai proyek riset besar, melainkan sebagai alternatif tugas agar terbebas dari ujian akhir di kelas teori informasi. Algoritma yang ia temukan kemudian terbukti sebagai metode kompresi paling efisien untuk kelasnya."

**[Slide 7: Algoritma Greedy]**
"Bagaimana cara kerjanya? Huffman Coding pada dasarnya adalah implementasi dari **Algoritma Greedy** atau algoritma serakah. Algoritma ini selalu mencari langkah optimal pada saat itu juga. Ia membangun sebuah 'pohon' (tree) dari bawah ke atas (bottom-up), di mana ia akan selalu mengambil dua frekuensi terkecil untuk digabungkan di setiap langkahnya."

**[Slide 8: Sifat Bebas Awalan / Prefix-Free]**
"Satu hal yang sangat krusial dari pengkodean ini adalah sifat *Prefix-Free* atau bebas awalan. Jika panjang kode kita berbeda-beda, bagaimana komputer tahu kapan satu huruf berakhir dan huruf lain dimulai? 
Misal, jika A=0 dan B=01, saat mesin membaca '010', itu bisa berarti B dan A, atau A, A, A. Ini ambigu. Huffman menyelesaikan ini dengan memastikan tidak ada kode yang menjadi awalan dari kode lainnya, sehingga saat proses dekompresi atau *decoding*, hasilnya akan mutlak tanpa ambiguitas."

**[Slide 9: Entropi]**
"Efisiensi dari Huffman Coding ini sangat luar biasa. Ia sangat mendekati batas rasio kompresi optimal secara teori yang disebut sebagai batas Entropi Shannon. Singkatnya, untuk melakukan kompresi berbasis frekuensi karakter demi karakter, Huffman adalah rajanya. Selanjutnya, langkah-langkah algoritmanya akan di-breakdown oleh Andhica."

---

## Bagian 4: Andhica Hamlan (Estimasi: 4 Menit)

**[Slide 10: Langkah 1]**
"Terima kasih, Yazin. Mari kita bedah bagaimana Huffman Coding bekerja langkah demi langkah. 
Langkah pertama sangat sederhana: Kita baca seluruh file atau teks kita, lalu kita hitung frekuensi kemunculan dari masing-masing karakter. Berapa kali 'A' muncul, berapa kali spasi muncul, dan seterusnya."

**[Slide 11: Langkah 2]**
"Langkah kedua, setelah semua frekuensi didapatkan, kita masukkan setiap karakter tersebut ke dalam sebuah *Priority Queue* atau Antrean Prioritas. Antrean ini diurutkan dari nilai frekuensi yang paling kecil hingga yang paling besar."

**[Slide 12: Langkah 3]**
"Langkah ketiga adalah inti dari algoritmanya. Kita ambil 2 node teratas dari antrean, yang berarti 2 frekuensi yang paling kecil. Kita gabungkan kedua node ini menjadi sebuah Node Parent yang baru, di mana nilai frekuensinya adalah jumlah dari kedua node anaknya. Setelah digabungkan, node parent ini kita masukkan kembali ke dalam Antrean Prioritas."

**[Slide 13: Langkah 4]**
"Langkah keempat, kita ulangi proses mengambil dua nilai terkecil dan menggabungkannya, terus menerus, sampai di dalam antrean hanya tersisa 1 node saja. Node terakhir ini akan menjadi Root, dan Pohon Huffman kita telah selesai dibangun! Untuk melihat ini secara visual, Fiqri akan memandu kita dalam simulasinya."

---

## Bagian 5: Muhammad Ainur Fiqri (Estimasi: 5 Menit)

**[Slide 14 - 18: Simulasi MATEMATIKA]**
"Terima kasih, Andhica. Mari kita lihat implementasinya melalui studi kasus kata 'MATEMATIKA'. Di sini kita memiliki sebuah simulasi interaktif."

*(Praktekkan simulasi di layar: klik tombol "Lanjut" setiap kali berpindah langkah)*

*   **[Langkah 1: Klik Lanjut]** "Pertama, kita hitung frekuensi 'MATEMATIKA'. Terdapat huruf A(3), M(2), T(2), E(1), I(1), K(1)."
*   **[Langkah 2: Klik Lanjut]** "Kedua, kita urutkan dari yang terkecil di bawah. Kita bisa lihat node terpisah yang siap digabungkan."
*   **[Langkah 3: Klik Lanjut]** "Ketiga, kita ambil 2 terkecil. Misalnya E dan I, kita gabungkan menjadi node parent bernilai 2. Proses ini (secara logika) diulang terus untuk K, lalu M, T, dan A."
*   **[Langkah 4: Klik Lanjut]** "Keempat, setelah semuanya tergabung, ini adalah representasi final dari Pohon Huffman kita. Akar (Root) berada di atas dengan nilai total 10."
*   **[Langkah 5: Klik Lanjut]** "Terakhir, kita berikan nilai bit 0 dan 1 pada cabang pohon untuk menghasilkan tabel kodenya. Bisa dilihat di tabel kanan, huruf A mendapat kode pendek (10) yang hanya butuh 2 bit. Bandingkan dengan huruf E yang mendapat kode panjang (1110) yang butuh 4 bit."

"Mari kita lihat hasil penghematannya. Jika menggunakan ASCII, 10 huruf dikali 8 bit sama dengan 80 bit. Tapi dengan Huffman, kita hanya membutuhkan 25 bit. Kita berhasil menghemat kapasitas memori sekitar 68 persen! Dampak dari algoritma ini di dunia nyata akan dibahas oleh Rizky."

---

## Bagian 6: Muhammad Rizky Hidayatullah (Estimasi: 3 Menit)

**[Slide 19: Implementasi Nyata]**
"Terima kasih, Fiqri. Penghematan sebesar nyaris 70% tentu angka yang fantastis. Di mana algoritma ini digunakan di dunia nyata? Jawabannya: Hampir di mana-mana. 
Format kompresi standar seperti `.ZIP` dan `.GZ` (GZIP) menggunakan algoritma turunan yang disebut DEFLATE, di mana Huffman Coding bekerja sama dengan algoritma LZ77. Bahkan format gambar standar seperti `.JPEG` juga menggunakan algoritma Huffman pada tahap akhir kompresinya untuk meminimalisir ukuran file."

**[Slide 20: Kesimpulan]**
"Sebagai kesimpulan dari presentasi kelompok kami:
1. Pengkodean Huffman adalah teknik yang sangat efisien dan elegan untuk melakukan kompresi teks atau data.
2. Sifatnya yang *Prefix-Free* memastikan data dapat dikembalikan seperti semula (lossless) tanpa ada cacat atau ambiguitas sedikitpun.
3. Terlepas dari umurnya yang sudah mencapai 70 tahun lebih, fondasi yang diletakkan David Huffman tetap menjadi tulang punggung algoritma kompresi modern yang kita gunakan setiap hari di smartphone dan komputer kita."

"Sekian presentasi dari Kelompok 4. Terima kasih atas perhatiannya, jika ada pertanyaan kami persilakan. Wassalamualaikum Warahmatullahi Wabarakatuh."
