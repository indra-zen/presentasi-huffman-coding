import React from 'react';
import { Simulation } from '../components/Simulation';
import { HardDrive, ServerCrash, ArrowRight, Zap, Combine, Split, Database, FileDigit, Box, Lightbulb } from 'lucide-react';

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
        <div className="bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-8">
          <ServerCrash size={120} strokeWidth={1.5} className="text-red-500 animate-bounce" />
          <p className="text-5xl font-black leading-tight uppercase text-left">
            File teks dan data butuh <span className="text-red-600 bg-yellow-200 px-2 block mt-2 mb-2 text-6xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">TERLALU BANYAK</span> MEMORI untuk disimpan!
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
        <h2 className="text-6xl font-black bg-[#ADFF2F] px-6 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform -rotate-1 flex items-center gap-4">
          <HardDrive size={64} /> KODE ASCII 8-BIT
        </h2>
        <div className="flex gap-10 mt-8 w-full">
          <div className="flex-1 bg-[#FFFF00] border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center gap-4">
            <h3 className="text-3xl font-black underline mb-2">KARAKTER 'A'</h3>
            <div className="flex gap-1">
              {[0,1,0,0,0,0,0,1].map((bit, i) => (
                <div key={i} className="w-10 h-12 bg-white border-2 border-black font-mono text-xl flex items-center justify-center font-bold">
                  {bit}
                </div>
              ))}
            </div>
            <p className="text-2xl font-bold mt-4">8 Kotak (8 Bit)</p>
          </div>
          
          <div className="flex-1 bg-[#00FFFF] border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center gap-4">
            <h3 className="text-3xl font-black underline mb-2">KARAKTER 'Z'</h3>
            <div className="flex gap-1">
              {[0,1,0,1,1,0,1,0].map((bit, i) => (
                <div key={i} className="w-10 h-12 bg-white border-2 border-black font-mono text-xl flex items-center justify-center font-bold">
                  {bit}
                </div>
              ))}
            </div>
            <p className="text-2xl font-bold mt-4">8 Kotak (8 Bit)</p>
          </div>
        </div>
        <div className="text-3xl font-black mt-8 text-center bg-black text-white p-6 w-full flex items-center justify-center gap-4">
          Bahkan jika 'A' muncul 1000x dan 'Z' cuma 1x, ukurannya SAMA RATA! <ServerCrash className="text-red-500" size={40} />
        </div>
      </div>
    )
  },
  // Slide 5: The Problem 3 (Solution Intro)
  {
    bgColor: 'bg-[#ADFF2F]',
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-5xl text-center">
        <h2 className="text-6xl font-black bg-[#FF00FF] text-white px-6 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-center gap-4">
          <Zap size={64} fill="currentColor" /> SOLUSINYA: VARIABLE LENGTH
        </h2>
        
        <div className="flex flex-col gap-8 w-full mt-8">
          <div className="bg-white border-4 border-black p-6 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between">
            <p className="text-4xl font-black leading-tight uppercase flex-1 text-left">
              Karakter <span className="bg-[#FFFF00] px-2 border-2 border-black">SERING</span> muncul
            </p>
            <ArrowRight size={48} className="mx-4" />
            <div className="flex gap-1 bg-gray-100 p-2 border-4 border-black">
              {[1, 0].map((bit, i) => (
                <div key={i} className="w-12 h-16 bg-white border-4 border-black font-mono text-3xl flex items-center justify-center font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-[#FF00FF]">
                  {bit}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border-4 border-black p-6 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between">
            <p className="text-4xl font-black leading-tight uppercase flex-1 text-left">
              Karakter <span className="bg-[#00FFFF] px-2 border-2 border-black">JARANG</span> muncul
            </p>
            <ArrowRight size={48} className="mx-4" />
            <div className="flex gap-1 bg-gray-100 p-2 border-4 border-black">
              {[1, 1, 0, 1, 0].map((bit, i) => (
                <div key={i} className="w-12 h-16 bg-white border-4 border-black font-mono text-3xl flex items-center justify-center font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-[#00FFFF]">
                  {bit}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  },
  // Slide 6: Theory 1 (David A. Huffman)
  {
    bgColor: 'bg-[#FFFF00]',
    content: (
      <div className="flex items-center gap-10 w-full max-w-5xl">
        <div className="flex-1 bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative">
          <Lightbulb size={64} className="absolute -top-8 -right-8 text-[#FF00FF] bg-white rounded-full border-4 border-black p-2 animate-pulse" />
          <h2 className="text-6xl font-black mb-6 border-b-8 border-black pb-4 uppercase">Siapa Huffman?</h2>
          <p className="text-3xl font-bold leading-relaxed mb-4">
            Ditemukan oleh <span className="bg-[#ADFF2F] px-2 border-2 border-black">David A. Huffman</span> pada tahun 1952 saat beliau masih mahasiswa Ph.D di MIT.
          </p>
          <div className="bg-black text-white p-6 mt-6 border-4 border-gray-400 transform rotate-1 shadow-[8px_8px_0px_0px_rgba(255,0,255,1)]">
            <p className="text-2xl font-bold">Daripada mengerjakan ujian akhir, dia lebih memilih membuat makalah ini dan menemukan algoritma paling efisien.</p>
          </div>
        </div>
        <div className="w-1/3 aspect-square bg-[#00FFFF] border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center relative overflow-hidden group">
           <img src="https://api.dicebear.com/9.x/bottts/svg?seed=Huffman" alt="David Huffman abstract" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
           <div className="absolute bottom-0 w-full bg-black text-white font-black text-center py-4 text-3xl border-t-4 border-black uppercase tracking-widest">
             1952
           </div>
        </div>
      </div>
    )
  },
  // Slide 7: Theory 2 (Greedy)
  {
    bgColor: 'bg-[#FF00FF]',
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-5xl text-center">
        <h2 className="text-6xl font-black bg-white px-8 py-4 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] uppercase flex items-center gap-4">
          <Combine size={64} /> Algoritma Greedy
        </h2>
        
        <div className="flex w-full gap-8 mt-8">
          <div className="flex-1 bg-[#ADFF2F] border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-left flex flex-col justify-center">
            <p className="text-4xl font-black leading-relaxed">
              Huffman Coding adalah algoritma <span className="bg-white px-2 border-2 border-black uppercase">Greedy</span> (Serakah).
            </p>
            <p className="text-2xl font-bold mt-6">
              Selalu mencari langkah paling optimal dan murah *saat itu juga*.
            </p>
          </div>

          <div className="flex-1 bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative flex flex-col items-center justify-end min-h-[300px] h-auto">
            {/* Visual bottom-up tree */}
            <div className="absolute top-8 text-3xl font-black bg-[#FFFF00] px-4 py-2 border-4 border-black z-10">BOTTOM-UP TREE</div>
            <div className="flex flex-col items-center justify-center w-full h-full mt-10">
              <svg className="w-full h-auto max-h-[150px] overflow-visible" viewBox="0 0 200 150">
                <line x1="100" y1="40" x2="50" y2="110" stroke="black" strokeWidth="4" />
                <line x1="100" y1="40" x2="150" y2="110" stroke="black" strokeWidth="4" />
                <circle cx="100" cy="40" r="24" fill="#FF00FF" stroke="black" strokeWidth="4" />
                <text x="100" y="48" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">5</text>
                
                <circle cx="50" cy="110" r="20" fill="#00FFFF" stroke="black" strokeWidth="4" />
                <text x="50" y="117" textAnchor="middle" fill="black" fontSize="20" fontWeight="bold">2</text>
                
                <circle cx="150" cy="110" r="20" fill="#00FFFF" stroke="black" strokeWidth="4" />
                <text x="150" y="117" textAnchor="middle" fill="black" fontSize="20" fontWeight="bold">3</text>
              </svg>
            </div>
            <p className="text-xl font-bold mt-2 text-center bg-gray-200 px-4 py-2 border-2 border-black">Selalu gabung 2 terkecil</p>
          </div>
        </div>
      </div>
    )
  },
  // Slide 8: Theory 3 (Prefix-Free)
  {
    bgColor: 'bg-[#00FFFF]',
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-6xl text-center">
        <h2 className="text-6xl font-black bg-white px-8 py-4 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] uppercase flex items-center gap-4">
          <Split size={64} className="transform rotate-180" /> SIFAT BEBAS AWALAN (PREFIX-FREE)
        </h2>
        <div className="flex gap-8 mt-6 w-full">
          <div className="flex-1 bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-left flex flex-col">
            <h4 className="text-4xl font-black text-white bg-red-600 px-4 py-2 mb-6 border-4 border-black uppercase self-start">Tabrakan (Salah)</h4>
            <div className="flex gap-8 mb-6 bg-gray-100 p-4 border-4 border-black">
              <div>
                <p className="text-2xl font-bold">A = <span className="bg-white px-2 border-2 border-black font-mono font-black text-3xl">0</span></p>
              </div>
              <div>
                <p className="text-2xl font-bold">B = <span className="bg-white px-2 border-2 border-black font-mono font-black text-3xl">01</span></p>
              </div>
            </div>
            <p className="text-2xl font-bold flex items-center gap-4 bg-yellow-200 p-4 border-4 border-black">
               Mesin membaca <span className="font-mono font-black text-4xl bg-white px-2 border-2 border-black">010</span>
            </p>
            <p className="text-2xl font-bold mt-4 text-red-600">Apakah itu "B"+"A"? Atau "A"+"A"+"A"? Mesin Bingung!</p>
          </div>
          <div className="flex-1 bg-[#ADFF2F] border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-left flex flex-col">
            <h4 className="text-4xl font-black text-white bg-green-700 px-4 py-2 mb-6 border-4 border-black uppercase self-start">Huffman (Benar)</h4>
            
            <div className="flex gap-4 mb-6 bg-white p-4 border-4 border-black justify-around">
               <div className="flex flex-col items-center">
                 <span className="font-bold text-xl">A</span>
                 <span className="font-mono font-black text-2xl bg-gray-200 px-2 border-2 border-black">0</span>
               </div>
               <div className="flex flex-col items-center">
                 <span className="font-bold text-xl">B</span>
                 <span className="font-mono font-black text-2xl bg-gray-200 px-2 border-2 border-black">10</span>
               </div>
               <div className="flex flex-col items-center">
                 <span className="font-bold text-xl">C</span>
                 <span className="font-mono font-black text-2xl bg-gray-200 px-2 border-2 border-black">11</span>
               </div>
            </div>

            <div className="flex-1 border-4 border-black bg-white p-4 relative overflow-visible flex flex-col items-center">
               <span className="font-bold mb-2 text-xl border-b-2 border-black pb-1">Pohon Keputusan Pasti</span>
               <div className="w-full flex-1 flex justify-center items-center mt-4">
                 <svg className="w-full h-auto max-h-[160px] overflow-visible" viewBox="0 0 240 160">
                   {/* Lines from Root */}
                   <line x1="120" y1="20" x2="60" y2="80" stroke="black" strokeWidth="4" />
                   <line x1="120" y1="20" x2="180" y2="80" stroke="black" strokeWidth="4" />
                   
                   {/* Lines from Right Node */}
                   <line x1="180" y1="80" x2="140" y2="140" stroke="black" strokeWidth="4" />
                   <line x1="180" y1="80" x2="220" y2="140" stroke="black" strokeWidth="4" />

                   {/* Root */}
                   <circle cx="120" cy="20" r="16" fill="black" />
                   
                   {/* A Node */}
                   <rect x="35" y="65" width="50" height="30" fill="white" stroke="black" strokeWidth="3" />
                   <text x="60" y="86" textAnchor="middle" fill="black" fontSize="18" fontWeight="bold">A</text>

                   {/* Intermediate Right Node */}
                   <circle cx="180" cy="80" r="12" fill="black" />

                   {/* B Node */}
                   <rect x="115" y="125" width="50" height="30" fill="white" stroke="black" strokeWidth="3" />
                   <text x="140" y="146" textAnchor="middle" fill="black" fontSize="18" fontWeight="bold">B</text>

                   {/* C Node */}
                   <rect x="195" y="125" width="50" height="30" fill="white" stroke="black" strokeWidth="3" />
                   <text x="220" y="146" textAnchor="middle" fill="black" fontSize="18" fontWeight="bold">C</text>

                   {/* Edge Labels */}
                   <text x="80" y="45" fill="black" fontSize="16" fontWeight="bold">0</text>
                   <text x="155" y="45" fill="black" fontSize="16" fontWeight="bold">1</text>
                   <text x="150" y="110" fill="black" fontSize="16" fontWeight="bold">0</text>
                   <text x="210" y="110" fill="black" fontSize="16" fontWeight="bold">1</text>
                 </svg>
               </div>
            </div>
            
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
      <div className="flex flex-col items-center justify-center h-full w-full max-w-5xl gap-10">
         <h2 className="text-6xl font-black bg-white px-6 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform -rotate-2 flex items-center gap-4">
           <FileDigit size={64} /> LANGKAH 1: SCANNING
         </h2>
         <div className="bg-white border-4 border-black p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center gap-8 w-full">
           <p className="text-4xl font-black uppercase text-center leading-tight">
             Hitung <span className="bg-black text-white px-4">FREKUENSI</span> kemunculan setiap karakter.
           </p>
           
           <div className="flex gap-4 p-6 bg-gray-100 border-4 border-black">
             <div className="flex flex-col items-center justify-center w-24 h-24 bg-[#FFFF00] border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
               <span className="text-4xl font-black">A</span>
               <span className="text-xl font-bold bg-black text-white px-2 mt-1 w-full text-center">3x</span>
             </div>
             <div className="flex flex-col items-center justify-center w-24 h-24 bg-[#FF00FF] text-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
               <span className="text-4xl font-black">M</span>
               <span className="text-xl font-bold bg-black text-white px-2 mt-1 w-full text-center">2x</span>
             </div>
             <div className="flex flex-col items-center justify-center w-24 h-24 bg-[#00FFFF] border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
               <span className="text-4xl font-black">E</span>
               <span className="text-xl font-bold bg-black text-white px-2 mt-1 w-full text-center">1x</span>
             </div>
           </div>
         </div>
      </div>
    )
  },
  // Slide 11: Algo 2
  {
    bgColor: 'bg-[#FF00FF]',
    content: (
      <div className="flex flex-col items-center justify-center h-full w-full max-w-5xl gap-10 text-center">
         <h2 className="text-6xl font-black bg-white px-6 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform rotate-1 flex items-center gap-4">
           <Database size={64} /> LANGKAH 2: PRIORITY QUEUE
         </h2>
         <div className="bg-[#ADFF2F] border-4 border-black p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center gap-8 w-full">
           <p className="text-4xl font-black uppercase text-center leading-tight">
             Urutkan karakter dari frekuensi <span className="bg-white px-2 border-2 border-black">TERKECIL</span> ke TERBESAR.
           </p>
           
           <div className="flex items-center w-full max-w-2xl justify-between border-b-8 border-black pb-2 relative">
             <ArrowRight size={48} className="absolute -left-16" />
             <div className="w-16 h-16 bg-white border-4 border-black flex items-center justify-center font-bold text-2xl">1</div>
             <div className="w-16 h-16 bg-white border-4 border-black flex items-center justify-center font-bold text-2xl">1</div>
             <div className="w-16 h-16 bg-white border-4 border-black flex items-center justify-center font-bold text-2xl">2</div>
             <div className="w-16 h-16 bg-[#FFFF00] border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center font-black text-3xl transform -translate-y-2">3</div>
             <div className="w-16 h-16 bg-white border-4 border-black flex items-center justify-center font-bold text-2xl">...</div>
           </div>
           <p className="text-xl font-bold uppercase">Antrean Prioritas (Paling kecil di depan/bawah)</p>
         </div>
      </div>
    )
  },
  // Slide 12: Algo 3
  {
    bgColor: 'bg-[#00FFFF]',
    content: (
      <div className="flex flex-col items-center justify-center h-full w-full max-w-5xl gap-10">
         <h2 className="text-6xl font-black bg-white px-4 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-center gap-4">
           <Combine size={64} /> LANGKAH 3: GABUNG & KEMBALIKAN
         </h2>
         <div className="bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex gap-8 items-center w-full">
           <div className="flex-1 flex flex-col items-center justify-center relative py-10">
              <svg className="w-full h-auto max-h-[180px] overflow-visible" viewBox="0 0 200 180">
                <line x1="100" y1="140" x2="50" y2="50" stroke="black" strokeWidth="4" />
                <line x1="100" y1="140" x2="150" y2="50" stroke="black" strokeWidth="4" />
                
                <circle cx="50" cy="50" r="24" fill="#F87171" stroke="black" strokeWidth="4" />
                <text x="50" y="58" textAnchor="middle" fill="black" fontSize="24" fontWeight="bold">1</text>
                
                <circle cx="150" cy="50" r="24" fill="#F87171" stroke="black" strokeWidth="4" />
                <text x="150" y="58" textAnchor="middle" fill="black" fontSize="24" fontWeight="bold">1</text>

                <circle cx="100" cy="140" r="30" fill="#ADFF2F" stroke="black" strokeWidth="4" />
                <text x="100" y="150" textAnchor="middle" fill="black" fontSize="28" fontWeight="bold">2</text>
              </svg>
           </div>

           <div className="flex-1 text-left">
             <p className="text-3xl font-black uppercase leading-tight mb-4">
               Ambil 2 node <span className="bg-red-500 text-white px-2">TERKECIL</span>.
             </p>
             <p className="text-2xl font-bold bg-gray-100 p-4 border-4 border-black">
               Gabungkan menjadi satu Node Parent (1 + 1 = 2). Lalu masukkan kembali node 2 tersebut ke antrean prioritas.
             </p>
           </div>
         </div>
      </div>
    )
  },
  // Slide 13: Algo 4
  {
    bgColor: 'bg-[#FFFF00]',
    content: (
      <div className="flex flex-col items-center justify-center h-full w-full max-w-5xl gap-10 text-center">
         <h2 className="text-6xl font-black bg-white px-4 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform rotate-2">
           <Box className="inline-block mr-4 -mt-2" size={64} /> LANGKAH 4: SELESAI!
         </h2>
         <div className="bg-[#FF00FF] text-white border-4 border-black p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
           <p className="text-5xl font-black uppercase leading-tight mb-6">
             Ulangi proses sampai hanya tersisa <span className="bg-[#ADFF2F] text-black px-4 py-2 border-4 border-black inline-block transform -rotate-3 mt-4">1 NODE (ROOT)</span>.
           </p>
           <p className="text-3xl font-bold bg-black p-4 border-4 border-white mt-8">
             Seluruh cabang kini siap diberi kode biner (0 untuk kiri, 1 untuk kanan).
           </p>
         </div>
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
        <h2 className="text-6xl font-black bg-black text-white px-8 py-4 border-4 border-black shadow-[12px_12px_0px_0px_rgba(255,0,255,1)] uppercase flex items-center gap-4">
          <HardDrive size={64} className="text-[#00FFFF]" /> IMPLEMENTASI NYATA
        </h2>
        <div className="grid grid-cols-3 gap-8 w-full mt-8">
          <div className="bg-white border-4 border-black flex flex-col items-center justify-center py-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFFF00] hover:-translate-y-2 transition-all">
            <span className="text-6xl font-black">.ZIP</span>
            <span className="text-2xl font-bold mt-2 bg-black text-white px-2">DEFLATE</span>
          </div>
          <div className="bg-white border-4 border-black flex flex-col items-center justify-center py-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:bg-[#00FFFF] hover:-translate-y-2 transition-all">
            <span className="text-6xl font-black">.GZ</span>
            <span className="text-2xl font-bold mt-2 bg-black text-white px-2">GZIP</span>
          </div>
          <div className="bg-white border-4 border-black flex flex-col items-center justify-center py-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FF00FF] hover:text-white hover:-translate-y-2 transition-all group">
            <span className="text-6xl font-black">.JPEG</span>
            <span className="text-2xl font-bold mt-2 bg-black text-white px-2 group-hover:bg-white group-hover:text-black">GAMBAR</span>
          </div>
        </div>
        <p className="text-3xl font-bold bg-white border-4 border-black px-8 py-6 mt-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          Huffman Coding sangat legendaris! Ia jarang digunakan sendirian secara murni. Biasanya digabung dengan <span className="font-black text-[#FF00FF] bg-black px-2 py-1 mx-1">LZ77</span> untuk membentuk algoritma standar DEFLATE.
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
