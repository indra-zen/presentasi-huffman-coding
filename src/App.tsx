import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'motion/react';
import { slides } from './data/slides';
import { SlideWrapper } from './components/SlideWrapper';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, toggleFullscreen]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const slide = slides[currentSlide];

  return (
    <div className="w-screen h-screen bg-[#FFFF00] border-[12px] border-black flex flex-col font-sans text-black overflow-hidden select-none">
      
      <header className="flex border-b-8 border-black shrink-0">
        <div className="flex-1 bg-[#ADFF2F] p-4 md:p-6 border-r-8 border-black flex flex-col justify-center">
          <h1 className="text-4xl md:text-7xl font-black uppercase leading-tight tracking-tighter shadow-none truncate">
            PENGKODEAN HUFFMAN
          </h1>
          <p className="text-sm md:text-xl font-bold bg-black text-white inline-block px-4 py-1 mt-2 uppercase w-max max-w-full truncate">
            Simulasi Interaktif: Langkah {String(currentSlide + 1).padStart(2, '0')}
          </p>
        </div>
        <div className="w-32 md:w-48 bg-[#FF00FF] p-4 md:p-6 flex flex-col items-center justify-center shrink-0">
          <span className="text-3xl md:text-4xl font-black">{currentSlide + 1}/{slides.length}</span>
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest">Slide</span>
        </div>
      </header>

      <main className="flex-1 relative flex overflow-hidden bg-white z-0">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <SlideWrapper key={currentSlide} bgColor={slide.bgColor} direction={direction}>
            {slide.content}
          </SlideWrapper>
        </AnimatePresence>
      </main>

      <footer className="bg-black text-white p-4 flex justify-between items-center shrink-0 border-t-8 border-black z-50">
        <div className="flex space-x-4">
          <button 
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="px-4 md:px-8 py-2 bg-[#FF00FF] border-2 border-white font-black hover:bg-white hover:text-black disabled:opacity-50 disabled:hover:bg-[#FF00FF] disabled:hover:text-white transition-colors uppercase cursor-pointer"
          >
            KEMBALI
          </button>
          <button 
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="px-4 md:px-8 py-2 bg-[#ADFF2F] text-black border-2 border-white font-black hover:bg-white hover:text-black disabled:opacity-50 disabled:hover:bg-[#ADFF2F] transition-colors uppercase cursor-pointer"
          >
            LANJUT
          </button>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="hidden md:block h-4 w-48 bg-white/20">
            <div className="h-full bg-[#00FFFF]" style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}></div>
          </div>
          <button 
            onClick={toggleFullscreen}
            className="p-2 border-2 border-white bg-transparent text-white font-bold text-xs uppercase hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            {isFullscreen ? 'Exit Full [F]' : 'Fullscreen [F]'}
          </button>
        </div>
      </footer>
    </div>
  );
}
