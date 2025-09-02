import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import logoUrl from '../../img/Logo.svg';
import profileUrl from '../../img/profil.svg';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  return (
    <header className="w-full bg-[#E8652A] text-white">
      <div className="mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3 select-none">
            <img src={logoUrl} alt="HaulX" className="h-9 w-auto" />
          </Link>

          <nav className="hidden md:flex items-center gap-4 lg:gap-10 text-lg">
            <Link to="/" className="md:text-base lg:text-xl hover:opacity-90">Главная</Link>
            <Link to="/services" className="md:text-base lg:text-xl hover:opacity-90">Услуги</Link>
            <Link to="/tariffs" className="md:text-base lg:text-xl hover:opacity-90">Тарифы</Link>
            <Link to="/news" className="md:text-base lg:text-xl hover:opacity-90">Новости</Link>
            <Link to="/reviews" className="md:text-base lg:text-xl hover:opacity-90">Отзывы</Link>
            <Link to="/contacts" className="md:text-base lg:text-xl hover:opacity-90">Контакты</Link>
          </nav>

          <div className="flex items-center gap-4 md:gap-4 text-white">
            <a href="tel:+78005553535" className="hidden sm:block text-lg md:text-base lg:text-xl whitespace-nowrap text-white">+ 8 800 555 35 35</a>
            
            {isAuthenticated ? (
              // Пользователь авторизован
              <div className="flex items-center gap-3">
                <div className="hidden md:block text-right">
                  <div className="text-sm font-medium">{user?.firstName}</div>
                  <div className="text-xs opacity-80">{user?.company || 'Пользователь'}</div>
                </div>
                <Link to="/profile" aria-label="Профиль" className="hidden md:block p-2 hover:bg-white/10 rounded-lg transition-colors duration-200">
                  <img src={profileUrl} alt="Профиль" className="h-9 w-9" />
                </Link>
                <button 
                  onClick={handleLogout}
                  className="hidden md:block px-3 py-1 text-sm bg-white/20 hover:bg-white/30 rounded-lg transition-colors duration-200"
                >
                  Выйти
                </button>
              </div>
            ) : (
              // Пользователь не авторизован
              <div className="flex items-center gap-3">
                <Link to="/login" className="hidden md:block px-4 py-2 text-sm bg-white/20 hover:bg-white/30 rounded-lg transition-colors duration-200">
                  Войти
                </Link>
                <Link to="/register" className="hidden md:block px-4 py-2 text-sm bg-white hover:text-[#E8652A] rounded-lg transition-colors duration-200">
                  Регистрация
                </Link>
              </div>
            )}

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
                <Link to="/" className="flex items-center gap-3 select-none" onClick={() => setIsMenuOpen(false)}>
                  <img src={logoUrl} alt="HaulX" className="h-9 w-auto" />
                </Link>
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
                  <Link to="/" className="block text-3xl font-bold hover:opacity-90" onClick={() => setIsMenuOpen(false)}>Главная</Link>
                  <Link to="/services" className="block text-3xl font-bold hover:opacity-90" onClick={() => setIsMenuOpen(false)}>Услуги</Link>
                  <Link to="/calculator" className="block text-3xl font-bold hover:opacity-90" onClick={() => setIsMenuOpen(false)}>Калькулятор</Link>
                  <Link to="/tariffs" className="block text-3xl font-bold hover:opacity-90" onClick={() => setIsMenuOpen(false)}>Тарифы</Link>
                  <Link to="/news" className="block text-3xl font-bold hover:opacity-90" onClick={() => setIsMenuOpen(false)}>Новости</Link>
                  <Link to="/reviews" className="block text-3xl font-bold hover:opacity-90" onClick={() => setIsMenuOpen(false)}>Отзывы</Link>
                  <Link to="/contacts" className="block text-3xl font-bold hover:opacity-90" onClick={() => setIsMenuOpen(false)}>Контакты</Link>
                </div>
              </nav>

              {/* Auth section in mobile menu */}
              <div className="p-4 border-t border-white/20">
                {isAuthenticated ? (
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-lg font-bold">{user?.firstName} {user?.lastName}</div>
                      <div className="text-sm opacity-80">{user?.company || 'Пользователь'}</div>
                    </div>
                    <div className="flex gap-3">
                      <Link to="/profile" className="flex-1 p-3 bg-white/20 hover:bg-white/30 rounded-lg text-center transition-colors duration-200" onClick={() => setIsMenuOpen(false)}>
                        Профиль
                      </Link>
                      <button 
                        onClick={handleLogout}
                        className="flex-1 p-3 bg-red-500 hover:bg-red-600 rounded-lg text-center transition-colors duration-200"
                      >
                        Выйти
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Link to="/login" className="block w-full p-3 bg-white/20 hover:bg-white/30 rounded-lg text-center transition-colors duration-200" onClick={() => setIsMenuOpen(false)}>
                      Войти
                    </Link>
                    <Link to="/register" className="block w-full p-3 bg-white text-[#E8652A] rounded-lg text-center transition-colors duration-200" onClick={() => setIsMenuOpen(false)}>
                      Регистрация
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

