import React from 'react';
import { Simulation } from '../components/Simulation';

export const slides = [
  // Slide 1: TITLE
  {
    bgColor: 'bg-[#FFFF00]',
    content: (
      <div className="flex flex-col items-center gap-6 text-center">
        <h1 className="text-8xl font-black uppercase tracking-tighter bg-white px-8 py-6 border-8 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] leading-none transform -rotate-2 hover:rotate-0 transition-transform">
          PENGKODEAN<br/><span className="text-[#FF00FF]">HUFFMAN</span>
        </h1>
        <p className="text-3xl font-bold bg-black text-[#ADFF2F] px-6 py-3 border-4 border-black mt-4 shadow-[8px_8px_0px_0px_rgba(255,0,255,1)]">
          TEKNIK KOMPRESI DATA TANPA HILANG
        </p>
      </div>
    )
  },
  // Slide 2: GROUP INTRO
  {
    bgColor: 'bg-[#00FFFF]',
    content: (
      <div className="flex flex-col items-center gap-10 w-full max-w-6xl">
        <h2 className="text-6xl font-black uppercase bg-white px-6 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          WANTED: KELOMPOK 4
        </h2>
        <div className="grid grid-cols-3 gap-8 w-full">
          {[
            { name: "Indra Pranata", nim: "24.50.047" },
            { name: "Muhammad Ikran", nim: "24.50.037" },
            { name: "Muhammad Yazin Duta", nim: "24.50.036" },
            { name: "Andhica Hamlan", nim: "24.50.046" },
            { name: "Muhammad Ainur Fiqri", nim: "24.50.068" },
            { name: "Muhammad Rizky Hidayatullah", nim: "24.51.056" }
          ].map((member, idx) => (
            <div key={idx} className="bg-[#ADFF2F] border-4 border-black p-4 flex flex-col items-center gap-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 transition-transform">
              <div className="w-24 h-24 bg-white border-4 border-black flex items-center justify-center font-black text-4xl overflow-hidden grayscale">
                <img src={`https://api.dicebear.com/9.x/pixel-art/svg?seed=${member.name}`} alt="Avatar" />
              </div>
              <div className="text-center">
                <p className="font-black text-xl uppercase leading-tight">{member.name}</p>
                <p className="font-bold text-lg bg-white border-2 border-black px-2 mt-2 inline-block">{member.nim}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  },
  // Slide 3: The Problem 1
  {
    bgColor: 'bg-[#FF00FF]',
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-5xl text-center">
        <h2 className="text-7xl font-black uppercase bg-black text-white px-8 py-4 border-8 border-black shadow-[12px_12px_0px_0px_rgba(255,255,0,1)]">
          MASALAHNYA?
        </h2>
        <div className="bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
          <p className="text-5xl font-black leading-tight uppercase">
            File teks dan data butuh <span className="text-red-600 bg-yellow-200 px-2">TERLALU BANYAK MEMORI</span> untuk disimpan!
          </p>
        </div>
      </div>
    )
  },
  // Slide 4: The Problem 2
  {
    bgColor: 'bg-white',
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-5xl">
        <h2 className="text-6xl font-black bg-[#ADFF2F] px-6 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform -rotate-1">
          KODE ASCII 8-BIT
        </h2>
        <div className="flex gap-10 mt-8">
          <div className="bg-[#FFFF00] border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-md flex flex-col gap-4">
            <h3 className="text-3xl font-black underline">KARAKTER 'A'</h3>
            <p className="text-xl font-bold">Selalu menggunakan 8 bit: <br/><span className="text-3xl bg-black text-white p-1 mt-2 inline-block">01000001</span></p>
          </div>
          <div className="bg-[#00FFFF] border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-md flex flex-col gap-4">
            <h3 className="text-3xl font-black underline">KARAKTER 'Z'</h3>
            <p className="text-xl font-bold">Selalu menggunakan 8 bit: <br/><span className="text-3xl bg-black text-white p-1 mt-2 inline-block">01011010</span></p>
          </div>
        </div>
        <p className="text-3xl font-black mt-8 text-center bg-black text-white p-4">
          Bahkan jika 'A' muncul 1000x dan 'Z' cuma 1x, ukurannya SAMA!
        </p>
      </div>
    )
  },
  // Slide 5: The Problem 3 (Solution Intro)
  {
    bgColor: 'bg-[#ADFF2F]',
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-4xl text-center">
        <h2 className="text-6xl font-black bg-[#FF00FF] text-white px-6 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          SOLUSINYA: VARIABLE LENGTH
        </h2>
        <div className="bg-white border-4 border-black p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-6">
          <p className="text-4xl font-black leading-tight uppercase">
            Beri kode <span className="bg-[#FFFF00] px-2">PENDEK</span> untuk karakter yang sering muncul.
          </p>
          <p className="text-4xl font-black leading-tight uppercase">
            Beri kode <span className="bg-[#00FFFF] px-2">PANJANG</span> untuk karakter yang jarang muncul.
          </p>
        </div>
      </div>
    )
  },
  // Slide 6: Theory 1 (David A. Huffman)
  {
    bgColor: 'bg-[#FFFF00]',
    content: (
      <div className="flex items-center gap-10 w-full max-w-5xl">
        <div className="flex-1 bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="text-6xl font-black mb-6 border-b-8 border-black pb-4 uppercase">Siapa Huffman?</h2>
          <p className="text-3xl font-bold leading-relaxed mb-4">
            Ditemukan oleh <span className="bg-[#ADFF2F] px-2">David A. Huffman</span> pada tahun 1952 saat beliau masih mahasiswa di MIT!
          </p>
          <p className="text-2xl font-bold bg-black text-white p-4">Daripada mengerjakan ujian akhir, dia menemukan algoritma ini.</p>
        </div>
        <div className="w-1/3 aspect-square bg-[#00FFFF] border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center relative overflow-hidden">
           {/* Placeholder for Huffman portrait, using pixel art for brutalist vibe */}
           <img src="https://api.dicebear.com/9.x/bottts/svg?seed=Huffman" alt="David Huffman abstract" className="w-full h-full object-cover" />
           <div className="absolute bottom-0 w-full bg-black text-white font-black text-center py-2 text-xl">1952</div>
        </div>
      </div>
    )
  },
  // Slide 7: Theory 2 (Greedy)
  {
    bgColor: 'bg-[#FF00FF]',
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-5xl text-center">
        <h2 className="text-6xl font-black bg-white px-8 py-4 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] uppercase">
          Algoritma Greedy
        </h2>
        <div className="bg-[#ADFF2F] border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] mt-8">
          <p className="text-4xl font-black leading-relaxed">
            Huffman Coding adalah algoritma <span className="bg-white px-2 border-2 border-black">GREEDY</span> (Serakah).
          </p>
          <p className="text-3xl font-bold mt-6 text-left">
            Ia membangun pohon dari bawah ke atas (bottom-up), selalu menggabungkan dua frekuensi terkecil terlebih dahulu pada setiap langkah.
          </p>
        </div>
      </div>
    )
  },
  // Slide 8: Theory 3 (Prefix-Free)
  {
    bgColor: 'bg-[#00FFFF]',
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-6xl text-center">
        <h2 className="text-6xl font-black bg-white px-8 py-4 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] uppercase">
          SIFAT BEBAS AWALAN
        </h2>
        <h3 className="text-3xl font-bold bg-black text-white px-4 py-2 transform rotate-1">(PREFIX-FREE PROPERTY)</h3>
        <div className="flex gap-8 mt-6 w-full">
          <div className="flex-1 bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-left">
            <h4 className="text-3xl font-black text-red-600 mb-4 border-b-4 border-black pb-2">SALAH</h4>
            <p className="text-2xl font-bold font-mono">A = 0</p>
            <p className="text-2xl font-bold font-mono">B = 01</p>
            <p className="text-2xl font-bold mt-4">Jika ada bit <span className="bg-yellow-200 px-1">010</span>, apakah itu "B" dan "A", atau "A", "A", "A"? Ambigu!</p>
          </div>
          <div className="flex-1 bg-[#ADFF2F] border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-left">
            <h4 className="text-3xl font-black text-green-700 mb-4 border-b-4 border-black pb-2">BENAR (HUFFMAN)</h4>
            <p className="text-2xl font-bold font-mono">A = 0</p>
            <p className="text-2xl font-bold font-mono">B = 10</p>
            <p className="text-2xl font-bold font-mono">C = 11</p>
            <p className="text-2xl font-bold mt-4">Tidak ada kode yang menjadi awalan dari kode lainnya. Jelas dan pasti saat di-decode!</p>
          </div>
        </div>
      </div>
    )
  },
  // Slide 9: Theory 4 (Entropy)
  {
    bgColor: 'bg-white',
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-5xl text-center">
        <h2 className="text-7xl font-black uppercase bg-[#FFFF00] px-8 py-4 border-8 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)]">
          ENTROPI
        </h2>
        <p className="text-4xl font-bold bg-[#FF00FF] text-white p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] leading-snug">
          Huffman Coding sangat mendekati batas Teoritis Shannon (Entropy) untuk rasio kompresi optimal berdasarkan frekuensi karakter.
        </p>
      </div>
    )
  },
  // Slide 10: Algo 1
  {
    bgColor: 'bg-[#ADFF2F]',
    content: (
      <div className="flex flex-col items-start justify-center h-full w-full max-w-4xl gap-8">
         <h2 className="text-6xl font-black bg-white px-4 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">LANGKAH 1</h2>
         <p className="text-5xl font-black uppercase leading-tight">
           Hitung <span className="bg-black text-white px-2">frekuensi</span> kemunculan setiap karakter dalam file/teks.
         </p>
      </div>
    )
  },
  // Slide 11: Algo 2
  {
    bgColor: 'bg-[#FF00FF]',
    content: (
      <div className="flex flex-col items-end text-right justify-center h-full w-full max-w-4xl gap-8 ml-auto">
         <h2 className="text-6xl font-black bg-white px-4 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">LANGKAH 2</h2>
         <p className="text-5xl font-black uppercase leading-tight text-white">
           Buat <span className="bg-[#FFFF00] text-black px-2">Priority Queue</span> (Antrean Prioritas) berdasarkan frekuensi terkecil.
         </p>
      </div>
    )
  },
  // Slide 12: Algo 3
  {
    bgColor: 'bg-[#00FFFF]',
    content: (
      <div className="flex flex-col items-start justify-center h-full w-full max-w-5xl gap-8">
         <h2 className="text-6xl font-black bg-white px-4 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">LANGKAH 3</h2>
         <div className="bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
           <p className="text-4xl font-black uppercase leading-tight mb-4">
             Ambil 2 node dengan frekuensi <span className="bg-red-500 text-white px-2">TERKECIL</span>.
           </p>
           <p className="text-3xl font-bold">
             Gabungkan menjadi satu Node Parent dengan nilai total frekuensi keduanya. Masukkan kembali ke antrean.
           </p>
         </div>
      </div>
    )
  },
  // Slide 13: Algo 4
  {
    bgColor: 'bg-[#FFFF00]',
    content: (
      <div className="flex flex-col items-center justify-center h-full w-full max-w-5xl gap-8 text-center">
         <h2 className="text-6xl font-black bg-white px-4 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform rotate-2">LANGKAH 4</h2>
         <p className="text-5xl font-black uppercase leading-tight">
           Ulangi sampai hanya tersisa <span className="bg-[#ADFF2F] px-4 py-2 border-4 border-black inline-block transform -rotate-3 mt-4">1 NODE (ROOT)</span>. Pohon selesai!
         </p>
      </div>
    )
  },
  // Slide 14: SIMULATION (Handles slides 14-18 conceptually)
  { bgColor: 'bg-white', content: <Simulation /> },
  // Slide 15: Implementasi Nyata
  {
    bgColor: 'bg-[#ADFF2F]',
    content: (
      <div className="flex flex-col items-center gap-10 w-full max-w-5xl text-center">
        <h2 className="text-6xl font-black bg-black text-white px-8 py-4 border-4 border-black shadow-[12px_12px_0px_0px_rgba(255,0,255,1)] uppercase">
          IMPLEMENTASI NYATA
        </h2>
        <div className="grid grid-cols-3 gap-8 w-full mt-8">
          <div className="bg-white border-4 border-black flex flex-col items-center justify-center py-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFFF00] transition-colors">
            <span className="text-6xl font-black">.ZIP</span>
            <span className="text-2xl font-bold mt-2">DEFLATE</span>
          </div>
          <div className="bg-white border-4 border-black flex flex-col items-center justify-center py-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:bg-[#00FFFF] transition-colors">
            <span className="text-6xl font-black">.GZ</span>
            <span className="text-2xl font-bold mt-2">GZIP</span>
          </div>
          <div className="bg-white border-4 border-black flex flex-col items-center justify-center py-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FF00FF] hover:text-white transition-colors">
            <span className="text-6xl font-black">.JPEG</span>
            <span className="text-2xl font-bold mt-2">GAMBAR</span>
          </div>
        </div>
        <p className="text-3xl font-bold bg-white border-4 border-black px-6 py-4 mt-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          Huffman Coding jarang digunakan sendirian, biasanya digabung dengan <span className="font-black text-[#FF00FF]">LZ77</span> (menjadi algoritma DEFLATE).
        </p>
      </div>
    )
  },
  // Slide 16: Kesimpulan & Referensi
  {
    bgColor: 'bg-black',
    content: (
      <div className="flex flex-col items-center gap-10 w-full max-w-5xl text-center text-white">
        <h2 className="text-7xl font-black uppercase text-[#FFFF00] border-b-8 border-[#00FFFF] pb-4">
          KESIMPULAN
        </h2>
        <ul className="text-4xl font-bold space-y-6 text-left w-full">
           <li className="flex gap-4 items-center">
             <span className="text-[#ADFF2F] text-5xl">■</span> Sangat efisien untuk kompresi teks.
           </li>
           <li className="flex gap-4 items-center">
             <span className="text-[#FF00FF] text-5xl">■</span> Menghasilkan Prefix-Free Code.
           </li>
           <li className="flex gap-4 items-center">
             <span className="text-[#00FFFF] text-5xl">■</span> Merupakan dasar dari algoritma kompresi modern.
           </li>
        </ul>
        <div className="mt-12 text-[#ADFF2F] font-mono text-2xl border-4 border-[#ADFF2F] p-4">
          <p>TERIMA KASIH!</p>
        </div>
      </div>
    )
  }
];
