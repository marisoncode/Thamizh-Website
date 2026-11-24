import React, { useEffect, useRef } from 'react';

/**
 * 3D Disney Round Water Drop Cursor with Click Water Splash
 * - Pure round glossy 3D water droplet / bead with crystal specular glints & aquatic refraction
 * - On click: pops out realistic, bouncy 3D mini water droplets & expanding ripples
 * - Auto-detects mouse devices (pointer: fine) so touch/mobile devices are untouched
 */
const WaterDropCursor = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Only enable on devices with a mouse/fine pointer
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track mouse coordinates
    const mouse = {
      x: width / 2,
      y: height / 2,
      smoothX: width / 2,
      smoothY: height / 2,
      isHovering: false,
      isDown: false,
      isVisible: false,
    };

    let time = 0;
    let clickScale = 1;

    // Splash particles and ripples
    const splashDroplets = [];
    const splashRipples = [];

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Enable custom cursor styling
    document.documentElement.classList.add('water-drop-cursor-active');

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.isVisible = true;

      // Check if hovering clickable interactive element
      const target = e.target;
      if (
        target &&
        (target.closest('button') ||
          target.closest('a') ||
          target.closest('[role="button"]') ||
          target.closest('.cursor-pointer') ||
          target.closest('input'))
      ) {
        mouse.isHovering = true;
      } else {
        mouse.isHovering = false;
      }
    };

    const spawnSplash = (clickX, clickY) => {
      // 1. Squash main droplet
      clickScale = 0.55;

      // 2. Spawn 16 bouncy 3D mini droplets popping outward
      const particleCount = 16;
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.4;
        const speed = 3.5 + Math.random() * 5.5;
        splashDroplets.push({
          x: clickX,
          y: clickY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.8,
          radius: 2.8 + Math.random() * 3.8,
          alpha: 1,
          gravity: 0.22,
          friction: 0.95,
          life: 1,
          decay: 0.022 + Math.random() * 0.016,
        });
      }

      // 3. Expanding water ripples
      splashRipples.push({
        x: clickX,
        y: clickY,
        r: 5,
        maxR: 40 + Math.random() * 12,
        alpha: 0.9,
        speed: 2.4,
      });
      splashRipples.push({
        x: clickX,
        y: clickY,
        r: 2,
        maxR: 26 + Math.random() * 8,
        alpha: 0.95,
        speed: 1.7,
      });
    };

    const handleMouseDown = (e) => {
      mouse.isDown = true;
      spawnSplash(e.clientX, e.clientY);
    };

    const handleMouseUp = () => {
      mouse.isDown = false;
    };

    const handleMouseLeave = () => {
      mouse.isVisible = false;
    };

    const handleMouseEnter = () => {
      mouse.isVisible = true;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    /**
     * Render a pure Round 3D Disney Water Drop
     */
    const renderRoundDrop = (ctx, x, y, radius, alpha = 1) => {
      if (radius <= 0 || alpha <= 0) return;
      ctx.save();
      ctx.translate(x, y);

      // 1. Soft aquatic drop shadow
      ctx.shadowColor = `rgba(3, 105, 161, ${0.45 * alpha})`;
      ctx.shadowBlur = Math.max(3, radius * 0.9);
      ctx.shadowOffsetY = Math.max(1.5, radius * 0.3);

      // 2. 3D Body Gradient (Luminous aqua to deep ocean blue rim)
      const grad = ctx.createRadialGradient(
        -radius * 0.3,
        -radius * 0.3,
        radius * 0.08,
        0,
        0,
        radius
      );
      grad.addColorStop(0, `rgba(235, 248, 255, ${0.98 * alpha})`); // crystalline highlight center
      grad.addColorStop(0.28, `rgba(56, 189, 248, ${0.85 * alpha})`); // bright Disney sky blue
      grad.addColorStop(0.74, `rgba(14, 165, 233, ${0.72 * alpha})`); // oceanic turquoise
      grad.addColorStop(1, `rgba(2, 132, 199, ${0.92 * alpha})`);     // refractive deep ocean rim

      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Reset shadow for clean highlights
      ctx.shadowColor = 'transparent';

      // 3. Crisp outer rim highlight
      ctx.lineWidth = Math.max(1, radius * 0.1);
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.55 * alpha})`;
      ctx.stroke();

      // 4. Primary Specular Highlight (The iconic 3D Disney glint on top-left)
      ctx.beginPath();
      ctx.ellipse(
        -radius * 0.32,
        -radius * 0.32,
        radius * 0.38,
        radius * 0.22,
        -Math.PI / 4,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = `rgba(255, 255, 255, ${0.98 * alpha})`;
      ctx.fill();

      // 5. Secondary Pin-Dot Highlight (bottom-right ambient bounce)
      ctx.beginPath();
      ctx.arc(radius * 0.32, radius * 0.32, Math.max(1, radius * 0.14), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${0.8 * alpha})`;
      ctx.fill();

      ctx.restore();
    };

    // Main animation loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.05;

      // Smooth lag for liquid inertia
      const ease = 0.28;
      mouse.smoothX += (mouse.x - mouse.smoothX) * ease;
      mouse.smoothY += (mouse.y - mouse.smoothY) * ease;

      // Subtle organic breathing cycle
      const breathe = Math.sin(time) * 0.4;

      // Smoothly recover click squash
      clickScale += (1 - clickScale) * 0.16;

      // 1. Draw expanding splash ripples
      for (let i = splashRipples.length - 1; i >= 0; i--) {
        const ripple = splashRipples[i];
        ripple.r += ripple.speed;
        ripple.alpha *= 0.93;

        if (ripple.r >= ripple.maxR || ripple.alpha <= 0.02) {
          splashRipples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.r, 0, Math.PI * 2);
        ctx.lineWidth = Math.max(1, 2.5 * (1 - ripple.r / ripple.maxR));
        ctx.strokeStyle = `rgba(56, 189, 248, ${ripple.alpha})`;
        ctx.shadowColor = 'rgba(14, 165, 233, 0.45)';
        ctx.shadowBlur = 6;
        ctx.stroke();
        ctx.restore();
      }

      // 2. Draw splashing 3D mini droplets
      for (let i = splashDroplets.length - 1; i >= 0; i--) {
        const drop = splashDroplets[i];
        drop.x += drop.vx;
        drop.y += drop.vy;
        drop.vy += drop.gravity;
        drop.vx *= drop.friction;
        drop.vy *= drop.friction;
        drop.life -= drop.decay;
        drop.alpha = Math.max(0, drop.life);

        if (drop.life <= 0) {
          splashDroplets.splice(i, 1);
          continue;
        }

        renderRoundDrop(ctx, drop.x, drop.y, drop.radius * drop.alpha, drop.alpha);
      }

      // 3. Draw main 3D Disney round water droplet
      if (mouse.isVisible) {
        const baseRadius = mouse.isHovering ? 12 : 9;
        const currentRadius = (baseRadius + breathe) * clickScale;

        renderRoundDrop(
          ctx,
          mouse.smoothX,
          mouse.smoothY,
          currentRadius,
          1
        );
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.documentElement.classList.remove('water-drop-cursor-active');
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999] w-full h-full"
      aria-hidden="true"
    />
  );
};

export default WaterDropCursor;
