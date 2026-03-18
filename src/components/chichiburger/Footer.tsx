export default function Footer() {
  return (
    <footer id="contact" className="bg-black border-t border-white/10">
      {/* Contact CTA section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            フランチャイズ・お問い合わせ
          </h2>
          <p className="text-white/80 text-lg mb-8">
            チーチーバーガーのフランチャイズ展開やパートナーシップについてはお気軽にどうぞ
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:info@chichiburger.jp"
              className="flex items-center gap-2 bg-white text-orange-600 font-black px-8 py-3.5 rounded-full hover:scale-105 transition-transform duration-200 shadow-xl"
            >
              📧 メールで問い合わせる
            </a>
            <a
              href="tel:0120-CHICHI"
              className="flex items-center gap-2 border-2 border-white text-white font-bold px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors duration-200"
            >
              📞 0120-CHICHI
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-4xl">🍔</span>
              <span className="text-white font-black text-2xl">
                チーチー<span className="text-yellow-400">バーガー</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              創業30年、一口ごとに笑顔をお届けするハンバーガーブランド。
              厳選食材と秘伝のレシピで、あなたの日常に特別な一瞬を。
            </p>
            {/* Social links */}
            <div className="flex gap-3 mt-6">
              {['X', 'IG', 'TT', 'FB'].map((social) => (
                <button
                  key={social}
                  className="w-10 h-10 bg-white/10 hover:bg-orange-500 text-white text-xs font-bold rounded-full transition-colors duration-200"
                >
                  {social}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm tracking-wider uppercase">メニュー</h4>
            <ul className="space-y-2">
              {['バーガー', 'サイドメニュー', 'ドリンク', 'デザート', 'セット'].map((item) => (
                <li key={item}>
                  <a href="#menu" className="text-white/50 hover:text-orange-400 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm tracking-wider uppercase">会社情報</h4>
            <ul className="space-y-2">
              {['会社概要', '代表メッセージ', 'ニュース', 'フランチャイズ', '採用情報'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/50 hover:text-orange-400 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © 2024 チーチーバーガー株式会社. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['プライバシーポリシー', '利用規約', 'Cookie設定'].map((item) => (
              <a key={item} href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
