import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import footerLogoUrl from '../img/footerLogo.svg'
import awningTruckIcon from '../img/Awning truck.svg'
import trawlIcon from '../img/Trawl.svg'
import refrigeratorTruckIcon from '../img/Refrigerator truck.svg'
import containerShipIcon from '../img/Container ship.svg'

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

function TariffsPage() {
  const [selectedTariff, setSelectedTariff] = useState('standard')
  const [selectedRegion, setSelectedRegion] = useState('central')
  const [fromCity, setFromCity] = useState('Москва')
  const [toCity, setToCity] = useState('Чита')
  const [selectedTruck, setSelectedTruck] = useState('')

  const tariffs = {
    standard: {
      name: 'Стандарт',
      description: 'Базовый тариф для обычных грузов',
      features: [
        'Доставка в течение 3-7 дней',
        'Страхование груза включено',
        'Отслеживание в реальном времени',
        'Уведомления о статусе доставки'
      ],
      price: 'от 15 ₽/км'
    },
    express: {
      name: 'Экспресс',
      description: 'Быстрая доставка в сжатые сроки',
      features: [
        'Доставка в течение 1-2 дней',
        'Приоритетная обработка',
        'Страхование груза включено',
        'Персональный менеджер',
        'Отслеживание в реальном времени'
      ],
      price: 'от 25 ₽/км'
    },
    premium: {
      name: 'Премиум',
      description: 'VIP-обслуживание для особо ценных грузов',
      features: [
        'Доставка в течение 1 дня',
        'Эксклюзивный транспорт',
        'Полное страхование груза',
        'Персональный менеджер 24/7',
        'Отслеживание в реальном времени',
        'Специальная упаковка',
        'Доставка до двери'
      ],
      price: 'от 40 ₽/км'
    }
  }

  const regions = {
    central: {
      name: 'Центральный регион',
      cities: ['Москва', 'Санкт-Петербург', 'Нижний Новгород', 'Казань', 'Ростов-на-Дону'],
      multiplier: 1.0
    },
    siberian: {
      name: 'Сибирский регион',
      cities: ['Новосибирск', 'Екатеринбург', 'Челябинск', 'Самара', 'Уфа', 'Чита'],
      multiplier: 1.3
    },
    farEast: {
      name: 'Дальневосточный регион',
      cities: ['Владивосток', 'Хабаровск', 'Южно-Сахалинск'],
      multiplier: 1.8
    }
  }

  const availableTrucks = [
    {
      id: 1,
      type: 'Фура тентованная',
      route: 'Москва → Чита',
      departure: '28 июля',
      inTransit: '5-7 дней',
      available: 18,
      total: 33,
      price: 'от 20 ₽/кг',
      minimum: 1500,
      features: ['Страховка', 'GPS-отслеживание', 'Помощь с погрузкой'],
      characteristics: {
        capacity: '20 т',
        volume: '82 м³',
        dimensions: '13.6 × 2.45 × 2.7 м'
      },
      image: awningTruckIcon
    },
    {
      id: 2,
      type: 'Трал',
      route: 'Москва → Чита',
      departure: '28 июля',
      inTransit: '5-7 дней',
      available: 12,
      total: 25,
      price: 'от 25 ₽/кг',
      minimum: 2000,
      features: ['Страховка', 'GPS-отслеживание', 'Помощь с погрузкой'],
      characteristics: {
        capacity: '40 т',
        volume: '62 м³',
        dimensions: '13.6 × 2.45 × 2.7 м'
      },
      image: trawlIcon
    },
    {
      id: 3,
      type: 'Рефрижератор',
      route: 'Москва → Санкт-Петербург',
      departure: '29 июля',
      inTransit: '2-3 дня',
      available: 8,
      total: 20,
      price: 'от 35 ₽/кг',
      minimum: 2500,
      features: ['Страховка', 'GPS-отслеживание', 'Температурный контроль'],
      characteristics: {
        capacity: '15 т',
        volume: '45 м³',
        dimensions: '12.0 × 2.4 × 2.6 м'
      },
      image: refrigeratorTruckIcon
    },
    {
      id: 4,
      type: 'Контейнеровоз',
      route: 'Санкт-Петербург → Новосибирск',
      departure: '30 июля',
      inTransit: '4-6 дней',
      available: 15,
      total: 30,
      price: 'от 18 ₽/кг',
      minimum: 1800,
      features: ['Страховка', 'GPS-отслеживание', 'Контейнерная перевозка'],
      characteristics: {
        capacity: '25 т',
        volume: '75 м³',
        dimensions: '14.0 × 2.5 × 2.8 м'
      },
      image: containerShipIcon
    }
  ]

  const cities = [
    'Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 
    'Казань', 'Нижний Новгород', 'Челябинск', 'Самара', 
    'Уфа', 'Ростов-на-Дону', 'Чита', 'Владивосток'
  ]

  const handleBooking = (truckId: number) => {
    setSelectedTruck(truckId.toString())
    // Здесь будет логика бронирования
    alert(`Бронирование места в фуре ${truckId}`)
  }

  const additionalServices = [
    {
      name: 'Погрузка/Разгрузка',
      price: '3,000 ₽',
      description: 'Полный комплекс погрузочно-разгрузочных работ'
    },
    {
      name: 'Упаковка',
      price: 'от 1,500 ₽',
      description: 'Профессиональная упаковка груза'
    },
    {
      name: 'Страхование',
      price: '2% от стоимости груза',
      description: 'Полное страхование на время транспортировки'
    },
    {
      name: 'Хранение на складе',
      price: '500 ₽/день',
      description: 'Временное хранение груза на нашем складе'
    },
    {
      name: 'Доставка до двери',
      price: '1,500 ₽',
      description: 'Доставка груза прямо к вашей двери'
    },
    {
      name: 'Воскресная доставка',
      price: '+2,000 ₽',
      description: 'Доставка в выходные и праздничные дни'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-[#137ABA] text-white h-16 flex items-center">
        <div className="max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-1">
            <ol className="flex items-center space-x-2 text-xs md:text-sm">
              <li>
                <Link to="/" className="text-white/80 hover:text-white transition-colors duration-200">
                  Главная
                </Link>
              </li>
              <li className="text-white/60">/</li>
              <li className="text-white font-medium">Тарифы</li>
            </ol>
          </nav>
          
          <div>
            <h1 className="text-lg md:text-xl font-bold leading-tight">
              Тарифы на грузоперевозки по России
            </h1>
          </div>
        </div>
      </section>

      {/* Main Tariffs Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Выберите подходящий тариф
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Гибкие тарифы для любых потребностей в грузоперевозках
            </p>
          </div>

          {/* Tariff Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {Object.entries(tariffs).map(([key, tariff]) => (
              <div
                key={key}
                className={`relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 cursor-pointer ${
                  selectedTariff === key ? 'ring-4 ring-[#E8652A] scale-105' : 'hover:shadow-xl'
                }`}
                onClick={() => setSelectedTariff(key)}
              >
                {selectedTariff === key && (
                  <div className="absolute top-4 right-4 w-6 h-6 bg-[#E8652A] rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
                
                <div className="p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{tariff.name}</h3>
                    <p className="text-gray-600 mb-4">{tariff.description}</p>
                    <div className="text-3xl font-bold text-[#E8652A]">{tariff.price}</div>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    {tariff.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className="w-full bg-[#E8652A] text-white font-semibold py-3 px-6 rounded-lg hover:bg-[#d55a24] transition-colors duration-200">
                    Выбрать тариф
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Региональные коэффициенты</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(regions).map(([key, region]) => (
                <div
                  key={key}
                  className={`p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                    selectedRegion === key 
                      ? 'border-[#E8652A] bg-orange-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedRegion(key)}
                >
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">{region.name}</h4>
                  <div className="text-2xl font-bold text-[#E8652A] mb-3">
                    Коэффициент: {region.multiplier}x
                  </div>
                  <div className="text-sm text-gray-600">
                    <div className="font-medium mb-2">Основные города:</div>
                    <div className="space-y-1">
                      {region.cities.map((city, index) => (
                        <div key={index} className="text-gray-500">• {city}</div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shared Cargo Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Попутные грузы - экономьте до 40%
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Покупайте места в уже загруженных фурах и экономьте на доставке
              </p>
            </div>

            {/* Route Selection */}
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Выберите маршрут</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Откуда</label>
                  <select
                    value={fromCity}
                    onChange={(e) => setFromCity(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none"
                  >
                    {cities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Куда</label>
                  <select
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none"
                  >
                    {cities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Available Trucks */}
            <div className="space-y-4">
              {availableTrucks.map((truck) => (
                <div key={truck.id} className="bg-gray-50 rounded-xl p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    
                    {/* Truck Type & Image */}
                    <div className="flex flex-col items-center text-center">
                      <img src={truck.image} alt={truck.type} className="w-50 h-30 mb-2" />
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">{truck.type}</h4>
                    </div>

                    {/* Route & Schedule */}
                    <div className="space-y-2">
                      <div className="text-lg font-bold text-[#137ABA]">{truck.route}</div>
                      <div className="space-y-1 text-sm text-gray-700">
                        <div>Отправка: {truck.departure}</div>
                        <div>В пути: {truck.inTransit}</div>
                        <div className="font-medium">
                          Свободно: {truck.available} мест из {truck.total}
                        </div>
                      </div>
                    </div>

                    {/* Truck Characteristics */}
                    <div className="space-y-2">
                      <div className="text-lg font-bold text-[#137ABA]">Характеристики</div>
                      <div className="space-y-1 text-sm text-gray-700">
                        <div>Грузоподъёмность: {truck.characteristics.capacity}</div>
                        <div>Объём: {truck.characteristics.volume}</div>
                        <div>Габариты: {truck.characteristics.dimensions}</div>
                      </div>
                    </div>

                    {/* Pricing & Booking */}
                    <div className="space-y-3">
                      <div className="text-center">
                        <div className="text-xl font-bold text-white bg-[#E8652A] px-3 py-2 rounded-lg">
                          {truck.price}
                        </div>
                        <div className="text-xs text-gray-600 mt-1">
                          Минимум {truck.minimum} ₽
                        </div>
                      </div>
                      
                      <div className="space-y-1">
                        {truck.features.map((feature, index) => (
                          <div key={index} className="flex items-center text-xs text-gray-700">
                            <span className="w-3 h-3 mr-2">
                              {feature === 'Страховка' && '🛡️'}
                              {feature === 'GPS-отслеживание' && '📍'}
                              {feature === 'Помощь с погрузкой' && '📦'}
                              {feature === 'Температурный контроль' && '🌡️'}
                              {feature === 'Контейнерная перевозка' && '📦'}
                            </span>
                            {feature}
                          </div>
                        ))}
                      </div>
                      
                      <button
                        onClick={() => handleBooking(truck.id)}
                        className="w-full bg-[#E8652A] text-white font-semibold py-2 px-4 rounded-lg hover:bg-[#d55a24] transition-colors duration-200 text-sm"
                      >
                        Забронировать
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Benefits */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h4 className="text-lg font-semibold text-gray-900 mb-4 text-center">Преимущества попутных грузов</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="w-10 h-10 bg-[#E8652A] rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-white text-lg">💰</span>
                  </div>
                  <div className="text-sm font-medium text-gray-900">Экономия до 40%</div>
                </div>
                
                <div className="text-center">
                  <div className="w-10 h-10 bg-[#E8652A] rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-white text-lg">⚡</span>
                  </div>
                  <div className="text-sm font-medium text-gray-900">Быстрая отправка</div>
                </div>
                
                <div className="text-center">
                  <div className="w-10 h-10 bg-[#E8652A] rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-white text-lg">🛡️</span>
                  </div>
                  <div className="text-sm font-medium text-gray-900">Полная защита</div>
                </div>
                
                <div className="text-center">
                  <div className="w-10 h-10 bg-[#E8652A] rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-white text-lg">🌍</span>
                  </div>
                  <div className="text-sm font-medium text-gray-900">Экологичность</div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Services */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Дополнительные услуги</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {additionalServices.map((service, index) => (
                <div key={index} className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow duration-300">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-semibold text-gray-900">{service.name}</h4>
                    <div className="text-xl font-bold text-[#E8652A]">{service.price}</div>
                  </div>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Examples */}
          <div className="bg-gradient-to-r from-[#137ABA] to-[#1573AE] rounded-2xl shadow-lg p-8 text-white">
            <h3 className="text-2xl font-bold mb-6 text-center">Примеры расчета стоимости</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white/10 rounded-xl p-6">
                <h4 className="text-lg font-semibold mb-3">Москва → Санкт-Петербург</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Расстояние:</span>
                    <span>650 км</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Стандарт:</span>
                    <span>9,750 ₽</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Экспресс:</span>
                    <span>16,250 ₽</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Премиум:</span>
                    <span>26,000 ₽</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 rounded-xl p-6">
                <h4 className="text-lg font-semibold mb-3">Москва → Новосибирск</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Расстояние:</span>
                    <span>2,800 км</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Стандарт:</span>
                    <span>50,400 ₽</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Экспресс:</span>
                    <span>70,000 ₽</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Премиум:</span>
                    <span>112,000 ₽</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 rounded-xl p-6">
                <h4 className="text-lg font-semibold mb-3">Москва → Владивосток</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Расстояние:</span>
                    <span>6,500 км</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Стандарт:</span>
                    <span>117,000 ₽</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Экспресс:</span>
                    <span>162,500 ₽</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Премиум:</span>
                    <span>260,000 ₽</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Нужен индивидуальный расчет?
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              Свяжитесь с нами для получения персонального предложения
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
                className="inline-flex items-center justify-center border-2 border-[#E8652A] text-[#E8652A] px-8 py-4 rounded-lg hover:bg-[#E8652A] hover:text-white transition-colors duration-200 font-semibold text-lg"
              >
                Связаться с нами
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <FooterCTA />
    </div>
  )
}

export default TariffsPage
