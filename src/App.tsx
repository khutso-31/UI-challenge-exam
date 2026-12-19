import { useEffect, useRef, useState } from 'react'
import chocolateCake from './assets/images/img1.png'
import birthdayCake from './assets/images/img2.png'
import strawberryCake from './assets/images/img3.png'

const cakes = [
  {
    name: 'Midnight Chocolate',
    description: 'Rich cocoa, silky chocolate buttercream',
    image: chocolateCake,
    alt: 'Chocolate layer cake and a slice topped with chocolate frosting',
  },
  {
    name: 'Birthday Confetti',
    description: 'Vanilla layers, sprinkles, party vibes',
    image: birthdayCake,
    alt: 'Pink birthday cake covered in colorful sprinkles',
  },
  {
    name: 'Strawberry Cloud',
    description: 'Fresh strawberries and whipped cream',
    image: strawberryCake,
    alt: 'Fresh strawberry layer cake with whipped cream',
  },
]

function App() {
  const [toastMessage, setToastMessage] = useState('')
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current)
    }
  }, [])

  function addToBag(cakeName: string) {
    setToastMessage(`${cakeName} added to your bag`)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToastMessage(''), 2400)
  }

  return (
    <>
      <header className="site-header">
        <div className="brand">butter &amp; bloom</div>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#cakes">Cakes</a>
          <a href="#story">Our story</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Cakes made for happy moments</p>
            <h1>A little slice<br />of <em>happy.</em></h1>
            <p className="hero-description">
              Big birthdays, tiny Tuesdays, or just because. Our small-batch cakes make every day worth celebrating.
            </p>
            <div className="hero-actions">
              <button
                className="button button-primary"
                type="button"
                onClick={() => document.getElementById('cakes')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Find your cake
              </button>
              <span className="fresh-note">Baked fresh, every morning</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-image-frame">
              <img src={birthdayCake} alt="Colorful pink birthday cake with rainbow meringue and sprinkles" />
            </div>
          </div>
        </section>

        <section className="cakes-section" id="cakes">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The good stuff</p>
              <h2>Meet your <em>cake-mate.</em></h2>
            </div>
            <p className="section-note">A few of our most-loved, freshly baked favorites.</p>
          </div>

          <div className="cake-grid">
            {cakes.map((cake) => (
              <article className="cake-card" key={cake.name}>
                <div className="cake-image">
                  <img src={cake.image} alt={cake.alt} loading="lazy" />
                  <button className="add-button" type="button" onClick={() => addToBag(cake.name)}>
                    Add to bag
                  </button>
                </div>
                <div className="cake-details">
                  <div className="cake-title-row">
                    <h3>{cake.name}</h3>
                  </div>
                  <p>{cake.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story-section" id="story">
          <div className="story-copy">
            <p className="eyebrow">A note from our kitchen</p>
            <h2>Good things take<br /><em>a little whisking.</em></h2>
            <p>
              We believe cake is never just cake. It’s the candle wish, the “one more slice,” and the reason everyone stays a little longer. We bake every one by hand, with the good ingredients and a whole lot of heart.
            </p>
          </div>
          <img className="story-image" src={strawberryCake} alt="Freshly made strawberry layer cake topped with berries" loading="lazy" />
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="brand footer-brand">butter &amp; bloom</div>
        <p>Made with love (and a little extra butter).</p>
      </footer>

      <div className={toastMessage ? 'toast is-visible' : 'toast'} role="status" aria-live="polite">
        {toastMessage}
      </div>
    </>
  )
}

export default App