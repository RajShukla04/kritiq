"use client";

import { useRef, useState } from "react";
import {
  AlignLeft,
  Code2,
  Star,
  History,
  Database,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: AlignLeft,
    iconColor: "#a89cf8",
    bgColor: "rgba(123,110,246,0.12)",
    glow: "123,110,246",
    title: "Real-time streaming",
    description:
      "Feedback arrives word by word via Socket.io — no waiting for the full response to load.",
  },
  {
    icon: Code2,
    iconColor: "#4caf82",
    bgColor: "rgba(76,175,130,0.12)",
    glow: "76,175,130",
    title: "10+ languages",
    description:
      "JavaScript, TypeScript, Python, Go, Rust, Java, C++, PHP and more supported.",
  },
  {
    icon: Star,
    iconColor: "#e8a838",
    bgColor: "rgba(232,168,56,0.12)",
    glow: "232,168,56",
    title: "Quality scores",
    description:
      "Every review includes scores for quality, security and code style out of 10.",
  },
  {
    icon: History,
    iconColor: "#5b9cf6",
    bgColor: "rgba(91,156,246,0.12)",
    glow: "91,156,246",
    title: "Review history",
    description:
      "Every review saved to PostgreSQL. Revisit, filter and track your progress over time.",
  },
  {
    icon: Database,
    iconColor: "#e05c5c",
    bgColor: "rgba(224,92,92,0.12)",
    glow: "224,92,92",
    title: "Redis caching",
    description:
      "Repeated code snippets hit cache first — fast responses and no wasted API calls.",
  },
  {
    icon: Sparkles,
    iconColor: "#a89cf8",
    bgColor: "rgba(123,110,246,0.12)",
    glow: "123,110,246",
    title: "Built to learn",
    description:
      "Open architecture with Next.js, Express, Prisma, Zustand and Socket.io.",
  },
];

function TiltCard({
  icon: Icon,
  iconColor,
  bgColor,
  glow,
  title,
  description,
}: {
  icon: React.ElementType;
  iconColor: string;
  bgColor: string;
  glow: string;
  title: string;
  description: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // tilt amount (max ~10deg)
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    setStyle({
      transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`,
      transition: "transform 0.1s ease-out",
    });

    setSpotlight({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform:
        "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)",
      transition: "transform 0.4s ease-out",
    });
    setSpotlight((s) => ({ ...s, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className="relative rounded-xl border border-white/10 bg-white/[0.02] p-5 flex flex-col gap-3 overflow-hidden will-change-transform"
    >
      {/* cursor-following gradient spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(circle 180px at ${spotlight.x}% ${spotlight.y}%, rgba(${glow},0.18), transparent 70%)`,
        }}
      />
      {/* subtle border glow on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-xl border transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          borderColor: `rgba(${glow},0.35)`,
        }}
      />

      <div
        className="relative z-10 w-9 h-9 rounded-lg flex items-center justify-center transition-transform duration-300"
        style={{ backgroundColor: bgColor }}
      >
        <Icon size={18} color={iconColor} strokeWidth={1.5} />
      </div>

      <h3 className="relative z-10 text-sm font-semibold text-white">
        {title}
      </h3>
      <p className="relative z-10 text-sm text-white/60 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export default function Features() {
  return (
    <div className="w-full max-w-[860px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {features.map((f) => (
        <TiltCard key={f.title} {...f} />
      ))}
    </div>
  );
}
