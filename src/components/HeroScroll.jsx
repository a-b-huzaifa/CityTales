import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeroScroll.css';

gsap.registerPlugin(ScrollTrigger);

const HeroScroll = () => {
  const triggerRef = useRef(null);
  const canvasRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const indicatorRef = useRef(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const totalFrames = 40;
  const frameIndexRef = useRef(0);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) {
      setLoading(false);
      return;
    }

    let loadedCount = 0;
    const loadedImages = [];

    const onLoad = () => {
      loadedCount++;
      const progress = Math.round((loadedCount / totalFrames) * 100);
      setLoadProgress(progress);
      if (loadedCount === totalFrames) {
        setImages(loadedImages);
        setLoading(false);
      }
    };

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const paddedIndex = String(i).padStart(3, '0');
      img.src = `/hero-frames/ezgif-frame-${paddedIndex}.png`;
      img.onload = onLoad;
      img.onerror = onLoad;
      loadedImages.push(img);
    }
  }, [isMobile]);

  const drawFrame = (index, currentImages = images) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = currentImages[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = canvas.width / canvas.height;

    let drawWidth, drawHeight, drawX, drawY;

    if (imgRatio > canvasRatio) {
      drawHeight = canvas.height;
      drawWidth = canvas.height * imgRatio;
      drawX = (canvas.width - drawWidth) / 2;
      drawY = 0;
    } else {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      drawX = 0;
      drawY = (canvas.height - drawHeight) / 2;
    }

    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  };

  useEffect(() => {
    if (loading || isMobile || images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(frameIndexRef.current);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    drawFrame(0);

    const frameObj = { frame: 0 };
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: 'top top',
        end: '+=150%',
        scrub: 0.3,
        pin: true,
        onUpdate: (self) => {
          const index = Math.min(
            totalFrames - 1,
            Math.max(0, Math.floor(self.progress * totalFrames))
          );
          frameIndexRef.current = index;
          drawFrame(index);
        },
      },
    });

    tl.to(frameObj, {
      frame: totalFrames - 1,
      snap: 'frame',
      ease: 'none',
      duration: 1,
    }, 0);

    tl.to([text1Ref.current, indicatorRef.current], {
      opacity: 0,
      y: -50,
      ease: 'power2.inOut',
      duration: 0.3,
    }, 0.1);

    tl.fromTo(text2Ref.current, 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        ease: 'power2.inOut',
        duration: 0.3,
      },
      0.45
    );

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (tl.scrollTrigger) {
        tl.scrollTrigger.kill();
      }
      tl.kill();
    };
  }, [loading, isMobile, images]);

  if (isMobile) {
    return (
      <section className="hero-mobile">
        <div className="hero-mobile-bg"></div>
        <div className="hero-content-overlay">
          <span className="hero-tag label-md">CityTales Narrative Walks</span>
          <h1 className="hero-title display-xl">Every street has a story.</h1>
          <p className="hero-subtitle body-lg">
            Uncover the secret chronicles of cities, custom curated for the curious traveler.
          </p>
          <div className="hero-cta-wrapper">
            <a href="#intro" className="scroll-hint label-sm">Scroll to explore</a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div ref={triggerRef} className="hero-scroll-container">
      {loading ? (
        <div className="hero-loader">
          <div className="loader-content">
            <h2 className="loader-title display-xl">CityTales</h2>
            <div className="progress-bar-container">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${loadProgress}%` }}
              ></div>
            </div>
            <span className="loader-percentage label-sm">
              Loading Narrative System &bull; {loadProgress}%
            </span>
          </div>
        </div>
      ) : (
        <>
          <canvas ref={canvasRef} className="hero-canvas" />
          <div className="hero-content-overlay pinned-content">
            <div className="hero-text-block text-block-1" ref={text1Ref}>
              <span className="hero-tag label-md">CityTales Narrative Walks</span>
              <h1 className="hero-title display-xl">Every street has a story.</h1>
              <p className="hero-subtitle body-lg">
                Uncover the secret chronicles of cities, custom curated for the curious traveler.
              </p>
            </div>

            <div className="hero-text-block text-block-2" ref={text2Ref}>
              <span className="hero-tag label-md">Step Into the Narrative</span>
              <h1 className="hero-title display-xl">Read the city as you walk.</h1>
              <p className="hero-subtitle body-lg">
                Bypass the tourist traps. Uncover the hidden histories of local enclaves.
              </p>
            </div>

            <div className="scroll-indicator" ref={indicatorRef}>
              <span className="scroll-text label-sm">Scroll to begin tale</span>
              <div className="scroll-line"></div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default HeroScroll;
