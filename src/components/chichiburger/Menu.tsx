'use client'
import { useEffect, useRef, useState } from 'react'

const menuItems = [
  {
    emoji: '🍔',
    name: 'チーチークラシック',
    description: 'ジューシーなビーフパティにとろけるチーズ、秘伝のソースをたっぷりと',
    price: '¥890',
    tag: '人気No.1',
    tagColor: 'bg-red-500',
    cardGradient: 'from-red-900/40 to-orange-900/40',
    borderColor: 'border-red-500/30 hover:border-red-400/60',
  },
  {
    emoji: '🌶️',
    name: 'スパイシーファイヤー',
    description: '激辛チリソースと炙りジャラペーニョで、口の中に火花が散る一品',
    price: '¥980',
    tag: '激辛',
    tagColor: 'bg-orange-500',
    cardGradient: 'from-orange-900/40 to-red-900/40',
    borderColor: 'border-orange-500/30 hover:border-orange-400/60',
  },
  {
    emoji: '🥑',
    name: 'アボカドグリーン',
    description: 'たっぷりアボカドと新鮮野菜で、ヘルシーながら満足感抜群',
    price: '¥1,050',
    tag: 'ヘルシー',
    tagColor: 'bg-green-600',
    cardGradient: 'from-green-900/40 to-emerald-900/40',
    borderColor: 'border-green-500/30 hover:border-green-400/60',
  },
  {
    emoji: '🍗',
    name: 'クリスピーチキン',
    description: '外はサクサク、中はジューシーな唐揚げ風チキンバーガー',
    price: '¥850',
    tag: '新登場',
    tagColor: 'bg-yellow-500',
    cardGradient: 'from-yellow-900/40 to-amber-900/40',
    borderColor: 'border-yellow-500/30 hover:border-yellow-400/60',
  },
  {
    emoji: '🧀',
    name: 'トリプルチーズ',
    description: '3種のチーズを贅沢に重ねた、チーズ愛好家のための究極バーガー',
    price: '¥1,200',
    tag: 'プレミアム',
    tagColor: 'bg-purple-600',
    cardGradient: 'from-purple-900/40 to-indigo-900/40',
    borderColor: 'border-purple-500/30 hover:border-purple-400/60',
  },
  {
    emoji: '🌱',
    name: 'ヴィーガンバーガー',
    description: '100%植物由来の食材のみ使用。地球にも体にも優しい選択を',
    price: '¥950',
    tag: 'ヴィーガン',
    tagColor: 'bg-teal-600',
    cardGradient: 'from-teal-900/40 to-cyan-900/40',
    borderColor: 'border-teal-500/30 hover:border-teal-400/60',
  },
]

function MenuCard({ item, index }: { item: typeof menuItems[0]; index: number }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 100)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [index])

  return (
    <div
      ref={ref}
      className={`group relative bg-gradient-to-br ${item.cardGradient} border ${item.borderColor} rounded-2xl p-6 cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      {/* Tag */}
      <span className={`absolute top-4 right-4 ${item.tagColor} text-white text-xs font-bold px-2.5 py-1 rounded-full`}>
        {item.tag}
      </span>

      {/* Emoji */}
      <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-6">
        {item.emoji}
      </div>

      {/* Name */}
      <h3 className="text-white font-black text-xl mb-2">{item.name}</h3>

      {/* Description */}
      <p className="text-white/60 text-sm leading-relaxed mb-4">{item.description}</p>

      {/* Price */}
      <div className="flex items-center justify-between">
        <span className="text-yellow-400 font-black text-2xl">{item.price}</span>
        <button className="bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors duration-200">
          注文する
        </button>
      </div>
    </div>
  )
}

export default function Menu() {
  const [titleVisible, setTitleVisible] = useState(false)
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTitleVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (titleRef.current) observer.observe(titleRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="menu" className="py-24 bg-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block text-orange-400 text-sm font-bold tracking-widest uppercase mb-4 bg-orange-400/10 px-4 py-1.5 rounded-full">
            Our Menu
          </span>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
            こだわりの
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              メニュー
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            厳選された食材と秘伝のレシピで作る、
            チーチーバーガーだけの味をご堪能ください
          </p>
        </div>

        {/* Menu grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {menuItems.map((item, index) => (
            <MenuCard key={item.name} item={item} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-300 hover:to-orange-300 text-black font-black text-lg px-12 py-4 rounded-full shadow-2xl shadow-orange-500/30 hover:shadow-orange-400/50 hover:scale-105 transition-all duration-200"
          >
            全メニューを見る
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
