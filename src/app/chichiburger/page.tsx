import Navbar from '@/components/chichiburger/Navbar'
import Hero from '@/components/chichiburger/Hero'
import Menu from '@/components/chichiburger/Menu'
import Footer from '@/components/chichiburger/Footer'

export const metadata = {
  title: 'チーチーバーガー | 食べたら、忘れられない。',
  description: '創業30年の老舗ハンバーガーブランド。厳選食材と秘伝レシピで作る、こだわりのバーガーをどうぞ。',
}

export default function ChiChiBurgerPage() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <Menu />
      <Footer />
    </main>
  )
}
