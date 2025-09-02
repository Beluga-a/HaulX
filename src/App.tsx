import { useState } from 'react'
import logoUrl from '../img/Logo.svg'
import profileUrl from '../img/profil.svg'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="w-full bg-[#E8652A] text-white">
      <div className="mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between gap-6">
          <a href="#" className="flex items-center gap-3 select-none">
            <img src={logoUrl} alt="HaulX" className="h-9 w-auto" />
          </a>

          <nav className="hidden md:flex items-center gap-4 lg:gap-10 text-lg">
            <a href="#" className="md:text-base lg:text-xl hover:opacity-90">Главная</a>
            <a href="#" className="md:text-base lg:text-xl hover:opacity-90">Услуги</a>
            <a href="#" className="md:text-base lg:text-xl hover:opacity-90">Тарифы</a>
            <a href="#" className="md:text-base lg:text-xl hover:opacity-90">Отзывы</a>
            <a href="#" className="md:text-base lg:text-xl hover:opacity-90">Контакты</a>
          </nav>

          <div className="flex items-center gap-4 md:gap-4 text-white">
            <a href="tel:+78005553535" className="hidden sm:block text-lg md:text-base lg:text-xl whitespace-nowrap text-white">+ 8 800 555 35 35</a>
            
            <button aria-label="Профиль" className="hidden md:block p-2">
              <img src={profileUrl} alt="Профиль" className="h-9 w-9" />
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/10"
              aria-label="Меню"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden fixed inset-0 bg-[#E8652A] z-50">
            <div className="flex flex-col h-full">
              {/* Header in mobile menu */}
              <div className="flex items-center justify-between p-4 border-b border-white/20">
                <a href="#" className="flex items-center gap-3 select-none">
                  <img src={logoUrl} alt="HaulX" className="h-9 w-auto" />
                </a>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/10"
                  aria-label="Закрыть меню"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <nav className="flex-1 px-4 py-10">
                <div className="space-y-6">
                  <a href="#" className="block text-3xl font-bold hover:opacity-90">Главная</a>
                  <a href="#" className="block text-3xl font-bold hover:opacity-90">Услуги</a>
                  <a href="#" className="block text-3xl font-bold hover:opacity-90">Калькулятор</a>
                  <a href="#" className="block text-3xl font-bold hover:opacity-90">Тарифы</a>
                  <a href="#" className="block text-3xl font-bold hover:opacity-90">Отзывы</a>
                  <a href="#" className="block text-3xl font-bold hover:opacity-90">Контакты</a>
                </div>
              </nav>
              <div className="p-4">
                <button aria-label="Профиль" className="p-2">
                  <img src={profileUrl} alt="Профиль" className="h-9 w-9" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
    </>
  )
}

export default App
