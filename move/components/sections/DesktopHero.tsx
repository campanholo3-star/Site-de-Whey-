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

export default function DesktopHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const targetScrollFractionRef = useRef(0);
  const currentScrollFractionRef = useRef(0);
  const lastTickTimeRef = useRef(0);
  const lowFpsCountRef = useRef(0);
  const dprRef = useRef(1);
  const sizeRef = useRef({ w: 0, h: 0 });

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  const [textOpacity, setTextOpacity] = useState(1);

  // Size the canvas backing store once (or on resize)
  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    if (
      rect.width === sizeRef.current.w &&
      rect.height === sizeRef.current.h &&
      dpr === dprRef.current
    )
      return;
    sizeRef.current = { w: rect.width, h: rect.height };
    dprRef.current = dpr;

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
  }, []);

  // Draw a specific frame on canvas
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const img = imagesRef.current[frameIndex];
    if (!canvas || !ctx || !img || img.naturalWidth === 0) return;

    const dpr = dprRef.current;
    const w = sizeRef.current.w;
    const h = sizeRef.current.h;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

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

  // Preload frames in priority + batches
  useEffect(() => {
    const total = TOTAL_FRAMES;
    const priorityCount = 15;
    const images: HTMLImageElement[] = [];

    // Pre-populate images array
    for (let i = 1; i <= total; i++) {
      const img = new Image();
      images.push(img);
    }
    imagesRef.current = images;

    let loadedCount = 0;

    const updateProgress = () => {
      loadedCount++;
      setLoadingProgress(Math.round((loadedCount / total) * 100));

      // Draw first frame immediately once loaded
      if (loadedCount === 1 && images[0].complete && images[0].naturalWidth > 0) {
        syncCanvasSize();
        drawFrame(0);
      }
    };

    // Load priority frames (1 to 15)
    let priorityLoaded = 0;

    const startBackgroundLoading = () => {
      const batchSize = 16;
      const remainingStart = priorityCount + 1;
      const remainingCount = total - priorityCount;
      const totalBatches = Math.ceil(remainingCount / batchSize);

      const loadBatch = (batchIdx: number) => {
        if (batchIdx >= totalBatches) {
          setIsLoaded(true);
          return;
        }

        const startIdx = remainingStart + batchIdx * batchSize;
        const endIdx = Math.min(startIdx + batchSize - 1, total);
        let batchLoadedCount = 0;
        const batchTotal = endIdx - startIdx + 1;

        for (let i = startIdx; i <= endIdx; i++) {
          const img = images[i - 1];
          img.onload = () => {
            updateProgress();
            batchLoadedCount++;
            if (batchLoadedCount === batchTotal) {
              loadBatch(batchIdx + 1);
            }
          };
          img.onerror = () => {
            updateProgress();
            batchLoadedCount++;
            if (batchLoadedCount === batchTotal) {
              loadBatch(batchIdx + 1);
            }
          };
          img.src = getFramePath(i);
        }
      };

      loadBatch(0);
    };

    for (let i = 1; i <= priorityCount; i++) {
      const img = images[i - 1];
      img.onload = () => {
        updateProgress();
        priorityLoaded++;
        if (priorityLoaded === priorityCount) {
          setIsLoaded(true);
          syncCanvasSize();
          drawFrame(0);
          startBackgroundLoading();
        }
      };
      img.onerror = () => {
        updateProgress();
        priorityLoaded++;
        if (priorityLoaded === priorityCount) {
          setIsLoaded(true);
          syncCanvasSize();
          drawFrame(0);
          startBackgroundLoading();
        }
      };
      img.src = getFramePath(i);
    }
  }, [drawFrame, syncCanvasSize]);

  // Animation Loop (lerp scroll-driven sequence)
  useEffect(() => {
    let active = true;

    const tick = () => {
      if (!active) return;

      const target = targetScrollFractionRef.current;
      const current = currentScrollFractionRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.0001) {
        // Smooth interpolation
        currentScrollFractionRef.current += diff * 0.12;

        const frameIndex = Math.min(
          Math.floor(currentScrollFractionRef.current * TOTAL_FRAMES),
          TOTAL_FRAMES - 1
        );

        // Find nearest loaded frame if target is not complete
        let finalFrameIndex = frameIndex;
        const img = imagesRef.current[frameIndex];
        if (!img || !img.complete || img.naturalWidth === 0) {
          let nearest = -1;
          let minDistance = Infinity;
          for (let idx = 0; idx < TOTAL_FRAMES; idx++) {
            const currentImg = imagesRef.current[idx];
            if (currentImg && currentImg.complete && currentImg.naturalWidth > 0) {
              const distance = Math.abs(idx - frameIndex);
              if (distance < minDistance) {
                minDistance = distance;
                nearest = idx;
              }
            }
          }
          if (nearest !== -1) {
            finalFrameIndex = nearest;
          }
        }

        if (finalFrameIndex !== currentFrameRef.current) {
          currentFrameRef.current = finalFrameIndex;
          drawFrame(finalFrameIndex);
        }

        setTextOpacity(clamp(1 - currentScrollFractionRef.current / 0.2, 0, 1));

        // Monitor performance on mobile devices
        const now = performance.now();
        if (lastTickTimeRef.current > 0) {
          const dt = now - lastTickTimeRef.current;
          // Render frame time > 45ms corresponds to < 22 FPS
          if (dt > 45 && window.innerWidth < 768) {
            lowFpsCountRef.current += 1;
            if (lowFpsCountRef.current >= 8) {
              setUseFallback(true);
            }
          } else if (dt < 25) {
            lowFpsCountRef.current = Math.max(0, lowFpsCountRef.current - 1);
          }
        }
        lastTickTimeRef.current = now;
      } else {
        currentScrollFractionRef.current = target;
        lastTickTimeRef.current = 0; // Reset tick time when idle
      }

      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    return () => {
      active = false;
    };
  }, [drawFrame]);

  // Scroll listener (ultra fast, setting target scroll position only)
  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const viewportHeight = window.innerHeight;
      const scrolled = -rect.top;
      const scrollRange = sectionHeight - viewportHeight;

      if (scrollRange > 0) {
        targetScrollFractionRef.current = clamp(scrolled / scrollRange, 0, 1);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle Resize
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

        {/* Canvas / Fallback */}
        {useFallback ? (
          <div className="absolute inset-0 flex items-center justify-center bg-musgo-preto z-0">
            <img
              src="/frames144/frame_0001.webp"
              alt="Synthesize Whey Protein"
              className="w-auto h-[70vh] max-h-[600px] object-contain animate-float-product"
              style={{ filter: 'contrast(1.02)' }}
            />
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ filter: 'contrast(1.02)' }}
            aria-hidden="true"
          />
        )}

        {/* CSS Fallback Animation Styles */}
        <style dangerouslySetInnerHTML={{
          __html: `
          @keyframes floatProduct {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(1.5deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }
          .animate-float-product {
            animation: floatProduct 5s ease-in-out infinite;
          }
        `}} />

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
            className={`flex flex-col ${item.side === 'left'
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
