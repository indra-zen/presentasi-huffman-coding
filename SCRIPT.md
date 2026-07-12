# Naskah Video Presentasi: Pengkodean Huffman (Estimasi Waktu: 15-25 Menit)

**Catatan Perekaman:** 
- Naskah ini telah diperpanjang agar durasi presentasi lebih santai dan mendalam (mencapai target 15-20 menit lebih).
- Bicaralah dengan intonasi yang jelas, tidak perlu terlalu terburu-buru. Beri penekanan pada kata-kata yang dicetak tebal.
- Pastikan mic tidak bocor (mute saat tidak berbicara).
- Saat pindah giliran, beri jeda sekitar 1-2 detik agar transisi video atau audio mulus.
- Host layar (yang share screen) harus sinkron mengklik slide sesuai arahan presentator.

**Pembagian Tugas Presentator:**
1. **Indra Pranata**: Slide 1 - 3 (Pembukaan & Pengenalan Masalah)
2. **Muhammad Ikran**: Slide 4 - 5 (Analisis Masalah & Pengenalan Solusi)
3. **Muhammad Yazin Duta**: Slide 6 - 9 (Teori & Konsep Dasar)
4. **Andhica Hamlan**: Slide 10 - 13 (Langkah-langkah Algoritma)
5. **Muhammad Ainur Fiqri**: Slide 14 - 18 (Simulasi & Studi Kasus)
6. **Muhammad Rizky Hidayatullah**: Slide 19 - 20 (Implementasi Nyata & Kesimpulan)

---

## Bagian 1: Indra Pranata

**[Slide 1: Title]**
"Halo semuanya, Assalamualaikum Warahmatullahi Wabarakatuh. Selamat pagi, siang, atau malam bagi teman-teman dan bapak/ibu dosen yang sedang menonton video presentasi ini. Selamat datang. Pada kesempatan kali ini, kami akan mempresentasikan dan membedah sebuah materi tentang salah satu algoritma yang sangat legendaris dan sangat penting di dunia ilmu komputer, yaitu **Pengkodean Huffman** atau yang sering kita sebut sebagai *Huffman Coding*. Singkatnya, algoritma ini adalah sebuah teknik kompresi data tanpa hilang atau *lossless compression*. Apa itu kompresi data dan kenapa kita sangat membutuhkannya? Kita akan bahas tuntas di presentasi ini."

**[Slide 2: Group Intro]**
"Namun sebelum kita masuk lebih dalam ke materi utama, ada pepatah tak kenal maka tak sayang. Maka izinkanlah kami memperkenalkan diri terlebih dahulu. Kami dari Kelompok 4. Saya sendiri Indra Pranata yang akan membuka presentasi ini. Dan di video ini, saya tentunya tidak sendiri, saya ditemani oleh rekan-rekan kelompok saya yang luar biasa, yaitu: Muhammad Ikran, Muhammad Yazin Duta, Andhica Hamlan, Muhammad Ainur Fiqri, dan juga Muhammad Rizky Hidayatullah. Kami semua akan bergantian menjelaskan materi ini dari sudut pandang yang berbeda-beda agar mudah dipahami."

**[Slide 3: Masalahnya?]**
"Mari kita mulai presentasi ini dari sebuah pertanyaan yang paling mendasar: Mengapa sih kita butuh yang namanya kompresi data? 
Coba bayangkan, di era digital saat ini, kita memproduksi jutaan gigabyte data setiap detiknya. Mulai dari teks, dokumen, gambar, hingga video. Masalah terbesarnya adalah saat kita berurusan dengan data yang ukurannya raksasa ini, memori penyimpanan kita terbatas, dan *bandwidth* atau kuota internet untuk mengirim data tersebut juga sangat terbatas dan mahal. Jika kita menyimpan data-data tersebut secara mentah-mentah apa adanya, file tersebut akan mengonsumsi terlalu banyak memori komputer kita. Kita butuh cara untuk mengecilkan ukuran data tersebut, tanpa menghilangkan secuil pun informasi di dalamnya. Nah, untuk penjelasan lebih detail mengenai akar masalah dari memori ini, akan dilanjutkan oleh rekan saya, Ikran. Silakan, Ikran."

---

## Bagian 2: Muhammad Ikran

**[Slide 4: Kode ASCII 8-Bit]**
"Terima kasih banyak, Indra atas pembukaannya. Baik, teman-teman, mari kita bedah kenapa memori yang dibutuhkan untuk sebuah teks bisa menjadi sangat besar. 
Standar sistem yang biasa digunakan oleh komputer kita untuk mengenali dan menyimpan karakter atau huruf adalah menggunakan kode ASCII. Dalam sistem ASCII murni ini, setiap karakter, apapun itu, mutlak memakan ruang memori sebesar 8 bit atau 1 byte. 

Sebagai contoh, ketika kita mengetik huruf 'A', komputer menyimpannya dalam 8 bit, yaitu (01000001). Ketika kita mengetik huruf 'Z', komputer juga menggunakan 8 bit. Spasi? 8 bit juga. 
Lalu, di mana letak masalahnya? Coba kita bayangkan sebuah buku cerita. Di dalam buku tersebut, huruf vokal seperti 'A', 'I', 'E' mungkin akan muncul ribuan kali. Sedangkan huruf konsonan yang jarang dipakai seperti 'Z', 'Q', atau 'X', mungkin hanya muncul satu atau dua kali saja. Tetapi, sistem ASCII tetap memberikan porsi ruangan memori yang sama rata sebesar 8 bit untuk semua huruf, tidak peduli dia sering muncul atau jarang. Analogi sederhananya, ini seperti kita memberikan ukuran kamar yang sama besarnya untuk seorang anak balita dan untuk sebuah keluarga besar beranggotakan 10 orang. Ini tentu saja merupakan sebuah pemborosan kapasitas memori yang sangat signifikan, bukan?"

**[Slide 5: Solusinya: Variable Length]**
"Lalu, apa solusi cerdas dari masalah pemborosan ini? Solusinya adalah beralih dari sistem yang kaku. Alih-alih menggunakan panjang bit yang tetap atau *fixed-length* seperti ASCII yang memukul rata semuanya dengan 8 bit, kita bisa menggunakan sistem *Variable Length* atau panjang bit yang bervariasi. 

Logika dan konsepnya sebenarnya sangat sederhana namun jenius: Kita berikan kode bit yang *pendek* (misalnya hanya 2 atau 3 bit) untuk karakter-karakter yang *paling sering* muncul. Dan sebaliknya, kita berikan kode bit yang *panjang* (mungkin 5 atau 6 bit) untuk karakter-karakter yang *jarang* muncul. 
Dengan menerapkan sistem keadilan berbasis frekuensi ini, secara keseluruhan, total memori yang terpakai untuk menyimpan seluruh teks akan menjadi jauh, jauh lebih kecil. Nah, pertanyaan selanjutnya, bagaimana konsep *variable length* ini bisa diciptakan dan diwujudkan secara matematis? Rekan saya, Yazin, akan menceritakan sejarah dan teori di baliknya. Silakan, Yazin."

---

## Bagian 3: Muhammad Yazin Duta

**[Slide 6: Siapa Huffman?]**
"Terima kasih banyak, Ikran. Konsep brilian tentang menghemat memori tadi ternyata memiliki sejarah yang sangat unik. Algoritma ini diciptakan oleh seorang mahasiswa Ph.D di MIT bernama David A. Huffman pada tahun 1952. 
Cerita uniknya adalah, saat itu Profesornya yang bernama Robert Fano memberikan pilihan kepada mahasiswanya: 'Kalian boleh memilih untuk mengikuti ujian akhir, ATAU mengerjakan sebuah tugas makalah tentang mencari metode pengkodean biner yang paling efisien'. David Huffman, karena tidak ingin ikut ujian akhir, memilih tugas makalah tersebut. Berbulan-bulan ia kesulitan dan hampir menyerah untuk membuang tugasnya ke tempat sampah demi belajar untuk ujian akhir. Namun di saat-saat terakhir, ia tiba-tiba menemukan ide solusinya. Solusi dari mahasiswa ini bahkan terbukti lebih efisien dari temuan sang profesor sendiri, dan lebih efisien dari pionir teori informasi, Claude Shannon. Sejak saat itu, algoritma ini dinamakan *Huffman Coding*."

**[Slide 7: Algoritma Greedy]**
"Lalu, bagaimana sih cara kerja algoritma yang sangat bersejarah ini? Huffman Coding pada dasarnya adalah salah satu implementasi paling sukses dari **Algoritma Greedy** atau kalau diterjemahkan adalah algoritma serakah. Algoritma Greedy adalah jenis algoritma yang selalu mencari langkah yang paling optimal, paling murah, atau paling menguntungkan pada saat itu juga, tanpa memikirkan konsekuensi panjangnya. 
Dalam kasus Huffman, ia membangun sebuah struktur data berbentuk 'pohon' atau tree dari bawah ke atas (bottom-up). Sifat *greedy*-nya terlihat dari cara algoritma ini akan *selalu* mengambil dua karakter dengan frekuensi kemunculan *terkecil* untuk digabungkan terlebih dahulu di setiap langkahnya."

**[Slide 8: Sifat Bebas Awalan / Prefix-Free]**
"Satu hal yang sangat krusial dan wajib dipahami dari pengkodean variable-length ini adalah sifatnya yang *Prefix-Free* atau bebas awalan. Bayangkan, jika panjang kode kita berbeda-beda (ada yang 2 bit, ada yang 5 bit), bagaimana cara komputer tahu kapan suatu huruf berakhir dan huruf berikutnya dimulai? Komputer kan hanya membaca deretan angka 0 dan 1 yang bersambung panjang.
Misalnya, jika huruf A kita beri kode '0' dan huruf B kita beri kode '01'. Saat mesin membaca deretan bit '010', itu bisa berarti B lalu A, atau bisa juga berarti A, A, A. Terjadi tabrakan, ini sangat ambigu. 
Nah, struktur pohon Huffman secara otomatis menyelesaikan masalah ini dengan memastikan *tidak ada* satu pun kode karakter yang menjadi awalan (prefix) dari kode karakter lainnya. Sehingga saat file tersebut dibaca ulang atau *decoding* (didekompresi), komputer bisa memecah deretan bit tersebut dengan sangat presisi dan mutlak terbaca tanpa ada ambiguitas sedikitpun."

**[Slide 9: Entropi]**
"Karena kejeniusannya ini, efisiensi dari Huffman Coding sangatlah luar biasa. Ia sangat mendekati batas rasio kompresi optimal secara teori matematika yang disebut sebagai batas Entropi Shannon. Singkat kata, jika kita ingin melakukan kompresi data yang berbasis pada frekuensi karakter per karakter, metode Huffman ini adalah rajanya dan masih tidak terkalahkan. Selanjutnya, bagaimana tepatnya langkah-langkah algoritma ini menyusun pohon tersebut? Mari kita bedah lebih dalam bersama Andhica. Silakan, Andhica."

---

## Bagian 4: Andhica Hamlan

**[Slide 10: Langkah 1]**
"Terima kasih, Yazin atas penjelasan teorinya yang sangat mendalam. Di bagian ini, kita akan melihat lebih teknis bagaimana algoritma Huffman Coding bekerja menyusun struktur pohonnya, langkah demi langkah. 

Langkah pertama yang dilakukan algoritma ini sangatlah sederhana: Proses *Scanning*. Komputer akan membaca seluruh file atau teks kita dari awal sampai akhir, lalu komputer akan menghitung atau mendata frekuensi kemunculan dari masing-masing karakter. Misalnya, dalam satu kalimat, ia menghitung berapa kali huruf 'A' muncul, berapa kali huruf 'B' muncul, bahkan tanda baca dan spasi pun dihitung frekuensi kemunculannya secara spesifik."

**[Slide 11: Langkah 2]**
"Masuk ke langkah kedua. Setelah semua frekuensi dari setiap karakter berhasil didapatkan dan direkap, kita akan memasukkan setiap karakter tersebut ke dalam sebuah struktur data yang disebut *Priority Queue* atau Antrean Prioritas. Di dalam sistem antrean ini, karakter-karakter tersebut tidak dibiarkan berantakan, melainkan langsung diurutkan secara otomatis berdasarkan nilai frekuensinya, dari yang paling kecil (yang paling jarang muncul) diletakkan di paling depan atau paling bawah, hingga ke yang frekuensinya paling besar."

**[Slide 12: Langkah 3]**
"Sekarang kita masuk ke langkah ketiga, yang mana ini adalah inti atau jantung dari perulangan algoritmanya. Ingat sifat *Greedy* yang dijelaskan Yazin tadi? Di tahap ini, algoritma akan mengambil 2 node teratas dari antrean prioritas tadi, yang mana itu berarti mengambil 2 karakter dengan frekuensi kemunculan *paling kecil*. 

Kemudian, kita gabungkan kedua node terkecil ini menjadi sebuah Node Parent (node induk) yang baru. Nilai frekuensi dari Node Parent ini adalah hasil penjumlahan dari kedua node anaknya. Setelah digabungkan, kedua node anak tadi dikeluarkan dari antrean, dan Node Parent yang baru jadi ini kita masukkan *kembali* ke dalam Antrean Prioritas untuk diurutkan ulang bersama node-node yang lain."

**[Slide 13: Langkah 4]**
"Terakhir, langkah keempat. Kita hanya perlu mengulangi proses langkah ketiga tadi secara terus menerus. Ambil dua nilai terkecil, gabungkan, masukkan parent-nya ke antrean. Ambil dua terkecil lagi, gabungkan lagi. Proses perulangan ini terus berjalan sampai di dalam antrean kita pada akhirnya hanya tersisa 1 buah node tunggal saja. Node terakhir yang menyatukan semuanya ini akan menjadi Root (akar puncak), dan Voila! Pohon Huffman kita telah selesai dibangun dan siap digunakan untuk mengonversi karakter menjadi kode biner. 

Mungkin jika hanya didengar secara teori agak membingungkan ya. Untuk melihat gambaran ini secara visual agar jauh lebih mudah dipahami, rekan saya Fiqri akan memandu kita dalam sesi simulasi interaktif di slide berikutnya. Silakan, Fiqri."

---

## Bagian 5: Muhammad Ainur Fiqri

**[Slide 14 - 18: Simulasi MATEMATIKA]**
"Terima kasih, Andhica. Benar sekali, teori akan lebih mudah dipahami kalau kita melihat prakteknya langsung. Mari kita lihat implementasinya melalui sebuah studi kasus yang cukup sederhana. Kita akan mencoba mengompresi kata 'MATEMATIKA'. Di layar saat ini, kita sudah menyediakan sebuah simulasi visual yang interaktif."

*(Untuk yang memegang kendali layar/host: Mohon klik tombol "Lanjut" setiap kali Fiqri memberikan aba-aba "Langkah selanjutnya")*

*   "Langkah pertama, **[Host: Klik Lanjut]** kita lakukan *scanning* dan hitung frekuensi tiap karakter penyusun kata 'MATEMATIKA' yang terdiri dari 10 huruf. Hasilnya bisa kita lihat, kita dapatkan huruf A muncul 3 kali, M muncul 2 kali, T 2 kali, E 1 kali, I 1 kali, dan K 1 kali."
*   "Langkah selanjutnya, **[Host: Klik Lanjut]** kita terapkan *Priority Queue*. Node-node huruf ini akan disusun secara terpisah, dan kita posisikan yang paling kecil di bagian depan untuk siap digabungkan."
*   "Langkah selanjutnya, **[Host: Klik Lanjut]** kita mulai proses *Greedy*-nya. Sistem mengambil 2 node paling kecil, misalnya E yang bernilai 1 dan I yang bernilai 1. Keduanya digabungkan menjadi node parent bernilai 2. Kemudian algoritma mengecek lagi mana dua yang terkecil selanjutnya? Proses penggabungan dan percabangan ini akan terus diulang dan membentuk rantai ke atas untuk huruf K, lalu M, T, dan A."
*   "Langkah selanjutnya, **[Host: Klik Lanjut]** setelah semua proses penggabungan selesai dan tidak ada node yang tersisa, ini adalah bentuk representasi final dari Pohon Huffman kita. Akar utama atau Root berada di paling atas dengan nilai total 10, yang mana melambangkan total seluruh huruf dari kata 'MATEMATIKA'."
*   "Langkah terakhir, **[Host: Klik Lanjut]** ini adalah proses pemberian kodenya. Setiap cabang pohon yang mengarah ke kiri kita beri nilai bit 0, dan cabang yang mengarah ke kanan kita beri nilai bit 1. Dari atas root kita telusuri ke bawah untuk setiap huruf, dan kita hasilkan tabel kodenya. 

Coba perhatikan baik-baik di tabel sebelah kanan. Huruf 'A', karena dia paling sering muncul, dia berada dekat dengan root dan hanya mendapat kode pendek '10', artinya ia hanya butuh 2 bit memori. Bandingkan dengan huruf 'E' yang paling jarang muncul, posisinya jauh di bawah dan mendapat kode panjang '1110', yang artinya butuh 4 bit memori. Sifat adil inilah yang menghemat ruang."

"Sekarang mari kita buktikan secara matematis penghematannya. Jika kita menggunakan standar ASCII murni, kata 'MATEMATIKA' yang berisi 10 huruf dikali 8 bit per huruf, sama dengan total 80 bit memori. 
Tapi dengan Huffman Coding, kita jumlahkan bit barunya: A (3x2 bit), M (2x2 bit), T (2x2 bit), lalu sisanya huruf yang 4 bit. Total keseluruhannya ternyata hanya membutuhkan 25 bit saja! Bayangkan, dari 80 bit turun drastis menjadi 25 bit. Kita berhasil menghemat kapasitas memori sekitar 68,75 persen! Sebuah angka yang sangat masif. 
Lalu pertanyaannya, bagaimana dampak dari efisiensi algoritma ini di dunia komputer yang sebenarnya? Hal ini akan dibahas sebagai penutup oleh rekan saya, Rizky. Silakan, Rizky."

---

## Bagian 6: Muhammad Rizky Hidayatullah

**[Slide 19: Implementasi Nyata]**
"Terima kasih banyak, Fiqri atas simulasinya yang sangat jelas. Penghematan memori sebesar nyaris 70% pada teks kecil tentu adalah angka yang fantastis, apalagi jika diterapkan pada file yang ukurannya bergiga-giga. Lalu, mungkin teman-teman bertanya, di mana algoritma yang berumur lebih dari 70 tahun ini digunakan di dunia nyata saat ini? Apakah sudah usang? 

Jawabannya: Sama sekali tidak. Algoritma Huffman justru berada tersembunyi hampir di mana-mana di dalam perangkat yang Anda gunakan saat menonton video ini. 
Apakah kalian sering menggunakan file arsip seperti `.ZIP` atau `.GZ` (GZIP) untuk mengirim tugas? Format kompresi standar tersebut menggunakan algoritma turunan yang disebut DEFLATE. Algoritma DEFLATE ini sejatinya adalah gabungan di mana Huffman Coding bekerja sama dengan algoritma LZ77. 
Tidak hanya teks, format media seperti gambar `.JPEG`, foto `.PNG`, bahkan file musik `.MP3` juga sangat bergantung pada algoritma Huffman pada tahap akhir kompresinya untuk memampatkan dan meminimalisir ukuran file sebelum disimpan ke memori HP atau laptop kita. Jadi, tanpa Huffman, dunia digital kita akan jauh lebih lambat dan memakan banyak sekali memori."

**[Slide 20: Kesimpulan]**
"Sebagai kesimpulan dan penutup dari video presentasi kelompok kami:
1. Yang pertama, Pengkodean Huffman atau Huffman Coding adalah teknik yang sangat efisien, adil, dan elegan untuk melakukan kompresi, tidak hanya teks, namun juga berbagai tipe data lainnya dengan menggunakan prinsip *variable-length bit*.
2. Yang kedua, sifat utamanya yaitu *Prefix-Free* memastikan bahwa meskipun panjang bitnya bervariasi, data dapat dikembalikan atau diekstrak persis seperti wujud aslinya (lossless), tanpa ada cacat, data yang hilang, ataupun ambiguitas sedikitpun.
3. Dan yang ketiga, terlepas dari fakta bahwa umurnya yang sudah mencapai 70 tahun lebih semenjak ditemukan sebagai tugas kuliah, fondasi logika yang diletakkan oleh David Huffman tetap berdiri kokoh menjadi tulang punggung dari banyak algoritma kompresi modern yang kita gunakan setiap hari di era internet ini."

"Baiklah, sekian pemaparan materi dari video presentasi tentang Algoritma Huffman Coding dari kami Kelompok 4. Harapan kami, semoga penjelasan, teori, dan simulasi yang kami sampaikan dapat dimengerti dengan mudah dan memberikan wawasan baru bagi teman-teman semua. Mohon maaf apabila ada kekurangan atau salah kata selama penyampaian. Terima kasih banyak atas waktu Anda untuk menonton presentasi ini dari awal hingga akhir, dan Wassalamualaikum Warahmatullahi Wabarakatuh."

