'use client'
import { useEffect, useState } from 'react'

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-600/30 via-red-600/20 to-yellow-500/20 animate-pulse" />

      {/* Colorful blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl animate-bounce" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-500/20 rounded-full blur-3xl animate-bounce" style={{ animationDuration: '8s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-400/5 rounded-full blur-3xl" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(255,200,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,200,0,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-sm font-semibold px-4 py-2 rounded-full mb-8 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
          創業30年の老舗バーガーショップ
        </div>

        {/* Main heading */}
        <h1
          className={`text-6xl md:text-8xl lg:text-9xl font-black text-white leading-none mb-6 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          食べたら、
          <br />
          <span className="bg-gradient-to-r from-orange-400 via-yellow-400 to-red-400 bg-clip-text text-transparent">
            忘れられない。
          </span>
        </h1>

        {/* Subheading */}
        <p
          className={`text-white/60 text-xl md:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          チーチーバーガーは、一口ごとに笑顔をお届けする
          <br className="hidden md:block" />
          こだわりのハンバーガーブランドです。
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-700 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="#menu"
            className="group flex items-center gap-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white font-black text-lg px-10 py-4 rounded-full shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/60 hover:scale-105 transition-all duration-200"
          >
            メニューを見る
            <span className="group-hover:rotate-12 transition-transform duration-300 text-xl">🍔</span>
          </a>
          <a
            href="#about"
            className="flex items-center gap-2 border-2 border-white/20 hover:border-yellow-400 text-white hover:text-yellow-400 font-bold text-lg px-10 py-4 rounded-full transition-all duration-200 hover:scale-105"
          >
            私たちについて
          </a>
        </div>

        {/* Stats */}
        <div
          className={`flex flex-wrap justify-center gap-12 transition-all duration-700 delay-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            { number: '30+', label: '年の歴史', emoji: '📅' },
            { number: '50+', label: '店舗展開', emoji: '🏪' },
            { number: '1M+', label: '笑顔のお客様', emoji: '😊' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-black text-white mb-1">{stat.number}</div>
              <div className="text-white/50 text-sm font-medium">
                {stat.emoji} {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-0.5 h-12 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </div>

      {/* Giant burger emoji - decorative */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[20rem] opacity-5 select-none pointer-events-none hidden lg:block">
        🍔
      </div>
    </section>
  )
}
