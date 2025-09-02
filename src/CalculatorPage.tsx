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

function CalculatorPage() {
  const [formData, setFormData] = useState({
    cargoType: 'Мебель',
    weight: '100',
    from: 'Москва',
    volume: '2',
    to: 'Чита',
    services: {
      loading: true,
      insurance: false,
      express: false
    }
  })

  const [calculation, setCalculation] = useState({
    cost: '130 300',
    deliveryTime: '3'
  })

  const [showResults, setShowResults] = useState(false)
  const [autoCalculate, setAutoCalculate] = useState(false)

  const cargoTypes = [
    'Мебель', 'Строительные материалы', 'Продукты питания', 
    'Одежда', 'Электроника', 'Документы', 'Другое'
  ]

  const popularCities = [
    'Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 
    'Казань', 'Нижний Новгород', 'Челябинск', 'Самара', 
    'Уфа', 'Ростов-на-Дону', 'Чита', 'Владивосток'
  ]

  const handleInputChange = (field: string, value: string | boolean | { [key: string]: boolean }) => {
    if (field === 'services') {
      setFormData(prev => ({
        ...prev,
        services: { ...prev.services, ...(value as { [key: string]: boolean }) }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }
    
    // Если результаты уже показаны, включаем автоматический пересчет
    if (showResults) {
      setAutoCalculate(true)
    }
  }

  const calculateDelivery = () => {
    // Проверяем, что поля заполнены
    if (!formData.from.trim() || !formData.to.trim()) {
      alert('Пожалуйста, заполните поля "Откуда" и "Куда"')
      return
    }

    // Рассчитываем реальное расстояние между городами
    const distance = calculateDistance(formData.from, formData.to)
    
    // Базовые тарифы (более реалистичные)
    const baseCost = 1500 // Базовая стоимость за заказ
    const costPerKm = distance > 0 ? (distance <= 100 ? 25 : distance <= 500 ? 18 : distance <= 1000 ? 15 : 12) : 0
    const costPerKg = 18 // Стоимость за кг
    const costPerM3 = 1200 // Стоимость за м³
    
    // Расчет стоимости за расстояние
    const distanceCost = distance * costPerKm
    
    // Расчет стоимости за вес и объем
    const weightCost = parseFloat(formData.weight) * costPerKg
    const volumeCost = parseFloat(formData.volume) * costPerM3
    
    // Коэффициент типа груза
    const cargoTypeMultiplier = getCargoTypeMultiplier(formData.cargoType)
    
    // Общая стоимость
    let totalCost = baseCost + distanceCost + weightCost + volumeCost
    totalCost *= cargoTypeMultiplier

    // Дополнительные услуги
    if (formData.services.loading) totalCost += 3000
    if (formData.services.insurance) totalCost += totalCost * 0.02 // 2% от стоимости груза
    if (formData.services.express) totalCost += totalCost * 0.3 // +30% за экспресс

    // Расчет времени доставки на основе расстояния
    let deliveryTime = calculateDeliveryTimeByDistance(distance, formData.services.express)

    setCalculation({
      cost: totalCost.toLocaleString('ru-RU'),
      deliveryTime: deliveryTime.toString()
    })

    setShowResults(true)
  }



  // Функция для определения региона города
  const getRegion = (city: string, regions: { [key: string]: string[] }) => {
    const cityLower = city.toLowerCase()
    for (const [region, cities] of Object.entries(regions)) {
      if (cities.some(c => cityLower.includes(c) || c.includes(cityLower))) {
        return region
      }
    }
    return null
  }



  // Функция для правильного склонения слова "день"
  const getDayWord = (days: number) => {
    if (days === 1) return 'день'
    if (days >= 2 && days <= 4) return 'дня'
    return 'дней'
  }

  // Функция для расчета расстояния между городами (в км)
  const calculateDistance = (from: string, to: string): number => {
    if (from.toLowerCase() === to.toLowerCase()) {
      return 0 // Внутри города
    }

    // Координаты основных городов (широта, долгота)
    const cityCoordinates: { [key: string]: [number, number] } = {
      'москва': [55.7558, 37.6176],
      'санкт-петербург': [59.9311, 30.3609],
      'новосибирск': [55.0084, 82.9357],
      'екатеринбург': [56.8519, 60.6122],
      'казань': [55.7887, 49.1221],
      'нижний новгород': [56.2965, 43.9361],
      'челябинск': [55.1644, 61.4368],
      'самара': [53.2001, 50.1500],
      'уфа': [54.7388, 55.9721],
      'ростов-на-дону': [47.2357, 39.7015],
      'чита': [52.0339, 113.4994],
      'владивосток': [43.1198, 131.8869],
      'краснодар': [45.0448, 38.9760],
      'сочи': [43.6028, 39.7342],
      'волгоград': [48.7080, 44.5133],
      'пермь': [58.0105, 56.2502],
      'омск': [54.9924, 73.3686],
      'тюмень': [57.1522, 65.5272],
      'барнаул': [53.3548, 83.7698],
      'иркутск': [52.2876, 104.3050],
      'хабаровск': [48.4802, 135.0728],
      'южно-сахалинск': [46.9641, 142.7380]
    }

    // Получаем координаты городов
    const fromCoords = getCityCoordinates(from, cityCoordinates)
    const toCoords = getCityCoordinates(to, cityCoordinates)

    if (!fromCoords || !toCoords) {
      // Если город не найден в списке, используем примерное расстояние
      return getEstimatedDistance(from, to)
    }

    // Рассчитываем расстояние по формуле гаверсинуса (в км)
    return calculateHaversineDistance(fromCoords, toCoords)
  }

  // Функция для получения координат города
  const getCityCoordinates = (city: string, coordinates: { [key: string]: [number, number] }): [number, number] | null => {
    const cityLower = city.toLowerCase()
    
    // Точное совпадение
    if (coordinates[cityLower]) {
      return coordinates[cityLower]
    }
    
    // Поиск по частичному совпадению
    for (const [cityName, coords] of Object.entries(coordinates)) {
      if (cityLower.includes(cityName) || cityName.includes(cityLower)) {
        return coords
      }
    }
    
    return null
  }

  // Функция для расчета расстояния по формуле гаверсинуса
  const calculateHaversineDistance = (coord1: [number, number], coord2: [number, number]): number => {
    const [lat1, lon1] = coord1
    const [lat2, lon2] = coord2
    
    const R = 6371 // Радиус Земли в км
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLon = (lon2 - lon1) * Math.PI / 180
    
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2)
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    const distance = R * c
    
    return Math.round(distance)
  }

  // Функция для примерного расчета расстояния для неизвестных городов
  const getEstimatedDistance = (from: string, to: string): number => {
    // Определяем регион для примерного расчета
    const regions = {
      'центральный': ['москва', 'санкт-петербург', 'нижний новгород', 'казань', 'ростов-на-дону', 'краснодар', 'сочи', 'волгоград'],
      'сибирский': ['новосибирск', 'екатеринбург', 'челябинск', 'самара', 'уфа', 'чита', 'омск', 'тюмень', 'барнаул', 'иркутск'],
      'дальневосточный': ['владивосток', 'хабаровск', 'южно-сахалинск']
    }
    
    const fromRegion = getRegion(from, regions)
    const toRegion = getRegion(to, regions)
    
    if (fromRegion === toRegion) {
      if (fromRegion === 'центральный') return 300 // Внутри центрального региона
      if (fromRegion === 'сибирский') return 800 // Внутри сибирского региона
      if (fromRegion === 'дальневосточный') return 1200 // Внутри дальневосточного региона
    } else if (fromRegion && toRegion) {
      if ((fromRegion === 'центральный' && toRegion === 'сибирский') || 
          (fromRegion === 'сибирский' && toRegion === 'центральный')) {
        return 2500 // Центральный ↔ Сибирский
      }
      if ((fromRegion === 'сибирский' && toRegion === 'дальневосточный') || 
          (fromRegion === 'дальневосточный' && toRegion === 'сибирский')) {
        return 3500 // Сибирский ↔ Дальневосточный
      }
      if ((fromRegion === 'центральный' && toRegion === 'дальневосточный') || 
          (fromRegion === 'дальневосточный' && toRegion === 'центральный')) {
        return 6000 // Центральный ↔ Дальневосточный
      }
    }
    
    return 1500 // По умолчанию
  }

  // Функция для определения коэффициента типа груза
  const getCargoTypeMultiplier = (cargoType: string): number => {
    const multipliers: { [key: string]: number } = {
      'Мебель': 1.0,
      'Строительные материалы': 1.1,
      'Продукты питания': 1.3,
      'Одежда': 0.9,
      'Электроника': 1.2,
      'Документы': 0.8,
      'Другое': 1.0
    }
    return multipliers[cargoType] || 1.0
  }

  // Функция для расчета времени доставки на основе расстояния
  const calculateDeliveryTimeByDistance = (distance: number, isExpress: boolean): number => {
    if (isExpress) {
      return 1 // Экспресс доставка
    }
    
    if (distance === 0) return 1 // Внутри города
    
    if (distance <= 100) return 1 // До 100 км - 1 день
    if (distance <= 500) return 2 // До 500 км - 2 дня
    if (distance <= 1000) return 3 // До 1000 км - 3 дня
    if (distance <= 2000) return 4 // До 2000 км - 4 дня
    if (distance <= 4000) return 6 // До 4000 км - 6 дней
    return 8 // Более 4000 км - 8 дней
  }

  // Автоматический пересчет при изменении параметров
  useEffect(() => {
    if (autoCalculate && showResults) {
      // Небольшая задержка для избежания частых пересчетов
      const timer = setTimeout(() => {
        calculateDelivery()
      }, 300)
      
      return () => clearTimeout(timer)
    }
  }, [formData, autoCalculate, showResults])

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
              <li className="text-white font-medium">Калькулятор</li>
            </ol>
          </nav>
          
          {/* Main Title */}
          <div>
            <h1 className="text-lg md:text-xl font-bold leading-tight">
              Рассчитайте стоимость доставки за 1 минуту
            </h1>
          </div>
        </div>
      </section>

      {/* Main Calculator Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
                Рассчитайте стоимость перевозки
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                
                {/* Calculator Form */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Тип груза</label>
                    <select
                      value={formData.cargoType}
                      onChange={(e) => handleInputChange('cargoType', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none transition-colors duration-200"
                    >
                      {cargoTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Вес (кг)</label>
                    <input
                      type="number"
                      value={formData.weight}
                      onChange={(e) => handleInputChange('weight', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none transition-colors duration-200"
                      placeholder="Введите вес груза"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Откуда</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.from}
                        onChange={(e) => handleInputChange('from', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none transition-colors duration-200"
                        placeholder="Введите город отправления"
                        list="cities-from"
                      />
                      <datalist id="cities-from">
                        {popularCities.map(city => (
                          <option key={city} value={city} />
                        ))}
                      </datalist>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Объем, м³</label>
                    <input
                      type="number"
                      step="0.1"
                      value={formData.volume}
                      onChange={(e) => handleInputChange('volume', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none transition-colors duration-200"
                      placeholder="Введите объем груза"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Куда</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.to}
                        onChange={(e) => handleInputChange('to', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none transition-colors duration-200"
                        placeholder="Введите город назначения"
                        list="cities-to"
                      />
                      <datalist id="cities-to">
                        {popularCities.map(city => (
                          <option key={city} value={city} />
                        ))}
                      </datalist>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Доп. услуги</label>
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.services.loading}
                          onChange={(e) => handleInputChange('services', { loading: e.target.checked })}
                          className="w-4 h-4 text-[#E8652A] border-gray-300 rounded focus:ring-[#E8652A] focus:ring-2"
                        />
                        <span className="ml-2 text-gray-700">Погрузка</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.services.insurance}
                          onChange={(e) => handleInputChange('services', { insurance: e.target.checked })}
                          className="w-4 h-4 text-[#E8652A] border-gray-300 rounded focus:ring-[#E8652A] focus:ring-2"
                        />
                        <span className="ml-2 text-gray-700">Страховка</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.services.express}
                          onChange={(e) => handleInputChange('services', { express: e.target.checked })}
                          className="w-4 h-4 text-[#E8652A] border-gray-300 rounded focus:ring-[#E8652A] focus:ring-2"
                        />
                        <span className="ml-2 text-gray-700">Экспресс-доставка</span>
                      </label>
                    </div>
                  </div>

                  <button
                    onClick={calculateDelivery}
                    className="w-full bg-[#E8652A] text-white font-semibold py-4 px-6 rounded-lg hover:bg-[#d55a24] transition-colors duration-200 text-lg"
                  >
                    {showResults ? 'Пересчитать' : 'Рассчитать'}
                  </button>

                  {/* Results */}
                  {showResults && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="text-lg font-semibold text-green-800">
                          Стоимость: {calculation.cost} ₽
                        </div>
                        {autoCalculate && (
                          <div className="flex items-center text-xs text-green-600">
                            <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-green-600 mr-2"></div>
                            Обновление...
                          </div>
                        )}
                      </div>
                      <div className="text-green-700">
                        Срок доставки: {calculation.deliveryTime} {getDayWord(parseInt(calculation.deliveryTime))}
                      </div>
                      <div className="text-sm text-green-600 pt-2 border-t border-green-200">
                        <div className="flex justify-between">
                          <span>Маршрут:</span>
                          <span className="font-medium">{formData.from} → {formData.to}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Расстояние:</span>
                          <span className="font-medium">
                            {calculateDistance(formData.from, formData.to)} км
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Тип доставки:</span>
                          <span className="font-medium">
                            {formData.services.express ? 'Экспресс' : 'Стандарт'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Тип груза:</span>
                          <span className="font-medium">{formData.cargoType}</span>
                        </div>
                      </div>
                      
                      {/* Информация об автоматическом пересчете */}
                      <div className="text-xs text-green-600 pt-2 border-t border-green-200">
                        💡 Измените любой параметр выше, и стоимость автоматически пересчитается
                      </div>
                    </div>
                  )}
                </div>

                {/* Interactive Route Map */}
                <div className="bg-gray-100 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Маршрут доставки</h3>
                  
                  {/* Interactive Map with Google Maps */}
                  <div className="h-80 bg-white rounded-lg border-2 border-gray-200 overflow-hidden">
                    <iframe
                      src={`https://www.google.com/maps/embed/v1/directions?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&origin=${encodeURIComponent(formData.from + ', Россия')}&destination=${encodeURIComponent(formData.to + ', Россия')}&mode=driving`}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Карта маршрута Google Maps"
                    />
                  </div>
                  
                  {/* Route Info */}
                  <div className="mt-4 space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Откуда:</span>
                      <span className="font-medium">{formData.from}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Куда:</span>
                      <span className="font-medium">{formData.to}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Транспорт:</span>
                      <span className="font-medium">Грузовик</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Тип доставки:</span>
                      <span className="font-medium">
                        {formData.services.express ? 'Экспресс' : 'Стандарт'}
                      </span>
                    </div>
                    
                  </div>

                  {/* Map Instructions */}
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-xs text-blue-700">
                      💡 <strong>Совет:</strong> Карта автоматически показывает маршрут между выбранными городами. Используйте элементы управления для масштабирования и перемещения.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-16 bg-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Почему выбирают наш калькулятор?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Быстрый и точный расчет стоимости доставки по всей России
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#E8652A] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Быстрый расчет</h3>
              <p className="text-gray-600">Получите стоимость доставки за 1 минуту</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#E8652A] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Точные цены</h3>
              <p className="text-gray-600">Учитываем все параметры и дополнительные услуги</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#E8652A] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">По всей России</h3>
              <p className="text-gray-600">Доставка в любой город страны</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <FooterCTA />
    </div>
  )
}

export default CalculatorPage
