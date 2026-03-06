'use client';

import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  tag: string;
  date: string;
};

const POSTS: BlogPost[] = [
  {
    id: 'p1',
    title: 'Designing Agentic Workflows',
    excerpt: 'How autonomous systems shape procurement intelligence and decision quality.',
    content:
      'Agentic systems can coordinate data retrieval, risk analysis, and approval routing without sacrificing transparency. The premium user experience is the layer where complexity disappears and confidence remains.',
    tag: 'AI Systems',
    date: 'May 02, 2026',
  },
  {
    id: 'p2',
    title: 'The New Interface Material',
    excerpt: 'Glassmorphism, depth, and contrast in modern enterprise platforms.',
    content:
      'High-end interfaces are no longer ornamental. They are cognitive tools. Blur and contrast create layered focus, while responsive motion gives users immediate state awareness across dense workflows.',
    tag: 'Design',
    date: 'May 14, 2026',
  },
  {
    id: 'p3',
    title: 'Why Physics Improves Comprehension',
    excerpt: 'Using natural motion to communicate hierarchy and interaction affordance.',
    content:
      'When cards obey a believable physical model, users intuit what they can grab, move, and prioritize. Physics becomes a non-verbal UX language for structure and agency.',
    tag: 'Interaction',
    date: 'Jun 01, 2026',
  },
  {
    id: 'p4',
    title: 'Precision Micro-interactions',
    excerpt: 'Subtle particles, hover glows, and spring dynamics for premium polish.',
    content:
      'Micro-interactions should feel inevitable, not loud. A slight glow, a soft spring, and ambient particles can elevate the perceived quality of an interface without distracting from core actions.',
    tag: 'Front-end',
    date: 'Jun 20, 2026',
  },
];

const CARD_WIDTH = 310;
const CARD_HEIGHT = 220;

export default function GravityBlog() {
  const worldRef = useRef<HTMLDivElement | null>(null);
  const particlesCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const onResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };

    onResize();
    window.addEventListener('resize', onResize);

    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!worldRef.current || viewport.width === 0 || viewport.height === 0) return;

    let cleanup = () => {};
    let canceled = false;

    const initPhysics = async () => {
      const Matter = await import(/* @vite-ignore */ 'https://cdn.skypack.dev/matter-js');
      if (canceled || !worldRef.current) return;

      const engine = Matter.Engine.create({
        gravity: { x: 0, y: 1.05, scale: 0.0018 },
      });
      const runner = Matter.Runner.create();

      const wallThickness = 220;
      const walls = [
        Matter.Bodies.rectangle(
          viewport.width / 2,
          viewport.height + wallThickness / 2,
          viewport.width + wallThickness * 2,
          wallThickness,
          { isStatic: true, restitution: 0.85 },
        ),
        Matter.Bodies.rectangle(viewport.width / 2, -wallThickness / 2, viewport.width + wallThickness * 2, wallThickness, {
          isStatic: true,
        }),
        Matter.Bodies.rectangle(-wallThickness / 2, viewport.height / 2, wallThickness, viewport.height * 2, { isStatic: true }),
        Matter.Bodies.rectangle(
          viewport.width + wallThickness / 2,
          viewport.height / 2,
          wallThickness,
          viewport.height * 2,
          { isStatic: true },
        ),
      ];
      Matter.Composite.add(engine.world, walls);

      const bodies: Record<string, any> = {};
      POSTS.forEach((post, index) => {
        const body = Matter.Bodies.rectangle(
          120 + Math.random() * Math.max(180, viewport.width - 240),
          -260 - index * 160,
          CARD_WIDTH,
          CARD_HEIGHT,
          {
            restitution: 0.56,
            friction: 0.16,
            frictionAir: 0.018,
            density: 0.003,
            chamfer: { radius: 26 },
          },
        );

        Matter.Body.setVelocity(body, {
          x: (Math.random() - 0.5) * 2,
          y: Math.random() * 2,
        });

        bodies[post.id] = body;
        Matter.Composite.add(engine.world, body);
      });

      const mouse = Matter.Mouse.create(worldRef.current);
      const mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.18,
          render: { visible: false },
        },
      });

      Matter.Composite.add(engine.world, mouseConstraint);
      Matter.Runner.run(runner, engine);

      let raf = 0;
      const sync = () => {
        Object.entries(bodies).forEach(([id, body]) => {
          const card = cardRefs.current[id];
          if (!card || activePost?.id === id) return;

          card.style.transform = `translate3d(${body.position.x - CARD_WIDTH / 2}px, ${body.position.y - CARD_HEIGHT / 2}px, 0) rotate(${body.angle}rad)`;
        });

        raf = requestAnimationFrame(sync);
      };
      sync();

      const resizeWorld = () => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const [floor, ceiling, leftWall, rightWall] = walls;

        Matter.Body.setPosition(floor, { x: width / 2, y: height + wallThickness / 2 });
        Matter.Body.setPosition(ceiling, { x: width / 2, y: -wallThickness / 2 });
        Matter.Body.setPosition(leftWall, { x: -wallThickness / 2, y: height / 2 });
        Matter.Body.setPosition(rightWall, { x: width + wallThickness / 2, y: height / 2 });
      };

      window.addEventListener('resize', resizeWorld);

      cleanup = () => {
        window.removeEventListener('resize', resizeWorld);
        cancelAnimationFrame(raf);
        Matter.Runner.stop(runner);
        Matter.World.clear(engine.world, false);
        Matter.Engine.clear(engine);
      };
    };

    void initPhysics();

    return () => {
      canceled = true;
      cleanup();
    };
  }, [viewport.width, viewport.height, activePost?.id]);

  useEffect(() => {
    const canvas = particlesCanvasRef.current;
    if (!canvas || viewport.width === 0 || viewport.height === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    const mouse = { x: viewport.width / 2, y: viewport.height / 2 };
    const particleCount = Math.max(38, Math.floor((viewport.width * viewport.height) / 45000));

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * viewport.width,
      y: Math.random() * viewport.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.4,
    }));

    const onMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    window.addEventListener('mousemove', onMouseMove);

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const distance = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
        const pull = Math.max(0, 85 - distance) * 0.000085;

        p.vx += (dx / distance) * pull;
        p.vy += (dy / distance) * pull;

        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(230, 230, 255, 0.16)';
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(raf);
    };
  }, [viewport.width, viewport.height]);

  const activeMeta = useMemo(
    () =>
      activePost
        ? {
            title: activePost.title,
            tag: activePost.tag,
            date: activePost.date,
            content: activePost.content,
          }
        : null,
    [activePost],
  );

  return (
    <LayoutGroup>
      <div className="relative h-screen w-full overflow-hidden bg-[#0a0a0a] text-white" style={{ fontFamily: 'Inter, Geist, ui-sans-serif, system-ui, sans-serif' }}>
        <canvas ref={particlesCanvasRef} className="pointer-events-none absolute inset-0 opacity-80" />

        <header className="fixed left-1/2 top-5 z-50 flex w-[min(950px,92vw)] -translate-x-1/2 items-center justify-between rounded-2xl border border-white/20 bg-white/5 px-5 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <Sparkles className="h-4 w-4 text-white/80" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/75">Agentic Blog</span>
          </div>
          <nav className="flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-white/60">
            <span>Insights</span>
            <span>Research</span>
            <span>Studio</span>
          </nav>
        </header>

        <div ref={worldRef} className="absolute inset-0" style={{ perspective: '1200px' }}>
          {POSTS.map((post) => (
            <motion.button
              key={post.id}
              ref={(node) => {
                cardRefs.current[post.id] = node;
              }}
              layoutId={`card-${post.id}`}
              className="absolute left-0 top-0 z-20 h-[220px] w-[310px] overflow-hidden rounded-[26px] border border-white/30 bg-white/6 p-6 text-left shadow-[0_10px_45px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 0 1px rgba(160,190,255,0.8), 0 15px 55px rgba(66, 112, 255, 0.35)',
              }}
              transition={{ type: 'spring', stiffness: 270, damping: 22 }}
              onClick={() => setActivePost(post)}
            >
              <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-white/60">{post.tag}</p>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-[0.05em] text-white">{post.title}</h2>
              <p className="text-sm leading-relaxed text-white/72">{post.excerpt}</p>
              <p className="mt-5 text-[10px] uppercase tracking-[0.26em] text-white/55">{post.date}</p>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {activeMeta && activePost && (
            <motion.article
              layoutId={`card-${activePost.id}`}
              className="fixed inset-3 z-[60] flex flex-col rounded-[28px] border border-white/20 bg-[#0e0e0e]/95 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl md:inset-8 md:p-12"
            >
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.22em] text-white/80 transition hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>

              <p className="text-[11px] uppercase tracking-[0.28em] text-white/60">{activeMeta.tag}</p>
              <h3 className="mt-4 max-w-4xl text-4xl font-bold leading-tight tracking-[0.04em] md:text-6xl">{activeMeta.title}</h3>
              <p className="mt-4 text-xs uppercase tracking-[0.22em] text-white/55">{activeMeta.date}</p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.35 }}
                className="mt-8 max-w-3xl text-base leading-relaxed text-white/78 md:text-lg"
              >
                {activeMeta.content}
              </motion.p>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}
