import { useEffect, useState } from 'react'

function Hero() {

  const slides = [
    '/images/fruits1.webp',
    '/images/fruits2.webp',
    '/images/fruits1.webp'
  ]

  const [slide, setSlide] = useState(0)

  useEffect(() => {

    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % slides.length)
    }, 3000)

    return () => clearInterval(timer)

  }, [])

  return (

    <section className="hero">

      {slides.map((src, index) => (

        <img
          key={src}
          src={src}
          alt="Fresh fruits"
          className={`hero-slide ${slide === index ? 'active' : ''}`}
        />

      ))}

      {/* Previous button */}

      <button
        className="hero-arrow hero-prev"
        onClick={() => setSlide((slide - 1 + slides.length) % slides.length)}
      >

        <i className="bi bi-chevron-left"></i>

      </button>


      {/* Next button */}

      <button
        className="hero-arrow hero-next"
        onClick={() => setSlide((slide + 1) % slides.length)}
      >

        <i className="bi bi-chevron-right"></i>

      </button>


      {/* Slider dots */}

      <div className="hero-dots">

        {slides.map((src, dot) => (

          <button
            key={src}
            className={slide === dot ? 'active' : ''}
            onClick={() => setSlide(dot)}
          />

        ))}

      </div>

    </section>

  )

}

export default Hero