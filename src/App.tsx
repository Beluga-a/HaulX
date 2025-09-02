
import { useEffect, useRef, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import Header from './components/Header'
import logoUrl from '../img/Logo.svg'
import footerLogoUrl from '../img/footerLogo.svg'
import profileUrl from '../img/profil.svg'
import banner1Url from '../img/bannner1.png'
import banner2Url from '../img/banner 2.png'
import banner3Url from '../img/banner3.webp'
import banner4Url from '../img/BANNER4.jpg'
import banner5Url from '../img/banner5.jpg'
import banner6Url from '../img/banner6.jpg'
import pravocUrl from '../img/pravoc.png'
import fyra3Url from '../img/fyra3.png'
import semiTruckIconUrl from '../img/Semi Truck Side View.svg'
import boxIconUrl from '../img/Box.svg'
import personIconUrl from '../img/Person.svg'
import compassIconUrl from '../img/Compass.svg'
import transportIconUrl from '../img/Transportation.svg'
import fyra4Url from '../img/fyra4.png'
import fyra5Url from '../img/fyra5.png'
import NewsPage from './NewsPage'
import ContactsPage from './ContactsPage'
import ReviewsPage from './ReviewsPage'
import CalculatorPage from './CalculatorPage'
import TariffsPage from './TariffsPage'
import ServicesPage from './ServicesPage'
import ProfilePage from './ProfilePage'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'

function Preloader() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const onLoad = () => {
      setHidden(true)
      setTimeout(() => {
        const el = document.getElementById('app-preloader')
        if (el && el.parentNode) {
          el.parentNode.removeChild(el)
        }
      }, 300)
    }
    if (document.readyState === 'complete') {
      onLoad()
    } else {
      window.addEventListener('load', onLoad)
    }
    return () => window.removeEventListener('load', onLoad)
  }, [])

  return (
    <div
      id="app-preloader"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#137ABA] transition-opacity duration-300 ${hidden ? 'opacity-0' : 'opacity-100'}`}
    >
      <div className="relative flex flex-col items-center gap-6">
        <img src={footerLogoUrl} alt="HaulX" className="h-14 w-auto" />
        <div className="flex items-end gap-2">
          <span className="h-2 w-2 rounded-full bg-white animate-bounce [animation-delay:-200ms]"></span>
          <span className="h-3 w-3 rounded-full bg-white animate-bounce [animation-delay:-100ms]"></span>
          <span className="h-4 w-4 rounded-full bg-[#E8652A] animate-bounce"></span>
        </div>
        <div className="relative w-56 h-1.5 overflow-hidden rounded bg-white/30">
          <div className="absolute inset-y-0 left-[-40%] w-2/5 bg-white/70 animate-[shimmer_1.2s_linear_infinite]"></div>
        </div>
      </div>
      <style>{`@keyframes shimmer{0%{transform:translateX(0)}100%{transform:translateX(240%)}}`}</style>
    </div>
  )
}







function HeroSlider() {
  const slides = [
    { id: 1, image: banner1Url },
    { id: 2, image: banner2Url },
    { id: 3, image: banner3Url },
    { id: 4, image: banner4Url },
    { id: 5, image: banner5Url },
    { id: 6, image: banner6Url },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(intervalId)
  }, [])

  const goTo = (index: number) => setCurrentIndex(index)

  return (
    <section
      className="relative w-full overflow-hidden hero-slider"
      style={{
        ['--hero-h' as any]: '94vh',
        ['--hero-min-h' as any]: '460px',
      }}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden={index !== currentIndex}
        >
          <img
            src={slide.image}
            alt="Баннер"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-black/30"></div>

      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-1xl px-6">
          <h1 className="max-w-3xl text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight">
            КОМПАНИИ
            <br />
            КОТОРОЙ ВЫ
            <br />
            МОЖИТЕ ДОВЕРЯТЬ
          </h1>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            aria-label={`Слайд ${idx + 1}`}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              idx === currentIndex ? 'bg-white' : 'bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

function InfoCard() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = sectionRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.35 }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative w-full h-[380px] md:h-[500px] bg-[#137ABA] overflow-hidden">
      {/* Cover that wipes to the right, revealing content */}
      <div className={`reveal-cover ${isVisible ? 'revealed' : ''}`} />

      <div className="mx-auto w-full max-w-7xl px-6 h-full flex flex-col md:flex-row items-center justify-center md:justify-between gap-6">
        <div className="w-full md:w-[500px] text-center md:text-left">
          <div className="h-1 w-20 bg-[#E8652A] mb-6"></div>
          <h2 className="text-white text-3xl sm:text-4xl font-semibold leading-snug">
            ГРУЗОПЕРЕВОЗКИ
            <br />
            ПО РОССИИ
          </h2>
          <button className="mt-8 inline-block bg-[#E8652A] px-6 py-2 text-white text-base font-medium hover:opacity-90 rounded-md">
            Подробнее
          </button>
        </div>
        <div className="flex-1 flex justify-center md:justify-end items-end">
          <img
            src={pravocUrl}
            alt="Грузовик"
            className="h-[180px] sm:h-[220px] md:h-full w-auto select-none pointer-events-none"
            draggable={false}
          />
        </div>
      </div>
    </section>
  )
}

function FleetExperienceSection() {
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true)
            obs.disconnect()
          }
        })
      },
      { threshold: 0.25 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="w-full bg-[#3C3C3C] py-14 md:py-20 relative overflow-hidden">
      <div className={`reveal-cover ${visible ? 'revealed' : ''}`} />
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          <div className={` pt-8 transition-all duration-700 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <h3 className="text-white text-2xl font-semibold mb-6">НАШ АВТОПАРК</h3>
            <p className="text-[#E8652A] text-lg leading-8 max-w-xl">
              С нашими грузовиками, начиная от обычных большегрузных и заканчивая
              специализированными, с особыми условиями для специальных грузов, мы
              можем доставить всё это.
            </p>
            <button className="mt-8 inline-block bg-[#E8652A] px-8 py-2 text-white text-base font-medium hover:opacity-90">
              Читать
            </button>
          </div>

          <div className={`pt-8 transition-all duration-700 ease-out delay-150 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <h3 className="text-white text-2xl font-semibold mb-6">НАШ ОПЫТ</h3>
            <p className="text-[#E8652A] text-lg leading-8 max-w-xl">
              Каждый член команды нашей транспортной компании — опытный
              дальнобойщик, проехавший десятки тысяч миль при доставке ваших
              грузов.
            </p>
            <button className="mt-8 inline-block bg-[#E8652A] px-8 py-2 text-white text-base font-medium hover:opacity-90">
              Читать
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhatWeDoSection() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement | null>(null)
  const [delays, setDelays] = useState<number[]>([])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true)
          setDelays([0, 800, 1400])
          obs.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* 1 */}
        <div className={`relative overflow-hidden bg-[#EDEDED] p-8 md:p-10 flex flex-col transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className={`reveal-cover ${visible ? 'revealed' : ''}`} style={{ animationDelay: `${delays[0] || 0}ms` }} />
          <h3 className="text-[#1573AE] text-3xl font-semibold mb-6">Что мы делаем?</h3>
          <h4 className="text-black text-xl font-medium mb-5">Сборные и генеральные грузы</h4>
          <p className="text-black/80 leading-7 mb-6">
            Мы доставим ваш груз по России и странам СНГ в кратчайшие сроки.
          </p>
          <ul className="space-y-4 text-black/80">
            <li className="flex items-center gap-3">
              <img src={semiTruckIconUrl} alt="Грузовики" className="h-6 w-6" />
              <span>Грузовики от 1 до 20 тонн</span>
            </li>
            <li className="flex items-center gap-3">
              <img src={boxIconUrl} alt="Логистика" className="h-6 w-6" />
              <span>Все виды логистики — от срочной до температурной</span>
            </li>
          </ul>
          <div className="mt-auto pt-6">
            <button className="w-full md:w-auto inline-block bg-[#E8652A] px-8 py-2 text-white text-base font-medium hover:opacity-90">Читать</button>
          </div>
        </div>

        {/* 2 */}
        <div className={`relative overflow-hidden bg-[#1573AE] text-white p-8 md:p-10 flex flex-col transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className={`reveal-cover ${visible ? 'revealed' : ''}`} style={{ animationDelay: `${delays[1] || 0}ms`, background: '#ffffff' }} />
          <h3 className="text-3xl font-semibold mb-6">Наше обязательство</h3>
          <ul className="space-y-4 text-lg">
            <li>✓ Надежность и эффективность</li>
            <li>✓ Гарантия безопасности</li>
            <li>✓ Прозрачное отслеживание</li>
            <li>✓ Доставка точно в срок</li>
          </ul>
          <div className="mt-auto pt-6">
            <button className="w-full md:w-auto inline-block bg-white text-[#1573AE] px-8 py-2 font-medium hover:opacity-90">Перейти</button>
          </div>
        </div>

        {/* 3 (down) */}
        <div className={`relative overflow-hidden min-h-[360px] md:min-h-full transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className={`reveal-cover down ${visible ? 'revealed' : ''}`} style={{ animationDelay: `${delays[2] || 0}ms`, background: '#ffffff' }} />
          <img src={fyra3Url} alt="Фон" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative z-10 h-full w-full p-8 md:p-10 flex flex-col items-start justify-between text-white">
            <h3 className="text-3xl font-semibold mb-4 max-w-[18ch]">Компании которой вы можете доверять</h3>
            <ul className="space-y-2 text-xl">
              <li>20 лет опыта</li>
              <li>300+ постоянных клиентов</li>
              <li>98% доставок точно в срок</li>
            </ul>
            <div className="pt-6 w-full">
              <button className="w-full md:w-auto inline-block bg-[#E8652A] px-8 py-2 text-white font-medium hover:opacity-90">Подробнее</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function KeysAndBenefitsSection() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement | null>(null)
  const [delays, setDelays] = useState<number[]>([])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true)
          setDelays([1500, 800, 0])
          obs.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* 4 (left) */}
        <div className={`relative overflow-hidden min-h-[340px] transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className={`reveal-cover left ${visible ? 'revealed' : ''}`} style={{ animationDelay: `${delays[0] || 0}ms`, background: '#ffffff' }} />
          <img src={fyra4Url} alt="Автопарк" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/45"></div>
          <div className="relative z-10 h-full w-full p-6 md:p-10 text-white flex flex-col">
            <h3 className="text-3xl font-semibold mb-6">Наш автопарк — ваша уверенность</h3>
            <ul className="space-y-6 text-white/90 text-lg leading-8 max-w-xl">
              <li className="flex items-center gap-4">
                <span className="h-6 w-6 bg-[#1573AE]"></span>
                <span>Более 50 современных тягачей</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="h-6 w-6 bg-[#1573AE]"></span>
                <span>Поддержка температурного режима</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="h-6 w-6 bg-[#1573AE]"></span>
                <span>Ежедневное ТО и контроль состояния</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 5 (left) */}
        <div className={`relative overflow-hidden bg-[#3C3C3C] text-white p-6 md:p-10 transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className={`reveal-cover left ${visible ? 'revealed' : ''}`} style={{ animationDelay: `${delays[1] || 0}ms`, background: '#ffffff' }} />
          <h3 className="text-3xl font-semibold mb-6">Ключи к успеху</h3>
          <p className="text-white/90 text-xl leading-8 mb-8 max-w-md">
            Современные технологии и команда профессионалов
          </p>
          <ul className="space-y-5 text-lg">
            <li className="flex items-center gap-3">
              <img src={personIconUrl} alt="Команда" className="h-6 w-6" />
              Команда профессионалов
            </li>
            <li className="flex items-center gap-3">
              <img src={compassIconUrl} alt="GPS" className="h-6 w-6" />
              GPS‑мониторинг 24/7
            </li>
            <li className="flex items-center gap-3">
              <img src={transportIconUrl} alt="Транспорт" className="h-6 w-6" />
              Транспорт под любой тип груза
            </li>
          </ul>
        </div>

        {/* 6 (left) */}
        <div className={`relative overflow-hidden bg-[#1573AE] text-white p-6 md:p-10 transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className={`reveal-cover left ${visible ? 'revealed' : ''}`} style={{ animationDelay: `${delays[2] || 0}ms`, background: '#ffffff' }} />
          <h3 className="text-3xl font-semibold mb-6">Преимущества</h3>
          <nav className="space-y-0 max-w-[520px]">
            <a href="#" className="block px-4 py-3 border-t border-b border-white/60 hover:bg-[#E8652A] hover:text-black transition-colors">Собственный автопарк</a>
            <a href="#" className="block px-4 py-3 border-t border-b border-white/60 hover:bg-[#E8652A] hover:text-black transition-colors">Гибкая система тарифов</a>
            <a href="#" className="block px-4 py-3 border-t border-b border-white/60 hover:bg-[#E8652A] hover:text-black transition-colors">Работаем 24/7</a>
            <a href="#" className="block px-4 py-3 border-t border-b border-white/60 hover:bg-[#E8652A] hover:text-black transition-colors">Онлайн‑отслеживание груза</a>
            <a href="#" className="block px-4 py-3 border-t border-b border-white/60 hover:bg-[#E8652A] hover:text-black transition-colors">Страхование и гарантия сохранности</a>
            <a href="#" className="block px-4 py-3 border-t border-b border-white/60 hover:bg-[#E8652A] hover:text-black transition-colors">Индивидуальный подход к каждому клиенту</a>
          </nav>
        </div>
      </div>
    </section>
  )
}

function DifferentAndServicesSection() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement | null>(null)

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
      { threshold: 0.25 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className="w-full bg-[#1573AE] py-12 md:py-16 relative overflow-hidden">
      {/* Single cover for entire block */}
      <div className={`reveal-cover ${visible ? 'revealed' : ''}`} />
      <div className="mx-auto w-full max-w-7xl px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Мы разные */}
        <div className={`text-white transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}>
          <h3 className="text-4xl font-semibold mb-6">МЫ РАЗНЫЕ</h3>
          <p className="text-white/90 text-2xl leading-10 mb-8">
            В то время как большинство логистических и транспортных компаний,
            с которыми мы сталкиваемся, как правило, работают с 1 видом
            доставки, мы делаем всё!
          </p>
          <p className="text-white/80 leading-8 mb-8">
            Когда предприятию необходимо перевезти свои товары из пункта А в пункт
            Б, мы берём на себя всю заботу о транспортировке на тралле, оформлении
            грузовой документации и манифеста, а также обо всех других рутинных задачах.
          </p>
          <button className="inline-block bg-[#E8652A] px-8 py-3 text-white text-base font-medium hover:opacity-90">Подробнее</button>
        </div>

        {/* Комплексные услуги */}
        <div className={`text-white transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}>
          <h3 className="text-4xl font-semibold mb-6">КОМПЛЕКСНЫЕ УСЛУГИ</h3>
          <nav className="divide-y divide-white/60">
            {[
              'Грузоперевозки',
              'Перевозки по всему миру',
              'Складирование',
              'Наземный транспорт',
              'Доставка от двери до двери',
              'Упаковка и хранение',
            ].map((item) => (
              <a
                key={item}
                href="#"
                className="block py-3 text-2xl hover:bg-[#E8652A] hover:text-black px-2 transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  )
}

function FastSafeSection() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement | null>(null)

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
      { threshold: 0.25 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative w-full h-[380px] md:h-[420px] lg:h-[460px] overflow-hidden">
      <div className={`reveal-cover left ${visible ? 'revealed' : ''}`} style={{ background: '#3D3D3D' }} />
      <img src={fyra5Url} alt="Грузовик" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 h-full w-full">
        <div className={`mx-auto w-full max-w-7xl px-6 h-full flex items-center transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}>
          <div className="max-w-3xl text-white">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4">
              ОБЕСПЕЧЕНИЕ БЫСТРОЙ И БЕЗОПАСНОЙ
              <br />
              ТРАНСПОРТИРОВКИ
            </h3>
            <p className="text-white/90 leading-7">
              Первого дня нашего основания у нас всегда был один набор принципов, которыми мы дорожили во всех наших
              логистических и транспортных операциях. Это включает стремление обслуживать клиентов по всему миру и
              предлагать все виды грузоперевозок — от авиаперевозок и железной дороги до автотранспорта и морских перевозок.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactsSection() {
  const mapRef = useRef<HTMLDivElement | null>(null)
  const [isReady, setIsReady] = useState(false)
  const [useIframe, setUseIframe] = useState(false)
  const [iframeSrc, setIframeSrc] = useState('https://yandex.ru/map-widget/v1/?ll=113.500893%2C52.033973&z=16&pt=113.500893,52.033973,pm2rdm')
  const address = 'Чита, улица Бабушкина, 66'
  const sectionRef = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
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

  const setIframeCoords = (lon: number, lat: number, zoom = 17) => {
    const ll = `${lon}%2C${lat}`
    const pt = `${lon},${lat},pm2rdm`
    setIframeSrc(`https://yandex.ru/map-widget/v1/?ll=${ll}&z=${zoom}&pt=${pt}`)
  }

  useEffect(() => {
    const scriptId = 'yandex-maps-sdk'
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script')
      script.id = scriptId
      script.src = 'https://api-maps.yandex.ru/2.1/?apikey=38353bcf-0088-47ec-831e-2477dd51df95&lang=ru_RU'
      script.async = true
      script.onload = () => {
        console.log('Yandex Maps script loaded')
        setIsReady(true)
      }
      script.onerror = () => {
        console.error('Failed to load Yandex Maps script')
        setUseIframe(true)
      }
      document.body.appendChild(script)

      const timeout = setTimeout(() => {
        // @ts-ignore
        if (!window.ymaps) {
          console.warn('Yandex Maps not available after timeout, using iframe fallback')
          setUseIframe(true)
        }
      }, 4000)
      return () => clearTimeout(timeout)
    } else {
      setIsReady(true)
    }
  }, [])

  useEffect(() => {
    if (!isReady || useIframe) return
    console.log('Attempting to initialize map...')
    // @ts-ignore
    if (!window.ymaps) {
      console.error('Yandex Maps not available')
      setUseIframe(true)
      return
    }
    // @ts-ignore
    window.ymaps.ready(() => {
      console.log('Yandex Maps ready')
      if (!mapRef.current) {
        console.error('Map container not found')
        setUseIframe(true)
        return
      }
      try {
        // @ts-ignore
        const ymaps = window.ymaps
        const map = new ymaps.Map(mapRef.current, {
          center: [52.033973, 113.500893],
          zoom: 16,
          controls: ['zoomControl'],
          type: 'yandex#map'
        })
        ymaps.geocode(address).then((res: any) => {
          const firstGeoObject = res.geoObjects.get(0)
          const coords = firstGeoObject ? firstGeoObject.geometry.getCoordinates() : [52.033973, 113.500893]
          map.setCenter(coords, 17)
          const balloonHtml = `
            <div style="min-width:220px;max-width:280px;padding:8px 10px;background:#fff;border-radius:6px;color:#111;">
              <div style="font-weight:600;font-size:16px;margin-bottom:6px;">HaulX — офис</div>
              <div style="font-size:14px;line-height:1.5;">
                <div><strong>Адрес:</strong> Чита, ул. Бабушкина, 66</div>
                <div><strong>Тел.:</strong> +8 800 555 35 35</div>
                <div><strong>Email:</strong> HaulX@milk.com</div>
              </div>
            </div>`
          const placemark = new ymaps.Placemark(
            coords,
            {
              hintContent: 'HaulX — офис',
              iconCaption: 'HaulX',
              balloonContent: balloonHtml,
            },
            {
              preset: 'islands#redIcon',
              iconColor: '#E8652A',
              hideIconOnBalloonOpen: false,
            }
          )
          map.geoObjects.add(placemark)
          placemark.balloon.open()
          console.log('Map initialized successfully')
        }).catch((error: any) => {
          console.error('Geocoding error (API):', error)
          setUseIframe(true)
        })
      } catch (error) {
        console.error('Map initialization error:', error)
        setUseIframe(true)
      }
    })
  }, [isReady, useIframe])

  useEffect(() => {
    if (!useIframe) return
    const apiUrl = `https://geocode-maps.yandex.ru/1.x/?apikey=38353bcf-0088-47ec-831e-2477dd51df95&format=json&geocode=${encodeURIComponent(address)}`
    fetch(apiUrl)
      .then((r) => r.json())
      .then((data) => {
        const pos = data?.response?.GeoObjectCollection?.featureMember?.[0]?.GeoObject?.Point?.pos
        if (!pos) return
        const [lonStr, latStr] = pos.split(' ')
        const lon = parseFloat(lonStr)
        const lat = parseFloat(latStr)
        if (Number.isFinite(lon) && Number.isFinite(lat)) {
          setIframeCoords(lon, lat, 17)
        }
      })
      .catch((e) => console.error('Geocoding error (HTTP):', e))
  }, [useIframe])

  return (
    <section ref={sectionRef} className="relative w-full bg-[#333] text-white overflow-hidden">
      {/* Right-to-left reveal overlay */}
      <div className={`reveal-cover left ${visible ? 'revealed' : ''}`} style={{ background: '#3D3D3D' }} />
      <div className="grid grid-cols-1 md:grid-cols-2">
        {useIframe ? (
          <div className="relative">
            <iframe
              title="Yandex Map"
              src={iframeSrc}
              className="w-full h-[360px] md:h-[440px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="absolute right-4 top-4 bg-white/95 text-black rounded-md shadow-lg p-4 w-[260px]">
              <div className="font-semibold text-lg mb-2">HaulX — офис</div>
              <div className="space-y-1 text-sm leading-6">
                <div><span className="font-medium">Адрес:</span> Чита, ул. Бабушкина, 66</div>
                <div><span className="font-medium">Тел.:</span> +8 800 555 35 35</div>
                <div><span className="font-medium">Email:</span> HaulX@milk.com</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-[360px] md:h-[440px] bg-gray-800" ref={mapRef}></div>
        )}
        <div className="p-8 md:p-12">
          <h3 className="text-4xl font-semibold mb-6">КОНТАКТЫ</h3>
          <div className="space-y-5 text-3xl">
            <p>Email: HaulX@milk.com</p>
            <p>Номер: +8 800 555 35 35</p>
            <div>
              <p className="text-3xl">Улица нашего офиса:</p>
              <p className="text-3xl">Бабушкина 66</p>
            </div>
            <div className="pt-6 flex items-center gap-4">
              <a href="#" aria-label="Facebook" className="inline-flex h-12 w-12 items-center justify-center bg-[#E8652A] text-white hover:opacity-90">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                  <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 5.02 3.66 9.19 8.44 9.93v-7.03H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34V22c4.78-.74 8.44-4.91 8.44-9.93z"/>
                </svg>
              </a>
              <a href="#" aria-label="Google" className="inline-flex h-12 w-12 items-center justify-center bg-[#E8652A] text-white hover:opacity-90">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                  <path d="M21.35 11.1h-9.18v2.98h5.27c-.23 1.28-1.56 3.76-5.27 3.76-3.17 0-5.75-2.62-5.75-5.85s2.58-5.85 5.75-5.85c1.8 0 3 .76 3.69 1.41l2.52-2.43C16.97 3.58 15.01 2.8 12.17 2.8 6.96 2.8 2.8 7 2.8 12.2c0 5.2 4.16 9.4 9.37 9.4 5.41 0 8.98-3.8 8.98-9.15 0-.62-.07-1.03-.2-1.35z"/>
                </svg>
              </a>
              <a href="#" aria-label="Twitter" className="inline-flex h-12 w-12 items-center justify-center bg-[#E8652A] text-white hover:opacity-90">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.23 4.23 0 0 0 1.85-2.33 8.49 8.49 0 0 1-2.69 1.03 4.22 4.22 0 0 0-7.19 3.85A11.95 11.95 0 0 1 3.15 4.9a4.22 4.22 0 0 0 1.31 5.63 4.2 4.2 0 0 1-1.91-.53v.05c0 2.05 1.46 3.76 3.4 4.15-.36.1-.74.15-1.13.15-.28 0-.55-.03-.81-.08.55 1.74 2.16 3.01 4.07 3.05A8.47 8.47 0 0 1 2 19.54a11.94 11.94 0 0 0 6.46 1.9c7.75 0 12-6.42 12-11.98 0-.18 0-.36-.01-.54A8.4 8.4 0 0 0 22.46 6z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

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

function App() {
  return (
    <AuthProvider>
      <Preloader />
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={
            <>
              <HeroSlider />
              <InfoCard />
              <FleetExperienceSection />
              <WhatWeDoSection />
              <KeysAndBenefitsSection />
              <DifferentAndServicesSection />
              <FastSafeSection />
              <ContactsSection />
              <FooterCTA />
            </>
          } />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/calculator" element={<CalculatorPage />} />
                      <Route path="/tariffs" element={<TariffsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
