import { useEffect, useRef, useCallback } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  originalX: number;
  originalY: number;
  life: number;
  maxLife: number;
}

const MagneticCursor = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number>();
  
  const MAGNETIC_RADIUS = 180;
  const PARTICLE_COUNT = 120;
  const MAGNETIC_STRENGTH = 0.08;
  const RETURN_STRENGTH = 0.02;
  const FRICTION = 0.95;

  const colors = [
    'hsla(186, 100%, 50%, 0.8)', // cyan
    'hsla(152, 100%, 50%, 0.8)', // mint
    'hsla(186, 100%, 70%, 0.6)', // light cyan
    'hsla(152, 100%, 70%, 0.6)', // light mint
    'hsla(200, 100%, 60%, 0.7)', // blue
  ];

  const createParticle = useCallback((canvas: HTMLCanvasElement): Particle => {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    return {
      x,
      y,
      vx: 0,
      vy: 0,
      size: Math.random() * 4 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      originalX: x,
      originalY: y,
      life: Math.random() * 100,
      maxLife: 100 + Math.random() * 100,
    };
  }, []);

  const initParticles = useCallback((canvas: HTMLCanvasElement) => {
    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () => createParticle(canvas));
  }, [createParticle]);

  const updateParticle = useCallback((particle: Particle, canvas: HTMLCanvasElement) => {
    const dx = mouseRef.current.x - particle.x;
    const dy = mouseRef.current.y - particle.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Magnetic attraction within radius
    if (distance < MAGNETIC_RADIUS && distance > 0) {
      const force = (MAGNETIC_RADIUS - distance) / MAGNETIC_RADIUS;
      const angle = Math.atan2(dy, dx);
      const magneticForce = force * force * MAGNETIC_STRENGTH;
      
      particle.vx += Math.cos(angle) * magneticForce * 10;
      particle.vy += Math.sin(angle) * magneticForce * 10;
      
      // Add glow effect when close to cursor
      particle.size = Math.min(particle.size + force * 0.3, 8);
    } else {
      // Gradually return to original size
      particle.size = Math.max(particle.size - 0.1, 2);
    }

    // Return force to original position
    const returnDx = particle.originalX - particle.x;
    const returnDy = particle.originalY - particle.y;
    particle.vx += returnDx * RETURN_STRENGTH;
    particle.vy += returnDy * RETURN_STRENGTH;

    // Apply friction
    particle.vx *= FRICTION;
    particle.vy *= FRICTION;

    // Update position
    particle.x += particle.vx;
    particle.y += particle.vy;

    // Update life
    particle.life++;
    if (particle.life > particle.maxLife) {
      // Reset particle
      particle.originalX = Math.random() * canvas.width;
      particle.originalY = Math.random() * canvas.height;
      particle.x = particle.originalX;
      particle.y = particle.originalY;
      particle.life = 0;
      particle.maxLife = 100 + Math.random() * 100;
    }
  }, []);

  const drawParticle = useCallback((ctx: CanvasRenderingContext2D, particle: Particle) => {
    const dx = mouseRef.current.x - particle.x;
    const dy = mouseRef.current.y - particle.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // Calculate opacity based on distance to cursor
    let opacity = 0.4;
    if (distance < MAGNETIC_RADIUS) {
      opacity = 0.4 + (1 - distance / MAGNETIC_RADIUS) * 0.6;
    }

    // Draw glow
    const gradient = ctx.createRadialGradient(
      particle.x, particle.y, 0,
      particle.x, particle.y, particle.size * 3
    );
    gradient.addColorStop(0, particle.color.replace(/[\d.]+\)$/, `${opacity})`));
    gradient.addColorStop(1, 'transparent');
    
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw core
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fillStyle = particle.color.replace(/[\d.]+\)$/, `${opacity})`);
    ctx.fill();
  }, []);

  const drawConnections = useCallback((ctx: CanvasRenderingContext2D, particles: Particle[]) => {
    // Draw lines between particles close to cursor
    particles.forEach((p1, i) => {
      const d1 = Math.sqrt(
        Math.pow(mouseRef.current.x - p1.x, 2) + 
        Math.pow(mouseRef.current.y - p1.y, 2)
      );
      
      if (d1 < MAGNETIC_RADIUS) {
        particles.slice(i + 1).forEach(p2 => {
          const d2 = Math.sqrt(
            Math.pow(mouseRef.current.x - p2.x, 2) + 
            Math.pow(mouseRef.current.y - p2.y, 2)
          );
          
          if (d2 < MAGNETIC_RADIUS) {
            const dist = Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
            if (dist < 80) {
              const opacity = (1 - dist / 80) * 0.3;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `hsla(186, 100%, 50%, ${opacity})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        });
      }
    });
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update and draw particles
    particlesRef.current.forEach(particle => {
      updateParticle(particle, canvas);
      drawParticle(ctx, particle);
    });

    // Draw connections
    drawConnections(ctx, particlesRef.current);

    // Draw cursor glow
    const cursorGradient = ctx.createRadialGradient(
      mouseRef.current.x, mouseRef.current.y, 0,
      mouseRef.current.x, mouseRef.current.y, MAGNETIC_RADIUS
    );
    cursorGradient.addColorStop(0, 'hsla(186, 100%, 50%, 0.05)');
    cursorGradient.addColorStop(0.5, 'hsla(186, 100%, 50%, 0.02)');
    cursorGradient.addColorStop(1, 'transparent');
    
    ctx.beginPath();
    ctx.arc(mouseRef.current.x, mouseRef.current.y, MAGNETIC_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = cursorGradient;
    ctx.fill();

    animationRef.current = requestAnimationFrame(animate);
  }, [updateParticle, drawParticle, drawConnections]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles(canvas);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate, initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ opacity: 0.9 }}
    />
  );
};

export default MagneticCursor;
