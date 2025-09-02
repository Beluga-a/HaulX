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

function ReviewsPage() {
  const [reviews] = useState([
    {
      id: 1,
      name: "Александр Петров",
      company: "ООО 'ТрансЛогист'",
      rating: 5,
      date: "15 декабря 2024",
      text: "Отличный сервис! HaulX помог нам организовать доставку грузов в самые сжатые сроки. Профессиональный подход, четкое соблюдение договоренностей. Рекомендую всем!",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Мария Сидорова",
      company: "ИП 'Сидоров'",
      rating: 5,
      date: "12 декабря 2024",
      text: "Работаем с HaulX уже второй год. Всегда пунктуально, качественно, по разумным ценам. Особенно порадовало внимание к деталям и индивидуальный подход к каждому клиенту.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Дмитрий Козлов",
      company: "ООО 'СтройМаркет'",
      rating: 5,
      date: "10 декабря 2024",
      text: "Заказывали доставку строительных материалов. Все пришло в целости и сохранности, точно в срок. Менеджеры вежливые, водители профессиональные. Спасибо!",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "Елена Воробьева",
      company: "ООО 'МебельСтиль'",
      rating: 5,
      date: "8 декабря 2024",
      text: "Доставляли мебель в разные города. Никаких повреждений, все аккуратно упаковано и доставлено в идеальном состоянии. Цены приятно удивили!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 5,
      name: "Сергей Николаев",
      company: "ИП 'Николаев'",
      rating: 5,
      date: "5 декабря 2024",
      text: "Быстрая доставка документов по всей России. Курьеры всегда на связи, можно отслеживать статус доставки. Очень удобно и надежно!",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 6,
      name: "Анна Морозова",
      company: "ООО 'ПродуктТрейд'",
      rating: 5,
      date: "3 декабря 2024",
      text: "Регулярно заказываем доставку продуктов питания. HaulX обеспечивает идеальные условия транспортировки. Никаких задержек, все свежо и качественно!",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face"
    }
  ])

  const [showReviewForm, setShowReviewForm] = useState(false)

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))
  }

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
              <li className="text-white font-medium">Отзывы</li>
            </ol>
          </nav>
          
          {/* Main Title */}
          <div>
            <h1 className="text-lg md:text-xl font-bold leading-tight">
              Отзывы клиентов – «HaulX»
            </h1>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Наши достижения в цифрах
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Более 1000 довольных клиентов доверяют нам свои грузы
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#E8652A] mb-2">1000+</div>
              <div className="text-gray-600">Довольных клиентов</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#E8652A] mb-2">5000+</div>
              <div className="text-gray-600">Успешных доставок</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#E8652A] mb-2">98%</div>
              <div className="text-gray-600">Положительных отзывов</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#E8652A] mb-2">24/7</div>
              <div className="text-gray-600">Поддержка клиентов</div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Отзывы наших клиентов
              </h2>
              <p className="text-lg text-gray-600">
                Реальные отзывы от людей, которые доверяют нам свои грузы
              </p>
            </div>
            <button
              onClick={() => setShowReviewForm(true)}
              className="mt-4 md:mt-0 bg-[#E8652A] text-white px-6 py-3 rounded-lg hover:bg-[#d55a24] transition-colors duration-200 font-semibold"
            >
              Оставить отзыв
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{review.name}</h3>
                    <p className="text-sm text-gray-600">{review.company}</p>
                  </div>
                </div>
                
                <div className="flex items-center mb-3">
                  {renderStars(review.rating)}
                  <span className="ml-2 text-sm text-gray-500">{review.date}</span>
                </div>
                
                <p className="text-gray-700 leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Оставьте свой отзыв
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Поделитесь своим опытом работы с HaulX и помогите другим сделать правильный выбор
          </p>
          <button
            onClick={() => setShowReviewForm(true)}
            className="bg-[#E8652A] text-white px-8 py-4 rounded-lg hover:bg-[#d55a24] transition-colors duration-200 font-semibold text-lg"
          >
            Написать отзыв
          </button>
        </div>
      </section>

      {/* Review Form Modal */}
      {showReviewForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Оставить отзыв</h3>
              <button
                onClick={() => setShowReviewForm(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">Компания</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none transition-colors duration-200"
                    placeholder="Название компании"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Оценка *</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className="text-3xl text-gray-300 hover:text-yellow-400 transition-colors duration-200"
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Отзыв *</label>
                <textarea 
                  required
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E8652A] focus:border-transparent outline-none transition-colors duration-200 resize-none"
                  placeholder="Поделитесь своим опытом работы с HaulX..."
                ></textarea>
              </div>

              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Отмена
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-[#E8652A] text-white px-6 py-3 rounded-lg hover:bg-[#d55a24] transition-colors duration-200 font-semibold"
                >
                  Отправить отзыв
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <FooterCTA />
    </div>
  )
}

export default ReviewsPage
