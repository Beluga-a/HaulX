import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import footerLogoUrl from '../img/footerLogo.svg'
import awningTruckIcon from '../img/Awning truck.svg'
import trawlIcon from '../img/Trawl.svg'
import refrigeratorTruckIcon from '../img/Refrigerator truck.svg'
import containerShipIcon from '../img/Container ship.svg'
import semiTruckIcon from '../img/Semi Truck Side View.svg'
import boxIcon from '../img/Box.svg'
import personIcon from '../img/Person.svg'
import compassIcon from '../img/Compass.svg'
import transportIcon from '../img/Transportation.svg'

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

function ServicesPage() {
  const [activeService, setActiveService] = useState('transport')
  const [hoveredService, setHoveredService] = useState<string | null>(null)
  const [showServiceDetails, setShowServiceDetails] = useState<string | null>(null)

  const services = {
    transport: {
      title: 'Грузоперевозки',
      icon: transportIcon,
      description: 'Полный спектр транспортных услуг по России и СНГ',
      features: [
        'Междугородние перевозки',
        'Международные перевозки',
        'Сборные грузы',
        'Генеральные грузы',
        'Опасные грузы',
        'Крупногабаритные грузы'
      ],
      advantages: [
        'Собственный автопарк 50+ единиц',
        'GPS-мониторинг 24/7',
        'Страхование грузов',
        'Работаем 24/7'
      ],
      image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&h=500&fit=crop'
    },
    warehouse: {
      title: 'Складирование',
      icon: boxIcon,
      description: 'Современные складские комплексы с полным спектром услуг',
      features: [
        'Хранение товаров',
        'Погрузочно-разгрузочные работы',
        'Упаковка и маркировка',
        'Инвентаризация',
        'Кросс-докинг',
        'Фулфилмент'
      ],
      advantages: [
        'Складские площади 10,000+ м²',
        'Климат-контроль',
        'Система безопасности',
        'Онлайн-отчетность'
      ],
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=500&fit=crop'
    },
    logistics: {
      title: 'Логистические решения',
      icon: compassIcon,
      description: 'Комплексная логистика под ключ для вашего бизнеса',
      features: [
        'Планирование маршрутов',
        'Оптимизация поставок',
        'Управление запасами',
        'Аутсорсинг логистики',
        'Аналитика и отчеты',
        'Консалтинг'
      ],
      advantages: [
        'Специалисты с опытом 10+ лет',
        'Современные IT-решения',
        'Индивидуальный подход',
        'Экономия до 30%'
      ],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=500&fit=crop'
    },
    express: {
      title: 'Экспресс-доставка',
      icon: semiTruckIcon,
      description: 'Быстрая доставка срочных грузов в любую точку',
      features: [
        'Доставка за 24 часа',
        'Курьерская служба',
        'Документооборот',
        'Мелкие посылки',
        'Температурные грузы',
        'Ночная доставка'
      ],
      advantages: [
        'Гарантия сроков',
        'Приоритетная обработка',
        'Персональный менеджер',
        'Отслеживание в реальном времени'
      ],
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop'
    }
  }

  const truckTypes = [
    {
      type: 'Тентованные фуры',
      icon: awningTruckIcon,
      capacity: '20 тонн',
      volume: '82 м³',
      description: 'Универсальный транспорт для большинства грузов',
      features: ['Быстрая погрузка', 'Защита от осадков', 'Гибкость маршрутов']
    },
    {
      type: 'Рефрижераторы',
      icon: refrigeratorTruckIcon,
      capacity: '15 тонн',
      volume: '45 м³',
      description: 'Специализированный транспорт для температурных грузов',
      features: ['Температурный контроль', 'Мониторинг условий', 'Быстрая доставка']
    },
    {
      type: 'Тралы',
      icon: trawlIcon,
      capacity: '40 тонн',
      volume: '62 м³',
      description: 'Для тяжелых и крупногабаритных грузов',
      features: ['Высокая грузоподъемность', 'Специальное оборудование', 'Безопасность']
    },
    {
      type: 'Контейнеровозы',
      icon: containerShipIcon,
      capacity: '25 тонн',
      volume: '75 м³',
      description: 'Контейнерные перевозки любой сложности',
      features: ['Стандартные контейнеры', 'Быстрая обработка', 'Международные маршруты']
    }
  ]

  const specialServices = [
    {
      title: 'Перевозка опасных грузов',
      icon: '⚠️',
      description: 'Специальные разрешения и оборудование для опасных грузов',
      requirements: ['Лицензия Минтранса', 'Специальный транспорт', 'Обученный персонал']
    },
    {
      title: 'Крупногабаритные перевозки',
      icon: '🚛',
      description: 'Перевозка негабаритных грузов с сопровождением',
      requirements: ['Специальные маршруты', 'Сопровождение ГИБДД', 'Планирование маршрута']
    },
    {
      title: 'Температурные перевозки',
      icon: '🌡️',
      description: 'Перевозка грузов с контролем температуры',
      requirements: ['Рефрижераторный транспорт', 'Мониторинг температуры', 'Быстрая доставка']
    },
    {
      title: 'Международные перевозки',
      icon: '🌍',
      description: 'Перевозки в страны СНГ и дальнего зарубежья',
      requirements: ['Таможенное оформление', 'Международные документы', 'Логистика']
    }
  ]

  const processSteps = [
    {
      step: 1,
      title: 'Заявка',
      description: 'Оставляете заявку любым удобным способом',
      icon: '📝',
      duration: '5 минут'
    },
    {
      step: 2,
      title: 'Расчет',
      description: 'Рассчитываем стоимость и сроки доставки',
      icon: '🧮',
      duration: '15 минут'
    },
    {
      step: 3,
      title: 'Согласование',
      description: 'Согласовываем детали и заключаем договор',
      icon: '🤝',
      duration: '1 час'
    },
    {
      step: 4,
      title: 'Доставка',
      description: 'Выполняем доставку с отслеживанием',
      icon: '🚚',
      duration: 'По маршруту'
    }
  ]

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
              <li className="text-white font-medium">Услуги</li>
            </ol>
          </nav>
          
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Наши услуги
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              Комплексные логистические решения для вашего бизнеса. 
              От простых перевозок до сложных проектов под ключ.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Основные направления
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Выберите интересующую вас услугу для получения подробной информации
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {Object.entries(services).map(([key, service]) => (
              <div
                key={key}
                className={`relative group cursor-pointer transition-all duration-300 ${
                  activeService === key ? 'scale-105' : 'hover:scale-105'
                }`}
                onClick={() => setActiveService(key)}
                onMouseEnter={() => setHoveredService(key)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div className={`bg-white rounded-2xl p-6 shadow-lg transition-all duration-300 ${
                  activeService === key 
                    ? 'ring-4 ring-[#E8652A] shadow-2xl' 
                    : 'hover:shadow-xl'
                }`}>
                  <div className="text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 transition-transform duration-300 ${
                      hoveredService === key ? 'scale-110' : ''
                    }`}>
                      <img src={service.icon} alt={service.title} className="w-full h-full" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                  </div>
                </div>
                
                {activeService === key && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                    <div className="w-4 h-4 bg-[#E8652A] rotate-45"></div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Service Details */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 lg:p-12">
                <div className="mb-8">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    {services[activeService as keyof typeof services].title}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {services[activeService as keyof typeof services].description}
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-3">Что входит в услугу:</h4>
                    <ul className="space-y-2">
                      {services[activeService as keyof typeof services].features.map((feature, index) => (
                        <li key={index} className="flex items-center text-gray-700">
                          <div className="w-2 h-2 bg-[#E8652A] rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-3">Наши преимущества:</h4>
                    <ul className="space-y-2">
                      {services[activeService as keyof typeof services].advantages.map((advantage, index) => (
                        <li key={index} className="flex items-center text-gray-700">
                          <div className="w-2 h-2 bg-[#1573AE] rounded-full mr-3"></div>
                          {advantage}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/calculator"
                    className="inline-flex items-center justify-center bg-[#E8652A] text-white px-8 py-4 rounded-lg hover:bg-[#d55a24] transition-colors duration-200 font-semibold text-lg"
                  >
                    Рассчитать стоимость
                  </Link>
                  <Link
                    to="/contacts"
                    className="inline-flex items-center justify-center border-2 border-[#E8652A] text-[#E8652A] px-8 py-4 rounded-lg hover:bg-[#E8652A] hover:text-white transition-colors duration-200 font-semibold text-lg"
                  >
                    Получить консультацию
                  </Link>
                </div>
              </div>

              <div className="relative overflow-hidden">
                <img
                  src={services[activeService as keyof typeof services].image}
                  alt={services[activeService as keyof typeof services].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h4 className="text-2xl font-bold mb-2">
                    {services[activeService as keyof typeof services].title}
                  </h4>
                  <p className="text-white/90">
                    Профессиональное выполнение с гарантией качества
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Truck Fleet Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Наш автопарк
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Современный транспорт для любых задач и грузов
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {truckTypes.map((truck, index) => (
              <div
                key={index}
                className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => setShowServiceDetails(showServiceDetails === truck.type ? null : truck.type)}
              >
                <div className="text-center mb-4">
                  <div className="w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <img src={truck.icon} alt={truck.type} className="w-full h-full" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{truck.type}</h3>
                </div>

                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Грузоподъемность:</span>
                    <span className="font-semibold text-[#E8652A]">{truck.capacity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Объем:</span>
                    <span className="font-semibold text-[#1573AE]">{truck.volume}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mt-4 leading-relaxed">
                  {truck.description}
                </p>

                {showServiceDetails === truck.type && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-2">Особенности:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      {truck.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center">
                          <div className="w-1.5 h-1.5 bg-[#E8652A] rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Services Section */}
      <section className="py-20 bg-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Специальные услуги
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Решения для сложных и нестандартных задач
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specialServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-4xl">{service.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Требования:</h4>
                  <ul className="space-y-2">
                    {service.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-[#E8652A] rounded-full mr-3"></div>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <button className="inline-flex items-center text-[#E8652A] font-semibold hover:text-[#137ABA] transition-colors duration-200 group-hover:underline">
                    Узнать подробнее
                    <svg className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Как мы работаем
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Простой и понятный процесс от заявки до доставки
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative text-center group">
                {/* Connection Line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gray-200 transform -translate-y-1/2 z-0">
                    <div className="w-full h-full bg-[#E8652A] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                  </div>
                )}

                <div className="relative z-10">
                  <div className="w-16 h-16 bg-[#E8652A] rounded-full flex items-center justify-center mx-auto mb-6 text-2xl text-white font-bold group-hover:scale-110 transition-transform duration-300">
                    {step.step}
                  </div>
                  
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 mb-2 leading-relaxed">{step.description}</p>
                  <div className="text-sm font-semibold text-[#E8652A]">{step.duration}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#137ABA] to-[#1573AE] text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Готовы начать сотрудничество?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Свяжитесь с нами для получения персонального предложения 
            и расчета стоимости ваших перевозок
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/calculator"
              className="inline-flex items-center justify-center bg-[#E8652A] text-white px-8 py-4 rounded-lg hover:bg-[#d55a24] transition-colors duration-200 font-semibold text-lg"
            >
              Рассчитать стоимость
            </Link>
            <Link
              to="/contacts"
              className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#137ABA] transition-colors duration-200 font-semibold text-lg"
            >
              Связаться с нами
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <FooterCTA />
    </div>
  )
}

export default ServicesPage
