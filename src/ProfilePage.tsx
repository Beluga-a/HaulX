import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import footerLogoUrl from '../img/footerLogo.svg'

function FooterCTA() {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className={`w-full bg-[#1573AE] text-white pt-10 md:pt-16 transition-all duration-700 ${
      visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
    }`}>
      <div className="px-6">
        <div className="marquee">
          <div className="marquee__inner">
            <h2 className="text-[10vw] sm:text-[8vw] md:text-[6vw] font-semibold tracking-wide">
              Остались вопросы? Оставьте заявку!
            </h2>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 py-10 md:py-14">
        <form className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          <div className="relative">
            <input className="w-full bg-transparent border-b-2 border-white/80 focus:border-white outline-none py-2 text-white placeholder-white/80" placeholder="Имя"/>
          </div>
          <div className="relative">
            <input className="w-full bg-transparent border-b-2 border-white/80 focus:border-white outline-none py-2 text-white placeholder-white/80" placeholder="+7"/>
          </div>
          <div className="relative">
            <input type="email" className="w-full bg-transparent border-b-2 border-white/80 focus:border-white outline-none py-2 text-white placeholder-white/80" placeholder="Email"/>
          </div>

          <div className="md:col-span-2">
            <input className="w-full bg-transparent border-b-2 border-white/80 focus:border-white outline-none py-2 text-white placeholder-white/80" placeholder="Сообщение"/>
          </div>
          <div className="flex md:justify-end">
            <button type="button" className="inline-flex items-center gap-3 bg-[#E8652A] text-white px-6 py-3 text-lg font-medium hover:opacity-90 rounded-md">
              <span className="text-2xl leading-none">+</span>
              Отправить
            </button>
          </div>
        </form>
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 pb-10">
        <div className="border-t border-white/40"></div>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 py-6">
          <Link to="/" className="flex items-center gap-3 select-none">
            <img src={footerLogoUrl} alt="HaulX" className="h-12 w-auto" />
          </Link>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-white/90">
            <Link to="/" className="hover:opacity-80">Главная</Link>
            <Link to="/services" className="hover:opacity-80">Услуги</Link>
            <Link to="/tariffs" className="hover:opacity-80">Тарифы</Link>
            <Link to="/news" className="hover:opacity-80">Новости</Link>
            <Link to="/reviews" className="hover:opacity-80">Отзывы</Link>
            <Link to="/contacts" className="hover:opacity-80">Контакты</Link>
            <Link to="/calculator" className="hover:opacity-80">Калькулятор</Link>
          </div>
          <div className="text-white/90 whitespace-nowrap">+ 8 800 555 35 35</div>
        </div>
      </div>
    </section>
  )
}

function ProfilePage() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview')
  const [editMode, setEditMode] = useState(false)

  // Проверяем аутентификацию
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isLoading, isAuthenticated, navigate]);

  // Показываем загрузку пока проверяем аутентификацию
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#E8652A] mx-auto"></div>
          <p className="mt-4 text-gray-600">Загрузка...</p>
        </div>
      </div>
    );
  }

  // Если не аутентифицирован, не показываем ничего (будет редирект)
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#137ABA] to-[#1573AE] text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-8">
            <ol className="flex items-center space-x-2 text-sm">
              <li>
                <Link to="/" className="text-white/80 hover:text-white transition-colors duration-200">
                  Главная
                </Link>
              </li>
              <li className="text-white/60">/</li>
              <li className="text-white font-medium">Профиль</li>
            </ol>
          </nav>
          
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Личный кабинет
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              Управляйте своими заказами, документами и настройками в одном месте
            </p>
          </div>
        </div>
      </section>

      {/* Profile Content */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Left Sidebar */}
            <div className="lg:col-span-1">
              {/* Profile Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <div className="text-center">
                  <div className="relative inline-block mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" 
                      alt="Avatar" 
                      className="w-24 h-24 rounded-full object-cover border-4 border-[#E8652A]"
                    />
                    <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#E8652A] rounded-full flex items-center justify-center text-white hover:bg-[#d55a24] transition-colors duration-200">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {user?.firstName} {user?.lastName}
                  </h3>
                  <p className="text-gray-600 mb-2">{user?.position || 'Пользователь'}</p>
                  <p className="text-sm text-gray-500">{user?.company || 'Компания не указана'}</p>
                  
                  <div className="mt-4 p-3 bg-[#E8652A] rounded-lg text-white">
                    <div className="text-sm">Бонусные баллы</div>
                    <div className="text-2xl font-bold">{user?.loyaltyPoints || 0}</div>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
                <nav className="space-y-2">
                  {[
                    { id: 'overview', label: 'Обзор', icon: '📊' },
                    { id: 'orders', label: 'Заказы', icon: '📦' },
                    { id: 'documents', label: 'Документы', icon: '📋' },
                    { id: 'notifications', label: 'Уведомления', icon: '🔔' },
                    { id: 'settings', label: 'Настройки', icon: '⚙️' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'bg-[#E8652A] text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span className="text-lg">{tab.icon}</span>
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </div>

              {/* Logout Button */}
              <div className="bg-white rounded-2xl shadow-lg p-4">
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-red-600 hover:bg-red-50 transition-all duration-200"
                >
                  <span className="text-lg">🚪</span>
                  <span className="font-medium">Выйти</span>
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Всего заказов</p>
                          <p className="text-2xl font-bold text-gray-900">47</p>
                        </div>
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <span className="text-2xl">📦</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Завершено</p>
                          <p className="text-2xl font-bold text-gray-900">42</p>
                        </div>
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                          <span className="text-2xl">✅</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Потрачено</p>
                          <p className="text-2xl font-bold text-gray-900">1,250,000 ₽</p>
                        </div>
                        <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                          <span className="text-2xl">💰</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Рейтинг</p>
                          <p className="text-2xl font-bold text-gray-900">4.9</p>
                        </div>
                        <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                          <span className="text-2xl">⭐</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Быстрые действия</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Link
                        to="/calculator"
                        className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors duration-200"
                      >
                        <span className="text-2xl">🧮</span>
                        <div>
                          <p className="font-semibold text-gray-900">Рассчитать стоимость</p>
                          <p className="text-sm text-gray-600">Новый заказ</p>
                        </div>
                      </Link>
                      
                      <Link
                        to="/contacts"
                        className="flex items-center gap-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors duration-200"
                      >
                        <span className="text-2xl">📞</span>
                        <div>
                          <p className="font-semibold text-gray-900">Связаться с нами</p>
                          <p className="text-sm text-gray-600">Поддержка</p>
                        </div>
                      </Link>
                      
                      <Link
                        to="/tariffs"
                        className="flex items-center gap-3 p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors duration-200"
                      >
                        <span className="text-2xl">💰</span>
                        <div>
                          <p className="font-semibold text-gray-900">Посмотреть тарифы</p>
                          <p className="text-sm text-gray-600">Актуальные цены</p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Orders Tab */}
              {activeTab === 'orders' && (
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Мои заказы</h3>
                    <Link
                      to="/calculator"
                      className="bg-[#E8652A] text-white px-4 py-2 rounded-lg hover:bg-[#d55a24] transition-colors duration-200"
                    >
                      Новый заказ
                    </Link>
                  </div>
                  
                  <div className="text-center py-12 text-gray-500">
                    <span className="text-6xl mb-4 block">📦</span>
                    <h3 className="text-xl font-semibold mb-2">Заказы появятся здесь</h3>
                    <p>После создания первого заказа вы сможете отслеживать его статус</p>
                  </div>
                </div>
              )}

              {/* Documents Tab */}
              {activeTab === 'documents' && (
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Документы</h3>
                    <button className="text-[#E8652A] hover:underline">
                      Архив документов →
                    </button>
                  </div>
                  
                  <div className="text-center py-12 text-gray-500">
                    <span className="text-6xl mb-4 block">📋</span>
                    <h3 className="text-xl font-semibold mb-2">Документы появятся здесь</h3>
                    <p>После оформления заказов здесь будут доступны все документы</p>
                  </div>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Уведомления</h3>
                    <button className="text-[#E8652A] hover:underline">
                      Настройки уведомлений
                    </button>
                  </div>
                  
                  <div className="text-center py-12 text-gray-500">
                    <span className="text-6xl mb-4 block">🔔</span>
                    <h3 className="text-xl font-semibold mb-2">Уведомления появятся здесь</h3>
                    <p>Здесь будут отображаться важные уведомления о ваших заказах</p>
                  </div>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="space-y-6">
                  {/* Personal Information */}
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-gray-900">Личная информация</h3>
                      {!editMode ? (
                        <button
                          onClick={() => setEditMode(true)}
                          className="bg-[#E8652A] text-white px-4 py-2 rounded-lg hover:bg-[#d55a24] transition-colors duration-200"
                        >
                          Редактировать
                        </button>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditMode(false)}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200"
                          >
                            Сохранить
                          </button>
                          <button
                            onClick={() => setEditMode(false)}
                            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors duration-200"
                          >
                            Отмена
                          </button>
                        </div>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Имя</label>
                        <input
                          type="text"
                          defaultValue="Александр"
                          disabled={!editMode}
                          className={`w-full px-4 py-3 border rounded-lg ${
                            editMode 
                              ? 'border-gray-300 focus:ring-2 focus:ring-[#E8652A] focus:border-transparent' 
                              : 'border-gray-200 bg-gray-50'
                          }`}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Фамилия</label>
                        <input
                          type="text"
                          defaultValue="Петров"
                          disabled={!editMode}
                          className={`w-full px-4 py-3 border rounded-lg ${
                            editMode 
                              ? 'border-gray-300 focus:ring-2 focus:ring-[#E8652A] focus:border-transparent' 
                              : 'border-gray-200 bg-gray-50'
                          }`}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                          type="email"
                          defaultValue="alex.petrov@email.com"
                          disabled={!editMode}
                          className={`w-full px-4 py-3 border rounded-lg ${
                            editMode 
                              ? 'border-gray-300 focus:ring-2 focus:ring-[#E8652A] focus:border-transparent' 
                              : 'border-gray-200 bg-gray-50'
                          }`}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Телефон</label>
                        <input
                          type="tel"
                          defaultValue="+7 (999) 123-45-67"
                          disabled={!editMode}
                          className={`w-full px-4 py-3 border rounded-lg ${
                            editMode 
                              ? 'border-gray-300 focus:ring-2 focus:ring-[#E8652A] focus:border-transparent' 
                              : 'border-gray-200 bg-gray-50'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Security Settings */}
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Безопасность</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-semibold text-gray-900">Изменить пароль</h4>
                          <p className="text-sm text-gray-600">Обновите пароль для безопасности аккаунта</p>
                        </div>
                        <button className="bg-[#E8652A] text-white px-4 py-2 rounded-lg hover:bg-[#d55a24] transition-colors duration-200">
                          Изменить
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-semibold text-gray-900">Двухфакторная аутентификация</h4>
                          <p className="text-sm text-gray-600">Дополнительная защита вашего аккаунта</p>
                        </div>
                        <button className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors duration-200">
                          Включить
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <FooterCTA />
    </div>
  )
}

export default ProfilePage
