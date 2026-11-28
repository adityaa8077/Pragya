'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SunflowerShowerProps {
  active: boolean;
}

type ParticleKind = 'sunflower' | 'golden-petal' | 'amber-petal' | 'gold-shimmer';

interface ShowerParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  swaySpeed: number;
  swayRange: number;
  swayAngle: number;
  secondaryPhase: number;
  rotation: number;
  rotationSpeed: number;
  flipAngle: number;
  flipSpeed: number;
  opacity: number;
  kind: ParticleKind;
}

export default function SunflowerShower({ active }: SunflowerShowerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let viewportW = window.innerWidth;
    let viewportH = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewportW = window.innerWidth;
      viewportH = window.innerHeight;
      canvas.width = Math.floor(viewportW * dpr);
      canvas.height = Math.floor(viewportH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count = 60;
    const particles: ShowerParticle[] = [];

    const pickKind = (index: number): ParticleKind => {
      if (index % 5 === 0) return 'gold-shimmer';
      if (index % 3 === 0) return 'golden-petal';
      if (index % 4 === 1) return 'amber-petal';
      return 'sunflower';
    };

    const createParticle = (initial: boolean, index: number): ShowerParticle => {
      const kind = pickKind(index);
      const isSunflower = kind === 'sunflower';
      return {
        x: Math.random() * viewportW,
        y: initial ? Math.random() * viewportH - viewportH : -50 - Math.random() * 80,
        size: isSunflower ? Math.random() * 18 + 15 : Math.random() * 11 + 8,
        speedY: isSunflower ? Math.random() * 1.15 + 0.9 : Math.random() * 1.45 + 1.0,
        speedX: (Math.random() - 0.5) * 0.45,
        swaySpeed: Math.random() * 0.022 + 0.01,
        swayRange: Math.random() * 1.3 + 0.55,
        swayAngle: Math.random() * Math.PI * 2,
        secondaryPhase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.024,
        flipAngle: Math.random() * Math.PI * 2,
        flipSpeed: Math.random() * 0.022 + 0.008,
        opacity: Math.random() * 0.35 + 0.58,
        kind,
      };
    };

    for (let i = 0; i < count; i++) {
      particles.push(createParticle(true, i));
    }

    const drawSunflower = (c: CanvasRenderingContext2D, size: number, alpha: number) => {
      const petalCount = 14;
      const innerRadius = size * 0.38;
      const petalLength = size * 0.62;

      c.save();
      c.globalAlpha = alpha;

      for (let p = 0; p < petalCount; p++) {
        const angle = (p * Math.PI * 2) / petalCount;
        c.save();
        c.rotate(angle);

        const petalGrad = c.createLinearGradient(0, innerRadius, 0, innerRadius + petalLength);
        petalGrad.addColorStop(0, '#D4AF37');
        petalGrad.addColorStop(0.5, '#fbbf24');
        petalGrad.addColorStop(1, '#fef08a');

        c.fillStyle = petalGrad;
        c.beginPath();
        c.moveTo(0, innerRadius);
        c.bezierCurveTo(
          -size * 0.16,
          innerRadius + petalLength * 0.5,
          -size * 0.1,
          innerRadius + petalLength,
          0,
          innerRadius + petalLength
        );
        c.bezierCurveTo(
          size * 0.1,
          innerRadius + petalLength,
          size * 0.16,
          innerRadius + petalLength * 0.5,
          0,
          innerRadius
        );
        c.closePath();
        c.fill();

        c.strokeStyle = 'rgba(217, 119, 6, 0.32)';
        c.lineWidth = 0.85;
        c.beginPath();
        c.moveTo(0, innerRadius);
        c.lineTo(0, innerRadius + petalLength * 0.82);
        c.stroke();

        c.restore();
      }

      const centerGrad = c.createRadialGradient(0, 0, 0, 0, 0, innerRadius);
      centerGrad.addColorStop(0, '#451a03');
      centerGrad.addColorStop(0.7, '#78350f');
      centerGrad.addColorStop(1, '#92400e');
      c.fillStyle = centerGrad;
      c.beginPath();
      c.arc(0, 0, innerRadius, 0, Math.PI * 2);
      c.fill();

      c.strokeStyle = 'rgba(212, 175, 55, 0.55)';
      c.lineWidth = 1.2;
      c.setLineDash([2, 3]);
      c.beginPath();
      c.arc(0, 0, innerRadius * 0.65, 0, Math.PI * 2);
      c.stroke();

      c.restore();
    };

    const drawPetal = (
      c: CanvasRenderingContext2D,
      size: number,
      alpha: number,
      kind: Exclude<ParticleKind, 'sunflower'>
    ) => {
      c.save();
      c.globalAlpha = alpha;

      const grad = c.createLinearGradient(0, -size, 0, size);
      if (kind === 'golden-petal') {
        grad.addColorStop(0, '#F5F2E8');
        grad.addColorStop(0.35, '#D4AF37');
        grad.addColorStop(1, '#9a781c');
      } else if (kind === 'gold-shimmer') {
        grad.addColorStop(0, '#fef08a');
        grad.addColorStop(0.5, '#D4AF37');
        grad.addColorStop(1, '#B76E79');
      } else {
        grad.addColorStop(0, '#fef08a');
        grad.addColorStop(0.5, '#FFB347');
        grad.addColorStop(1, '#d97706');
      }

      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(0, -size);
      c.bezierCurveTo(-size * 0.44, -size * 0.35, -size * 0.42, size * 0.45, 0, size);
      c.bezierCurveTo(size * 0.42, size * 0.45, size * 0.44, -size * 0.35, 0, -size);
      c.closePath();
      c.fill();

      c.strokeStyle = 'rgba(245, 242, 232, 0.25)';
      c.lineWidth = 0.7;
      c.beginPath();
      c.moveTo(0, -size * 0.75);
      c.lineTo(0, size * 0.75);
      c.stroke();

      c.restore();
    };

    let animId = 0;
    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;

      ctx.clearRect(0, 0, viewportW, viewportH);

      for (let i = 0; i < particles.length; i++) {
        const item = particles[i];

        item.y += item.speedY * dt;
        item.swayAngle += item.swaySpeed * dt;
        item.secondaryPhase += item.swaySpeed * 0.45 * dt;

        const breeze =
          Math.sin(item.swayAngle) * item.swayRange +
          Math.cos(item.secondaryPhase) * (item.swayRange * 0.35);

        item.x += (item.speedX + breeze) * dt;
        item.rotation += item.rotationSpeed * dt;
        item.flipAngle += item.flipSpeed * dt;

        if (item.y > viewportH + 60) {
          particles[i] = createParticle(false, i);
          continue;
        }
        if (item.x < -60) item.x = viewportW + 50;
        if (item.x > viewportW + 60) item.x = -50;

        // Smooth edge alpha fade
        let edgeFade = 1;
        if (item.y < 40) {
          edgeFade = Math.max(0, (item.y + 40) / 80);
        } else if (item.y > viewportH - 100) {
          edgeFade = Math.max(0, (viewportH + 40 - item.y) / 140);
        }
        const effectiveAlpha = item.opacity * edgeFade;
        if (effectiveAlpha <= 0.01) continue;

        ctx.save();
        ctx.translate(item.x, item.y);

        // Smooth 3D tumble with subtle minimum scale so silhouettes remain graceful
        const cosFlip = Math.cos(item.flipAngle);
        const scaleY = Math.sign(cosFlip || 1) * Math.max(0.22, Math.abs(cosFlip));
        ctx.scale(1, scaleY);
        ctx.rotate(item.rotation);

        if (item.kind === 'sunflower') {
          drawSunflower(ctx, item.size, effectiveAlpha);
        } else {
          drawPetal(ctx, item.size, effectiveAlpha, item.kind);
        }

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [active]);

  return (
    <AnimatePresence>
      {active && (
        <motion.canvas
          ref={canvasRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="fixed inset-0 pointer-events-none z-[125] w-full h-full"
          aria-hidden="true"
        />
      )}
    </AnimatePresence>
  );
}
