'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { TOTAL_FRAMES } from '@/lib/constants';
import { getFramePath, clamp } from '@/lib/utils';

const storyPhrases = [
  { side: 'left', subtitle: '01 / FIRST LINE', text: '100% Whey Concentrated.' },
  { side: 'right', subtitle: '02 / PUREZA & FORÇA', text: 'Creatina 100% Pura.' },
  { side: 'left', subtitle: '03 / BEST FLAVOUR', text: 'Pedaços reais de fruta.' },
  { side: 'right', subtitle: '04 / NUTRITION SCIENCE', text: 'Fórmulas testadas.' },
  { side: 'left', subtitle: '05 / ARE YOU READY?', text: 'Feito pra performar.' },
] as const;

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number>(0);
  const dprRef = useRef(1);
  const sizeRef = useRef({ w: 0, h: 0 });
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Size the canvas backing store once (or on resize)
  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    // Only resize the backing store when the CSS size or DPR actually changed
    if (rect.width === sizeRef.current.w && rect.height === sizeRef.current.h && dpr === dprRef.current) return;
    sizeRef.current = { w: rect.width, h: rect.height };
    dprRef.current = dpr;

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
  }, []);

  // Draw a specific frame on canvas — no longer touches width/height
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const img = imagesRef.current[frameIndex];
    if (!canvas || !ctx || !img) return;

    const dpr = dprRef.current;
    const w = sizeRef.current.w;
    const h = sizeRef.current.h;

    // Reset transform, then scale for DPR and enable high-quality smoothing
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Cover-fill the canvas (like background-size: cover)
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = w / h;

    let drawW: number, drawH: number, drawX: number, drawY: number;
    if (imgRatio > canvasRatio) {
      drawH = h;
      drawW = drawH * imgRatio;
      drawX = (w - drawW) / 2;
      drawY = 0;
    } else {
      drawW = w;
      drawH = drawW / imgRatio;
      drawX = 0;
      drawY = (h - drawH) / 2;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  // Preload all frames
  useEffect(() => {
    let loaded = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loaded++;
        setLoadingProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
        if (loaded === TOTAL_FRAMES) {
          setIsLoaded(true);
          syncCanvasSize();
          drawFrame(0);
        }
      };
      img.onerror = () => {
        loaded++;
        setLoadingProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
      };
      images.push(img);
    }
    imagesRef.current = images;
  }, [drawFrame, syncCanvasSize]);

  // Scroll-driven animation + text fade (single scroll listener)
  const [textOpacity, setTextOpacity] = useState(1);

  useEffect(() => {
    if (!isLoaded) return;

    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const viewportHeight = window.innerHeight;
      const scrolled = -rect.top;
      const scrollRange = sectionHeight - viewportHeight;
      const scrollFraction = clamp(scrolled / scrollRange, 0, 1);

      // Frame index
      const frameIndex = Math.min(
        Math.floor(scrollFraction * TOTAL_FRAMES),
        TOTAL_FRAMES - 1
      );

      if (frameIndex !== currentFrameRef.current) {
        currentFrameRef.current = frameIndex;
        drawFrame(frameIndex);
      }

      // Text fades out during first 20% of scroll
      setTextOpacity(clamp(1 - scrollFraction / 0.2, 0, 1));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isLoaded, drawFrame]);

  // Handle resize — sync size then redraw
  useEffect(() => {
    if (!isLoaded) return;

    const handleResize = () => {
      syncCanvasSize();
      drawFrame(currentFrameRef.current);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [isLoaded, drawFrame, syncCanvasSize]);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: '500vh' }}
      aria-label="Hero — Animação de whey protein"
    >
      {/* Sticky container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-musgo-preto">
        {/* Loading overlay */}
        {!isLoaded && (
          <div className="absolute inset-0 z-20 bg-musgo-preto flex flex-col items-center justify-center gap-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center gap-5"
            >
              <span className="font-titulo text-3xl md:text-4xl text-osso font-bold tracking-wider">
                SYNTHESIZE
              </span>
              <div className="w-56 h-[2px] bg-musgo-escuro/40 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #8CC63F, #9ACD32)',
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${loadingProgress}%` }}
                  transition={{ duration: 0.2, ease: 'linear' }}
                />
              </div>
              <span className="text-osso/40 font-destaque text-xs uppercase tracking-[0.2em]">
                {loadingProgress}%
              </span>
            </motion.div>
          </div>
        )}

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ filter: 'contrast(1.02)' }}
          aria-hidden="true"
        />

        {/* Gradient overlays for depth */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            opacity: textOpacity,
            background:
              'linear-gradient(to bottom, rgba(31,42,32,0.55) 0%, rgba(31,42,32,0.2) 40%, rgba(31,42,32,0.1) 60%, rgba(31,42,32,0.4) 100%)',
          }}
        />
        {/* Always-on vignette */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 50%, rgba(31,42,32,0.3) 100%)',
          }}
        />

        {/* Gradient fade transition to Nossos Best-Sellers (#FAF9F6 / osso) */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[240px] md:h-[300px] z-10 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, rgba(250, 249, 246, 0) 0%, rgba(250, 249, 246, 0.6) 65%, #FAF9F6 100%)',
          }}
        />

        {/* Text content */}
        <div
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4"
          style={{
            opacity: textOpacity,
            transform: `translateY(${(1 - textOpacity) * -40}px)`,
            pointerEvents: textOpacity < 0.1 ? 'none' : 'auto',
            willChange: 'opacity, transform',
          }}
        >
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="font-destaque text-xs md:text-sm uppercase tracking-[0.35em] text-terracota font-bold mb-4"
          >
            SYNTHESIZE NUTRITION SCIENCE
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-terracota text-musgo-preto font-destaque font-bold text-xs md:text-sm uppercase tracking-widest mb-4 shadow-xl"
          >
            <span>Are you ready?</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
            className="font-titulo text-6xl md:text-8xl lg:text-9xl font-bold text-osso mb-4 tracking-tight leading-none"
          >
            SYNTHESIZE
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isLoaded ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
            className="w-16 h-1 bg-terracota mb-6 rounded-full"
          />

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.9, ease: 'easeOut' }}
            className="font-corpo text-sm md:text-base text-osso/80 max-w-md mb-10 leading-relaxed font-medium"
          >
            Suplementação de nível superior para atletas e praticantes que exigem transparência, pureza e resultados reais.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <Link href="/produtos">
              <Button size="lg">Conheça nossos produtos</Button>
            </Link>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isLoaded ? { opacity: 0.6 } : {}}
            transition={{ duration: 1, delay: 1.6 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-5 h-8 border border-osso/30 rounded-full flex items-start justify-center pt-1.5"
            >
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-1 h-1 bg-osso/50 rounded-full"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Storytelling phrases layer — scrolls naturally over the 500vh sticky hero background */}
      <div className="absolute top-[85vh] bottom-[25vh] left-0 right-0 z-30 pointer-events-none flex flex-col justify-between px-6 sm:px-12 md:px-20 lg:px-32 py-10">
        {storyPhrases.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: item.side === 'left' ? -65 : 65 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: '-22% 0px -22% 0px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className={`flex flex-col ${
              item.side === 'left'
                ? 'items-start text-left self-start'
                : 'items-end text-right self-end'
            } max-w-lg sm:max-w-xl md:max-w-2xl`}
          >
            <span className="font-destaque text-[10px] sm:text-xs uppercase tracking-[0.28em] text-terracota-warm mb-2 drop-shadow-[0_2px_8px_rgba(18,24,19,0.85)]">
              {item.subtitle}
            </span>
            <p className="font-titulo text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-osso tracking-tight leading-tight drop-shadow-[0_4px_28px_rgba(18,24,19,0.95)]">
              {item.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
