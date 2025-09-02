import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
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

function ContactsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Breadcrumbs and Title */}
      <section className="bg-[#137ABA] text-white h-16 flex items-center">
        <div className="max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="mb-1">
            <ol className="flex items-center space-x-2 text-xs md:text-sm">
              <li>
                <Link to="/" className="text-white/80 hover:text-white transition-colors duration-200">
                  Главная
                </Link>
              </li>
              <li className="text-white/60">/</li>
              <li className="text-white font-medium">Контакты</li>
            </ol>
          </nav>
          
          {/* Main Title */}
          <div>
            <h1 className="text-lg md:text-xl font-bold leading-tight">
              Контакты компании – «HaulX»
            </h1>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Свяжитесь с нами</h2>
                <p className="text-lg text-gray-600 mb-8">
                  Мы всегда готовы ответить на ваши вопросы и помочь с выбором услуг
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#E8652A] rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Телефон</h3>
                    <p className="text-gray-600">+ 8 800 555 35 35</p>
                    <p className="text-sm text-gray-500">Бесплатно по России</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#E8652A] rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                    <p className="text-gray-600">HaulX@milk.com</p>
                    <p className="text-sm text-gray-500">Ответим в течение 24 часов</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#E8652A] rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Адрес офиса</h3>
                    <p className="text-gray-600">Улица Бабушкина, 66</p>
                    <p className="text-sm text-gray-500">Чита, Россия</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#E8652A] rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Время работы</h3>
                    <p className="text-gray-600">Пн-Пт: 9:00 - 18:00</p>
                    <p className="text-sm text-gray-500">Сб-Вс: 10:00 - 16:00</p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Мы в социальных сетях</h3>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-[#E8652A] rounded-lg flex items-center justify-center hover:bg-[#d55a24] transition-colors duration-200">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 5.02 3.66 9.19 8.44 9.93v-7.03H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34V22c4.78-.74 8.44-4.91 8.44-9.93z"/>
                    </svg>
                  </a>
                  <a href="#" className="w-10 h-10 bg-[#E8652A] rounded-lg flex items-center justify-center hover:bg-[#d55a24] transition-colors duration-200">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21.35 11.1h-9.18v2.98h5.27c-.23 1.28-1.56 3.76-5.27 3.76-3.17 0-5.75-2.62-5.75-5.85s2.58-5.85 5.75-5.85c1.8 0 3 .76 3.69 1.41l2.52-2.43C16.97 3.58 15.01 2.8 12.17 2.8 6.96 2.8 2.8 7 2.8 12.2c0 5.2 4.16 9.4 9.37 9.4 5.41 0 8.98-3.8 8.98-9.15 0-.62-.07-1.03-.2-1.35z"/>
                    </svg>
                  </a>
                  <a href="#" className="w-10 h-10 bg-[#E8652A] rounded-lg flex items-center justify-center hover:bg-[#d55a24] transition-colors duration-200">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.23 4.23 0 0 0 1.85-2.33 8.49 8.49 0 0 1-2.69 1.03 4.22 4.22 0 0 0-7.19 3.85A11.95 11.95 0 0 1 3.15 4.9a4.22 4.22 0 0 0 1.31 5.63 4.2 4.2 0 0 1-1.91-.53v.05c0 2.05 1.46 3.76 3.4 4.15-.36.1-.74.15-1.13.15-.28 0-.55-.03-.81-.08.55 1.74 2.16 3.01 4.07 3.05A8.47 8.47 0 0 1 2 19.54a11.94 11.94 0 0 0 6.46 1.9c7.75 0 12-6.42 12-11.98 0-.18 0-.36-.01-.54A8.4 8.4 0 0 0 22.46 6z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Отправить сообщение</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Имя *</label>
                    <input 
                      type="text" 
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none transition-colors duration-200"
                      placeholder="Ваше имя"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Телефон *</label>
                    <input 
                      type="tel" 
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none transition-colors duration-200"
                      placeholder="+7 (___) ___-__-__"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none transition-colors duration-200"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Тема</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none transition-colors duration-200">
                    <option value="">Выберите тему</option>
                    <option value="general">Общий вопрос</option>
                    <option value="service">Вопрос по услугам</option>
                    <option value="pricing">Вопрос по тарифам</option>
                    <option value="support">Техническая поддержка</option>
                    <option value="other">Другое</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Сообщение *</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none transition-colors duration-200 resize-none"
                    placeholder="Опишите ваш вопрос или предложение..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#E8652A] text-white font-semibold py-3 px-6 rounded-lg hover:bg-[#d55a24] transition-colors duration-200"
                >
                  Отправить сообщение
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Как нас найти</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Наш офис находится в центре Читы. Приезжайте к нам или свяжитесь с нами любым удобным способом
            </p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="h-96 md:h-[500px] w-full">
              <iframe
                src="https://yandex.ru/map-widget/v1/?um=constructor%3A123456789&amp;source=constructor&amp;ll=113.5014%2C52.0515&amp;z=16&amp;l=map&amp;pt=113.5014%2C52.0515%2Cpm2rdm1%2CHaulX%20Office%2C%20Чита%2C%20ул.%20Бабушкина%2C%2066"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="HaulX Office Location - Чита"
                className="w-full h-full"
              ></iframe>
            </div>
            
            <div className="p-6 md:p-8 bg-gray-50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Адрес</h3>
                  <p className="text-gray-600">Улица Бабушкина, 66<br />Чита, Россия</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Как добраться</h3>
                  <p className="text-gray-600">Автобус: 1, 2, 3<br />Маршрутка: 7, 47 , 77, 21, 2</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Парковка</h3>
                  <p className="text-gray-600">Бесплатная парковка<br />для клиентов</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <FooterCTA />
    </div>
  )
}

export default ContactsPage
