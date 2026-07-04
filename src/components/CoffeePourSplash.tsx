import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Rotate3d, Flame, Check } from 'lucide-react';

interface CoffeePourSplashProps {
  onComplete: () => void;
}

export default function CoffeePourSplash({ onComplete }: CoffeePourSplashProps) {
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [flavorAlert, setFlavorAlert] = useState('Pouring standard hot brew...');

  useEffect(() => {
    // Increment progress mock-filling coffee over 3.2 seconds
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        
        const nextProgress = prev + Math.floor(Math.random() * 5) + 2;
        const current = Math.min(nextProgress, 100);

        // Fun interactive flavor updates as coffee pours
        if (current > 85) {
          setFlavorAlert('Capping with thick golden crema & organic saffron strands...');
        } else if (current > 60) {
          setFlavorAlert('Broth simmering with fresh cardamom & warm spices...');
        } else if (current > 30) {
          setFlavorAlert('Emulsifying pasteurized organic camel milk...');
        } else if (current > 10) {
          setFlavorAlert('Extracting specialty 100% Arabica double shots...');
        }

        return current;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        setIsCompleted(true);
        // Automatically open the website after splash finishes
        const completeTimeout = setTimeout(() => {
          onComplete();
        }, 800);
        return () => clearTimeout(completeTimeout);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  // Liquid level offset based on progress (0% progress scale liquid at base, 100% full height)
  // Inside the 3D cup, we animate y coordinate of the liquid and the surface ellipse
  const fillY = 150 - (progress * 0.95); // Y ranges from 150 (empty) down to 55 (full)

  return (
    <AnimatePresence>
      <motion.div
        id="splash-loading-screen"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 bg-[#161110] z-50 flex flex-col justify-between items-center text-center p-6 select-none overflow-hidden"
      >
        {/* Soft background ambient lights */}
        <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] bg-[#663c26]/20 rounded-full filter blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-[#d4a373]/10 rounded-full filter blur-[80px] pointer-events-none"></div>

        {/* Top Minimalist Branding */}
        <div className="pt-10 space-y-2 z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: 'easeOut', duration: 0.5 }}
            className="flex items-center justify-center space-x-2 text-amber-100"
          >
            <Flame className="w-5 h-5 text-[#d4a373] animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-[#d4a373]">
              Est. 2023 • Al Khor, Qatar
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, tracking: '10px' }}
            animate={{ opacity: 1, tracking: '6px' }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-2xl sm:text-3xl font-black uppercase tracking-[6px] text-white"
          >
            Camel's <span className="text-[#d4a373]">Cafe</span>
          </motion.h2>
        </div>

        {/* Dynamic 3D Pouring Canvas Stage */}
        <div className="relative flex-1 w-full max-w-md flex flex-col items-center justify-center z-10">
          
          {/* Continuous Pouring Coffee Stream */}
          {progress < 100 && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: '35vh' }}
              transition={{ duration: 0.4 }}
              className="absolute top-0 bottom-[140px] w-2.5 bg-gradient-to-b from-amber-950 via-[#4e2f1f] to-[#382015] rounded-full filter drop-shadow-[0_0_8px_rgba(78,47,31,0.6)] animate-wiggle z-10"
              style={{
                background: 'linear-gradient(to right, #2b170e, #553322, #392015, #220f06)',
                left: 'calc(50% - 5px)',
              }}
            >
              <div className="w-full h-full bg-[linear-gradient(to_bottom,transparent_0%,rgba(212,163,115,0.3)_50%,transparent_100%)] bg-[length:10px_30px] animate-[pulse_1.5s_infinite]"></div>
            </motion.div>
          )}

          {/* Steams floating out of the cup when hot liquid starts rising */}
          {progress > 15 && (
            <div className="absolute top-[15vh] w-20 h-28 flex justify-around pointer-events-none z-20">
              <div className="w-1.5 h-10 bg-white/20 rounded-full animate-steam-1"></div>
              <div className="w-1.5 h-12 bg-white/20 rounded-full animate-steam-2 mt-4"></div>
              <div className="w-1.5 h-10 bg-white/15 rounded-full animate-steam-3 mt-1"></div>
            </div>
          )}

          {/* Liquid Splashes bouncing off the surface */}
          {progress > 5 && progress < 100 && (
            <span className="absolute z-20 top-[34.5vh] flex h-5 w-5">
              <span className="absolute left-[2px] top-[-8px] w-1.5 h-1.5 bg-[#d4a373]/80 rounded-full animate-splash-drip" style={{ '--tw-drip-x': '-18px', '--tw-drip-y': '-35px' } as any}></span>
              <span className="absolute left-[6px] top-[-10px] w-2 h-2 bg-[#553322] rounded-full animate-splash-drip" style={{ '--tw-drip-x': '16px', '--tw-drip-y': '-42px' } as any}></span>
              <span className="absolute left-[-2px] top-[-12px] w-1 h-1 bg-[#d4a373] rounded-full animate-splash-drip" style={{ '--tw-drip-x': '-28px', '--tw-drip-y': '-15px' } as any}></span>
              <span className="absolute left-[8px] top-[-6px] w-1 h-10 bg-amber-950/40 rounded-full filter blur-[1px]"></span>
            </span>
          )}

          {/* 3D Ceramic Coffee Cup SVG Vector Layout */}
          <motion.div
            style={{ transformStyle: 'preserve-3d' }}
            whileHover={{ rotateX: 6, rotateY: -8, scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="relative cursor-pointer select-none filter drop-shadow-[0_25px_45px_rgba(0,0,0,0.8)] mt-16"
          >
            <svg
              width="230"
              height="200"
              viewBox="0 0 230 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="overflow-visible"
            >
              {/* Cup Handle (Placed behind in Z space) */}
              <path
                d="M 148,65 C 190,65 210,135 148,145"
                stroke="#eee8de"
                strokeWidth="15"
                strokeLinecap="round"
                fill="none"
                className="filter drop-shadow-[-3px_4px_4px_rgba(0,0,0,0.4)]"
              />
              <path
                d="M 148,65 C 190,65 210,135 148,145"
                stroke="#dacfc2"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />

              {/* Inside Cup Deep Cavity Layer (Background of the liquid) */}
              <ellipse cx="98" cy="50" rx="50" ry="17" fill="#1b120c" stroke="#eee8de" strokeWidth="2" />
              
              {/* Liquid rising layer - masked inside cup bounds */}
              <g clipPath="url(#cup-inner-clip)">
                {/* Rising Dark Espresso Base */}
                <path
                  d="M 40,50 L 50,150 C 53,165 143,165 146,150 L 156,50 Z"
                  fill="#eedcd4" // Inner cup white ceramic interior
                />
                
                {/* Liquid Bulk (espresso height) */}
                <rect
                  x="30"
                  y={fillY}
                  width="140"
                  height="120"
                  fill="url(#coffee-liquid-gradient)"
                  className="transition-all duration-100 ease-out animate-ripple"
                />

                {/* Swirling Liquid Surface Ellipse (crema) */}
                {progress > 0 && (
                  <ellipse
                    cx="98"
                    cy={fillY}
                    rx={50 - (fillY - 50) * 0.05} // Shrinks as it gets closer to top
                    ry={17 - (fillY - 50) * 0.02}
                    fill="url(#coffee-crema-gradient)"
                    className="transition-all duration-100 ease-out filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
                  />
                )}

                {/* Frothy Bubbles/Saffron strands inside when liquid is near top */}
                {progress > 80 && (
                  <g className="animate-pulse">
                    {/* Tiny crema bubbles on surface */}
                    <circle cx="98" cy="53" r="2" fill="#e9c46a" opacity="0.8" />
                    <circle cx="108" cy="51" r="1.5" fill="#e9c46a" opacity="0.6" />
                    <circle cx="88" cy="54" r="2.5" fill="#d4a373" opacity="0.7" />
                    {/* Saffron threads */}
                    <path d="M 94,52 Q 97,50 95,48" stroke="#d62828" strokeWidth="1.2" fill="none" />
                    <path d="M 103,54 Q 101,52 105,51" stroke="#d62828" strokeWidth="1.2" fill="none" />
                  </g>
                )}
              </g>

              {/* Cream Exterior Ceramic Body */}
              <path
                d="M 48,50 L 58,150 C 60,165 136,165 138,150 L 148,50 Z"
                fill="#fbfaf7"
                stroke="#eee8de"
                strokeWidth="4"
                className="filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
                opacity="0.95"
              />

              {/* Cup Top Lip Trim (Rim structure) */}
              <ellipse
                cx="98"
                cy="50"
                rx="50"
                ry="17"
                fill="none"
                stroke="#fff"
                strokeWidth="3.5"
                opacity="0.9"
              />
              <ellipse
                cx="98"
                cy="50"
                rx="48"
                ry="15.5"
                fill="none"
                stroke="#dfd8cb"
                strokeWidth="1.2"
              />

              {/* Dynamic shining light highlights on ceramic front */}
              <path
                d="M 58,60 C 58,60 64,130 68,145"
                stroke="#ffffff"
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity="0.55"
              />
              <path
                d="M 138,60 C 138,60 134,120 130,138"
                stroke="#dacfc2"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.35"
              />

              {/* Brand Lettering on front of ceramic cup */}
              <text
                x="98"
                y="110"
                textAnchor="middle"
                fill="#553322"
                fontSize="11"
                fontFamily="system-ui, sans-serif"
                fontWeight="900"
                letterSpacing="3"
                opacity={0.15 + (progress * 0.0075)}
                className="transition-opacity duration-300"
              >
                CAMEL
              </text>

              {/* Gradient Definitions */}
              <defs>
                <clipPath id="cup-inner-clip">
                  <path d="M 48,50 L 58,150 C 60,165 136,165 138,150 L 148,50 Z" />
                </clipPath>
                
                <linearGradient id="coffee-liquid-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#412111" />
                  <stop offset="30%" stopColor="#2e1407" />
                  <stop offset="100%" stopColor="#150803" />
                </linearGradient>

                <linearGradient id="coffee-crema-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8c583c" />
                  <stop offset="45%" stopColor="#d4a373" />
                  <stop offset="55%" stopColor="#c58f5f" />
                  <stop offset="85%" stopColor="#a36e4f" />
                  <stop offset="100%" stopColor="#553322" />
                </linearGradient>
              </defs>
            </svg>

            {/* Glowing spot reflection directly beneath cup rim */}
            {progress > 5 && (
              <div
                className="absolute inset-0 bg-[#d4a373]/10 rounded-full filter blur-[15px] scale-50 -z-10 transition-opacity duration-300"
                style={{ opacity: progress / 100 }}
              />
            )}
          </motion.div>

          {/* Wooden Bench base shadow below */}
          <div className="w-52 h-4 bg-black/60 rounded-full filter blur-[8px] transform scale-y-50 -mt-2"></div>
        </div>

        {/* Loading Indicators & Enter CTA Button */}
        <div className="pb-12 max-w-sm w-full z-10 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-stone-400 font-mono font-bold tracking-wider px-1">
              <span className="text-[#d4a373]">{flavorAlert}</span>
              <span className="text-white font-black">{progress}%</span>
            </div>
            
            {/* Minimalist Premium Progress Bar */}
            <div className="w-full h-1.5 bg-stone-900 rounded-full overflow-hidden border border-white/5 relative">
              <motion.div
                className="h-full bg-gradient-to-r from-[#8c583c] via-[#d4a373] to-white rounded-full relative"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/40 blur-[2px] animate-pulse"></div>
              </motion.div>
            </div>
          </div>

          {/* Action button layer */}
          <div className="h-14 flex items-center justify-center">
            {isCompleted ? (
              <motion.button
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                onClick={onComplete}
                className="inline-flex items-center space-x-2.5 bg-gradient-to-r from-[#d4a373] to-[#be8e56] hover:brightness-105 active:scale-95 text-[#161110] font-mono font-black text-xs uppercase tracking-widest px-8 py-3.5 rounded-full shadow-2xl relative"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Enter Camels Cafe</span>
              </motion.button>
            ) : (
              <span className="text-[10px] font-mono tracking-widest text-stone-500 uppercase flex items-center space-x-1.5 animate-pulse">
                <Coffee className="w-3.5 h-3.5 text-[#d4a373]" />
                <span>Brewing your digital gastronomy table...</span>
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
