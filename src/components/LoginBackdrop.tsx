import { GraduationCap, Lightbulb, Atom, Layers, Image as ImageIcon } from 'lucide-react';

export function LoginBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Soft pastel periwinkle / blue / lavender base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 12% 18%, rgba(102, 134, 255, 0.42) 0%, transparent 42%), radial-gradient(circle at 86% 24%, rgba(167, 139, 250, 0.34) 0%, transparent 44%), radial-gradient(circle at 18% 88%, rgba(96, 165, 250, 0.48) 0%, transparent 46%), linear-gradient(135deg, #c9d8ff 0%, #e4e8ff 46%, #d5d0ff 100%)',
        }}
      />

      {/* Organic curved wave blobs */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Top-left blue-violet swoosh */}
        <path
          d="M0 0 H310 C250 130, 120 190, 0 280 Z"
          fill="url(#leftWave)"
          opacity="0.55"
        />
        {/* Bottom-left soft blue wave */}
        <path
          d="M0 640 C160 660, 290 760, 420 900 H0 Z"
          fill="url(#bottomLeftWave)"
          opacity="0.6"
        />
        {/* Right-side concentric arcs */}
        <circle cx="1370" cy="860" r="300" fill="none" stroke="rgba(118, 155, 255, 0.45)" strokeWidth="62" />
        <circle cx="1370" cy="860" r="195" fill="rgba(191, 219, 254, 0.32)" />
        <circle cx="1450" cy="495" r="115" fill="rgba(139, 124, 246, 0.36)" />
        <defs>
          <linearGradient id="leftWave" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#93c5fd" />
          </linearGradient>
          <linearGradient id="bottomLeftWave" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
        </defs>
      </svg>

      {/* Top-right white dot grid */}
      <div className="hidden sm:grid grid-cols-5 gap-3 absolute top-14 right-12 opacity-65">
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-white/90" />
        ))}
      </div>

      {/* Left-side glowing open book + floating knowledge tiles */}
      <div className="hidden lg:block absolute left-[4%] xl:left-[7%] top-1/2 -translate-y-1/2 w-[340px] h-[440px]">
        {/* Soft upward glow beam */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-[88px] w-[240px] h-[220px] rounded-full blur-3xl opacity-80"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,255,255,0.95) 0%, rgba(147,197,253,0.55) 45%, transparent 75%)',
          }}
        />

        {/* Floating purple books tile */}
        <div className="absolute top-[118px] left-[2px] -rotate-12 w-14 h-14 rounded-2xl bg-white/85 backdrop-blur-md border border-white shadow-xl shadow-indigo-500/20 flex items-center justify-center">
          <Layers className="w-7 h-7 text-purple-600" />
        </div>

        {/* Floating graduation cap tile */}
        <div className="absolute top-[16px] left-[74px] -rotate-6 w-16 h-16 rounded-2xl bg-white/85 backdrop-blur-md border border-white shadow-xl shadow-blue-500/20 flex items-center justify-center">
          <GraduationCap className="w-8 h-8 text-blue-700" />
        </div>

        {/* Floating lightbulb tile */}
        <div className="absolute top-[22px] right-[26px] rotate-12 w-16 h-16 rounded-2xl bg-white/85 backdrop-blur-md border border-white shadow-xl shadow-amber-400/25 flex items-center justify-center">
          <Lightbulb className="w-8 h-8 text-amber-400 fill-amber-300/60" />
        </div>

        {/* Floating atom tile */}
        <div className="absolute top-[168px] right-[2px] rotate-6 w-14 h-14 rounded-2xl bg-white/85 backdrop-blur-md border border-white shadow-xl shadow-indigo-500/20 flex items-center justify-center">
          <Atom className="w-7 h-7 text-indigo-600" />
        </div>

        {/* Center floating image scanner frame */}
        <div className="absolute top-[116px] left-1/2 -translate-x-1/2 w-[144px] h-[126px] flex items-center justify-center">
          {/* Corner scan brackets */}
          <span className="absolute top-0 left-0 w-7 h-7 border-t-[4px] border-l-[4px] border-white/95 rounded-tl-xl" />
          <span className="absolute top-0 right-0 w-7 h-7 border-t-[4px] border-r-[4px] border-white/95 rounded-tr-xl" />
          <span className="absolute bottom-0 left-0 w-7 h-7 border-b-[4px] border-l-[4px] border-white/95 rounded-bl-xl" />
          <span className="absolute bottom-0 right-0 w-7 h-7 border-b-[4px] border-r-[4px] border-white/95 rounded-br-xl" />

          <div className="w-24 h-20 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-2xl shadow-blue-500/25 flex items-center justify-center">
            <ImageIcon className="w-12 h-12 text-blue-500" strokeWidth={1.8} />
          </div>
        </div>

        {/* Glowing open book */}
        <svg
          viewBox="0 0 320 140"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[310px] drop-shadow-[0_18px_28px_rgba(37,99,235,0.28)]"
        >
          {/* Outer blue cover */}
          <path
            d="M16 74 L160 128 L304 74 L160 40 Z"
            fill="url(#bookCover)"
          />
          {/* Left page */}
          <path
            d="M28 66 Q96 42 158 76 L158 112 Q96 82 28 74 Z"
            fill="url(#pageLeft)"
          />
          {/* Right page */}
          <path
            d="M292 66 Q224 42 162 76 L162 112 Q224 82 292 74 Z"
            fill="url(#pageRight)"
          />
          {/* Top fluttering bright pages */}
          <path
            d="M42 56 Q104 28 160 66 Q216 28 278 56 Q218 46 160 80 Q102 46 42 56 Z"
            fill="#ffffff"
            opacity="0.96"
          />
          <defs>
            <linearGradient id="bookCover" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e40af" />
              <stop offset="100%" stopColor="#3730a3" />
            </linearGradient>
            <linearGradient id="pageLeft" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#dbeafe" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
            <linearGradient id="pageRight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#dbeafe" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 4-point purple sparkles */}
      {[
        { cls: 'top-[22%] left-[2%] w-6 h-6 text-indigo-500/75' },
        { cls: 'top-[28%] left-[29%] w-4 h-4 text-purple-400/80' },
        { cls: 'bottom-[14%] left-[27%] w-6 h-6 text-indigo-500/70' },
        { cls: 'bottom-[24%] right-[16%] w-6 h-6 text-indigo-500/75' },
        { cls: 'top-[42%] right-[10%] w-4 h-4 text-purple-400/70' },
      ].map((s, i) => (
        <svg key={i} viewBox="0 0 24 24" className={`hidden md:block absolute ${s.cls}`} fill="currentColor">
          <path d="M12 1 L14.8 9.2 L23 12 L14.8 14.8 L12 23 L9.2 14.8 L1 12 L9.2 9.2 Z" />
        </svg>
      ))}
    </div>
  );
}
