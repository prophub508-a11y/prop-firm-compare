"use client";
import React, { useEffect, useRef } from 'react';

export default function InteractiveWarpGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // --- TUNED PHYSICS ENGINE ---
    const spacing = 40; // Space between grid lines
    const tension = 0.05; // Spring tension (how fast it snaps back)
    const friction = 0.85; // Friction (how much it oscillates)
    const hoverRadius = 60; // MUCH SMALLER: Size of the mouse push radius (was 150)
    const pushStrength = 12; // Smoother, tighter push (was 15)

    let points = [];
    let cols, rows;

    let mouse = { x: -1000, y: -1000 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initGrid();
    };

    const initGrid = () => {
      points = [];
      cols = Math.floor(canvas.width / spacing) + 2;
      rows = Math.floor(canvas.height / spacing) + 2;

      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          const x = j * spacing - spacing;
          const y = i * spacing - spacing;
          points.push({
            ox: x, // Original X
            oy: y, // Original Y
            x: x,  // Current X
            y: y,  // Current Y
            vx: 0, // Velocity X
            vy: 0, // Velocity Y
          });
        }
      }
    };

    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Update Physics
      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        // Calculate distance from mouse
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Mouse repulsion
        if (dist < hoverRadius) {
          const force = (hoverRadius - dist) / hoverRadius;
          p.vx -= (dx / dist) * force * pushStrength;
          p.vy -= (dy / dist) * force * pushStrength;
        }

        // Spring back to original position
        p.vx += (p.ox - p.x) * tension;
        p.vy += (p.oy - p.y) * tension;

        // Apply friction
        p.vx *= friction;
        p.vy *= friction;

        // Update position
        p.x += p.vx;
        p.y += p.vy;
      }

      // 2. Draw Grid Lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)'; // Very subtle white line
      ctx.lineWidth = 1;

      // Draw horizontal lines
      for (let i = 0; i < rows; i++) {
        ctx.beginPath();
        for (let j = 0; j < cols; j++) {
          const p = points[i * cols + j];
          if (j === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      // Draw vertical lines
      for (let j = 0; j < cols; j++) {
        ctx.beginPath();
        for (let i = 0; i < rows; i++) {
          const p = points[i * cols + j];
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(update);
    };

    // Event Listeners
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener('mouseout', () => {
      mouse.x = -1000;
      mouse.y = -1000;
    });

    // Initialize
    resize();
    update();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{
         // Soft radial mask so the grid fades out at the edges
         maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 100%)',
         WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 100%)'
      }}
    />
  );
}