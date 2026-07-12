import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './SlideWrapper';

const nodesData: Record<string, { label: string; sub: string; type: 'leaf' | 'node'; color: string }> = {
  e1: { label: '1', sub: 'E', type: 'leaf', color: '#ADFF2F' },
  i1: { label: '1', sub: 'I', type: 'leaf', color: '#ADFF2F' },
  k1: { label: '1', sub: 'K', type: 'leaf', color: '#ADFF2F' },
  m2: { label: '2', sub: 'M', type: 'leaf', color: '#ADFF2F' },
  t2: { label: '2', sub: 'T', type: 'leaf', color: '#ADFF2F' },
  a3: { label: '3', sub: 'A', type: 'leaf', color: '#ADFF2F' },
  n2: { label: '2', sub: 'Node', type: 'node', color: '#00FFFF' },
  n3: { label: '3', sub: 'Node', type: 'node', color: '#00FFFF' },
  n4: { label: '4', sub: 'Node', type: 'node', color: '#00FFFF' },
  n6: { label: '6', sub: 'Node', type: 'node', color: '#00FFFF' },
  root: { label: '10', sub: 'Root', type: 'node', color: '#FF00FF' },
};

const getLayout = (step: number) => {
  const layouts = {
    1: {
      e1: { x: -250, y: 240 },
      i1: { x: -150, y: 240 },
      k1: { x: -50, y: 240 },
      m2: { x: 50, y: 240 },
      t2: { x: 150, y: 240 },
      a3: { x: 250, y: 240 },
    },
    2: {
      k1: { x: -150, y: 240 },
      m2: { x: -50, y: 240 },
      t2: { x: 50, y: 240 },
      a3: { x: 150, y: 240 },
      n2: { x: 300, y: 240 },
      e1: { x: 250, y: 340 },
      i1: { x: 350, y: 340 },
    },
    3: {
      a3: { x: -50, y: 240 },
      n4: { x: -200, y: 240 },
      m2: { x: -270, y: 340 },
      t2: { x: -130, y: 340 },
      n3: { x: 230, y: 240 },
      k1: { x: 160, y: 340 },
      n2: { x: 300, y: 340 },
      e1: { x: 250, y: 440 },
      i1: { x: 350, y: 440 },
    },
    4: {
      root: { x: 0, y: 40 },
      n4: { x: -140, y: 140 },
      n6: { x: 140, y: 140 },
      m2: { x: -210, y: 240 },
      t2: { x: -70, y: 240 },
      a3: { x: 50, y: 240 },
      n3: { x: 230, y: 240 },
      k1: { x: 160, y: 340 },
      n2: { x: 300, y: 340 },
      e1: { x: 250, y: 440 },
      i1: { x: 350, y: 440 },
    }
  };
  return (layouts as any)[Math.min(step, 4)];
};

const edgesData = [
  { id: 'n2-e1', from: 'n2', to: 'e1', label: '0', showStep: 2 },
  { id: 'n2-i1', from: 'n2', to: 'i1', label: '1', showStep: 2 },
  { id: 'n3-k1', from: 'n3', to: 'k1', label: '0', showStep: 3 },
  { id: 'n3-n2', from: 'n3', to: 'n2', label: '1', showStep: 3 },
  { id: 'n4-m2', from: 'n4', to: 'm2', label: '0', showStep: 3 },
  { id: 'n4-t2', from: 'n4', to: 't2', label: '1', showStep: 3 },
  { id: 'n6-a3', from: 'n6', to: 'a3', label: '0', showStep: 4 },
  { id: 'n6-n3', from: 'n6', to: 'n3', label: '1', showStep: 4 },
  { id: 'root-n4', from: 'root', to: 'n4', label: '0', showStep: 4 },
  { id: 'root-n6', from: 'root', to: 'n6', label: '1', showStep: 4 },
];

const statusText: Record<number, string> = {
  1: "Menghitung frekuensi setiap karakter. Diurutkan di Priority Queue.",
  2: "Menggabungkan 2 frekuensi terkecil (E & I) menjadi node parent baru (2).",
  3: "Menggabungkan K(1) dengan Node(2), dan M(2) dengan T(2).",
  4: "Pohon Huffman selesai dibangun dari bawah ke atas!",
  5: "Memberikan Bit 0 ke cabang kiri, dan Bit 1 ke cabang kanan."
};

const tableData = [
  { char: 'A', freq: 3, code: '10' },
  { char: 'M', freq: 2, code: '00' },
  { char: 'T', freq: 2, code: '01' },
  { char: 'K', freq: 1, code: '110' },
  { char: 'E', freq: 1, code: '1110' },
  { char: 'I', freq: 1, code: '1111' },
];

export function Simulation() {
  const [step, setStep] = useState(1);
  const nextStep = () => setStep((s) => Math.min(s + 1, 5));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const activeLayout = getLayout(step);

  return (
    <div className="w-full h-full flex flex-col border-8 border-black bg-white shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] font-sans">
      <div className="flex-1 grid grid-cols-12 gap-0">
        <div className="col-span-12 lg:col-span-8 relative border-b-8 lg:border-b-0 lg:border-r-8 border-black flex flex-col overflow-hidden bg-gray-50">
          <div className="absolute top-4 left-4 font-bold text-sm bg-black text-white px-2 py-1 z-20">VIZ-AREA.EXE</div>
          
          <div className="flex-1 relative mt-8">
            <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" style={{ zIndex: 0 }}>
              {edgesData.map(edge => {
                const fromPos = activeLayout[edge.from];
                const toPos = activeLayout[edge.to];
                if (!fromPos || !toPos || step < edge.showStep) return null;
                
                return (
                  <motion.g key={edge.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                    <line x1={`calc(50% + ${fromPos.x}px)`} y1={fromPos.y} x2={`calc(50% + ${toPos.x}px)`} y2={toPos.y} stroke="black" strokeWidth="4" />
                    {step >= 5 && (
                      <>
                        <text x={`calc(50% + ${(fromPos.x + toPos.x)/2}px)`} y={(fromPos.y + toPos.y)/2 - 10} stroke="white" strokeWidth="8" fontSize="20" fontWeight="900" textAnchor="middle">{edge.label}</text>
                        <text x={`calc(50% + ${(fromPos.x + toPos.x)/2}px)`} y={(fromPos.y + toPos.y)/2 - 10} fill="black" fontSize="20" fontWeight="900" textAnchor="middle">{edge.label}</text>
                      </>
                    )}
                  </motion.g>
                );
              })}
            </svg>

            <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }}>
              <AnimatePresence>
                {Object.keys(activeLayout).map(nodeId => {
                  const pos = activeLayout[nodeId];
                  const data = nodesData[nodeId];
                  if (!data) return null;
                  
                  return (
                    <motion.div
                      key={nodeId}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ 
                        opacity: 1, 
                        scale: 1, 
                        x: pos.x, 
                        y: pos.y
                      }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{ type: 'spring', stiffness: 120, damping: 15 }}
                      className={cn(
                        "absolute left-1/2 top-0 -ml-8 -mt-8 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center justify-center bg-white", 
                        data.type === 'leaf' ? "w-16 h-16" : "w-16 h-16 rounded-full"
                      )}
                      style={{ backgroundColor: data.color }}
                    >
                      <span className="text-[10px] font-bold leading-none mb-1">{data.sub}</span>
                      <span className="text-xl font-black leading-none">{data.label}</span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          <div className="absolute bottom-6 left-6 right-6 p-4 border-4 border-black bg-[#FFFF00] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] z-20">
            <p className="font-black text-lg md:text-xl uppercase italic">Status: {statusText[step]}</p>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 flex flex-col bg-white overflow-y-auto">
          <div className="flex-1 p-6 border-b-8 border-black">
            <h3 className="text-2xl font-black uppercase mb-4 underline decoration-4">Tabel Kode</h3>
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-4 border-black">
                  <th className="text-left py-2 font-black">KAR</th>
                  <th className="text-right py-2 font-black">FREQ</th>
                  <th className="text-right py-2 font-black">KODE</th>
                </tr>
              </thead>
              <tbody className="text-lg font-bold">
                {tableData.map(row => (
                  <tr key={row.char} className="border-b-2 border-black/20">
                    <td className="py-3">{row.char}</td>
                    <td className="text-right py-3">{row.freq}</td>
                    <td className="text-right py-3 font-mono text-[#FF00FF]">
                      {step >= 5 ? row.code : '...'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="h-auto md:h-48 bg-[#00FFFF] p-6 flex flex-col justify-center shrink-0">
            <h3 className="text-2xl font-black uppercase mb-4">Penghematan</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold">ASCII:</span>
                <span className="text-xl font-black text-gray-700">{step >= 5 ? '80 BITS' : '? BITS'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold">HUFFMAN:</span>
                <span className="text-2xl font-black underline">{step >= 5 ? '25 BITS' : '? BITS'}</span>
              </div>
              {step >= 5 && (
                <div className="bg-black text-[#ADFF2F] p-2 mt-4 text-center font-black text-xl shadow-[4px_4px_0px_0px_rgba(255,0,255,1)] uppercase">
                  Save: 68.75%
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t-8 border-black bg-white p-4 flex justify-between shrink-0 relative z-30">
        <button 
          onClick={prevStep}
          disabled={step === 1}
          className="px-6 py-2 bg-[#FF00FF] text-white border-4 border-black font-black uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50 disabled:shadow-none hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all cursor-pointer pointer-events-auto"
        >
          Mundur
        </button>
        <div className="flex gap-2 items-center">
          {[1, 2, 3, 4, 5].map((s) => (
            <div key={s} className={cn("w-4 h-4 border-2 border-black", step >= s ? "bg-black" : "bg-white")}></div>
          ))}
        </div>
        <button 
          onClick={nextStep}
          disabled={step === 5}
          className="px-6 py-2 bg-[#ADFF2F] text-black border-4 border-black font-black uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50 disabled:shadow-none hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all cursor-pointer pointer-events-auto"
        >
          Lanjut
        </button>
      </div>
    </div>
  );
}

