import './page.css';
import DiningCarousel from '../components/DiningCarousel';
import HeroImageSlider from '../components/HeroImageSlider';

const NEWSLETTER_ITEMS = [
  {
    label: 'Coming soon: rooftop cinema',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M9 7.5v9l8-4.5-8-4.5Z" fill="currentColor" />
        <path d="M4.5 5.5h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Zm.8 2v9h13.4v-9H5.3Z" fill="currentColor" opacity="0.55" />
      </svg>
    ),
  },
  {
    label: 'Designer pop-ups',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 3.5l1.9 4 4.4.6-3.2 3.1.8 4.3L12 13.4 8.1 15.5l.8-4.3-3.2-3.1 4.4-.6L12 3.5Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'Live weekend performances',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M9 18.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" fill="currentColor" />
        <path d="M15 16.9V6h2v8.9a2.25 2.25 0 1 1-2-1.99Z" fill="currentColor" opacity="0.7" />
        <path d="M17 6.5 12 7.7v4.4l5-1.2V6.5Z" fill="currentColor" opacity="0.45" />
      </svg>
    ),
  },
  {
    label: 'Festival dining edits',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 4.2 13.8 9l5 .3-3.9 3.1 1.3 4.9L12 14.6l-4.2 2.7 1.3-4.9-3.9-3.1 5-.3L12 4.2Z" fill="currentColor" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <main>
      {/* IMPROVED SPLIT HERO SECTION */}
      <section className="hero-split">
        <div className="hero-split-content">
          <div className="hero-text-side">
            <span className="hero-tagline">Curated Luxury</span>
            <h1 className="hero-title">The Magneto <br /> Experience</h1>
            <p className="hero-subtitle">Discover a world where architectural grandeur meets exclusive designer collections. Your journey into high-end retail excellence starts here.</p>
            <div className="hero-actions">
              <a href="#" className="hero-btn primary">Explore Collections</a>
              <a href="#" className="hero-btn secondary">Book Concierge</a>
            </div>
          </div>
          <div className="hero-image-side">
            <HeroImageSlider />
          </div>
        </div>
      </section>

      {/* <hr className="section-divider" aria-hidden="true" /> */}

      {/* LUXURY BRANDS CAROUSEL */}
      <section className="brands-carousel-section">
        <div className="brands-header">
          <span className="brands-tag">The Collection</span>
          <h2 className="brands-title">Iconic <span>Boutiques</span></h2>
          <p className="brands-subtitle">Experience the pinnacle of craftsmanship, heritage, and design.</p>
          <div className="iconic-underline"></div>
        </div>

        <div className="carousel-container">
          <div className="carousel-track">
            {/* Set 1 */}
            <div className="brand-card-split">
              <div className="brand-visual">
                <img src="https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=800" alt="Rolex" className="brand-img" />
              </div>
              <div className="brand-info">
                <div className="brand-info-inner">
                  <span className="brand-cat">Swiss Luxury</span>
                  <h4 className="brand-name-split" style={{ fontFamily: "'Times New Roman', serif" }}>ROLEX</h4>
                  <div className="brand-divider"></div>
                  <p className="brand-short-desc">Mastering the art of watchmaking since 1905.</p>
                </div>
              </div>
            </div>

            <div className="brand-card-split">
              <div className="brand-visual">
                <img src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=800" alt="Rado" className="brand-img" />
              </div>
              <div className="brand-info">
                <div className="brand-info-inner">
                  <span className="brand-cat">Master of Materials</span>
                  <h4 className="brand-name-split" style={{ fontFamily: "Arial, sans-serif", letterSpacing: '4px' }}>RADO</h4>
                  <div className="brand-divider"></div>
                  <p className="brand-short-desc">Creating watches of everlasting beauty since 1917.</p>
                </div>
              </div>
            </div>

            <div className="brand-card-split">
              <div className="brand-visual">
                <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800" alt="Prada" className="brand-img" />
              </div>
              <div className="brand-info">
                <div className="brand-info-inner">
                  <span className="brand-cat">Milano 1913</span>
                  <h4 className="brand-name-split" style={{ fontFamily: "'Trebuchet MS', sans-serif", fontWeight: 900 }}>PRADA</h4>
                  <div className="brand-divider"></div>
                  <p className="brand-short-desc">Defining modern luxury through bold innovation.</p>
                </div>
              </div>
            </div>

            <div className="brand-card-split">
              <div className="brand-visual">
                <img src="https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?auto=format&fit=crop&q=80&w=800" alt="Gucci" className="brand-img" />
              </div>
              <div className="brand-info">
                <div className="brand-info-inner">
                  <span className="brand-cat">Italian Heritage</span>
                  <h4 className="brand-name-split" style={{ fontFamily: "'Times New Roman', serif", letterSpacing: '6px' }}>GUCCI</h4>
                  <div className="brand-divider"></div>
                  <p className="brand-short-desc">The perfect fusion of tradition and contemporary style.</p>
                </div>
              </div>
            </div>

            <div className="brand-card-split">
              <div className="brand-visual">
                <img src="https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800" alt="Cartier" className="brand-img" />
              </div>
              <div className="brand-info">
                <div className="brand-info-inner">
                  <span className="brand-cat">Jeweller of Kings</span>
                  <h4 className="brand-name-split" style={{ fontFamily: "'Georgia', serif", fontStyle: 'italic', letterSpacing: '2px' }}>Cartier</h4>
                  <div className="brand-divider"></div>
                  <p className="brand-short-desc">Timeless elegance, crafted for the extraordinary.</p>
                </div>
              </div>
            </div>

            {/* Set 2 (Duplicate for seamless loop) */}
            <div className="brand-card-split" aria-hidden="true">
              <div className="brand-visual">
                <img src="https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=800" alt="Rolex" className="brand-img" />
              </div>
              <div className="brand-info">
                <div className="brand-info-inner">
                  <span className="brand-cat">Swiss Luxury</span>
                  <h4 className="brand-name-split" style={{ fontFamily: "'Times New Roman', serif" }}>ROLEX</h4>
                  <div className="brand-divider"></div>
                  <p className="brand-short-desc">Mastering the art of watchmaking since 1905.</p>
                </div>
              </div>
            </div>

            <div className="brand-card-split" aria-hidden="true">
              <div className="brand-visual">
                <img src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=800" alt="Rado" className="brand-img" />
              </div>
              <div className="brand-info">
                <div className="brand-info-inner">
                  <span className="brand-cat">Master of Materials</span>
                  <h4 className="brand-name-split" style={{ fontFamily: "Arial, sans-serif", letterSpacing: '4px' }}>RADO</h4>
                  <div className="brand-divider"></div>
                  <p className="brand-short-desc">Creating watches of everlasting beauty since 1917.</p>
                </div>
              </div>
            </div>

            <div className="brand-card-split" aria-hidden="true">
              <div className="brand-visual">
                <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800" alt="Prada" className="brand-img" />
              </div>
              <div className="brand-info">
                <div className="brand-info-inner">
                  <span className="brand-cat">Milano 1913</span>
                  <h4 className="brand-name-split" style={{ fontFamily: "'Trebuchet MS', sans-serif", fontWeight: 900 }}>PRADA</h4>
                  <div className="brand-divider"></div>
                  <p className="brand-short-desc">Defining modern luxury through bold innovation.</p>
                </div>
              </div>
            </div>

            <div className="brand-card-split" aria-hidden="true">
              <div className="brand-visual">
                <img src="https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?auto=format&fit=crop&q=80&w=800" alt="Gucci" className="brand-img" />
              </div>
              <div className="brand-info">
                <div className="brand-info-inner">
                  <span className="brand-cat">Italian Heritage</span>
                  <h4 className="brand-name-split" style={{ fontFamily: "'Times New Roman', serif", letterSpacing: '6px' }}>GUCCI</h4>
                  <div className="brand-divider"></div>
                  <p className="brand-short-desc">The perfect fusion of tradition and contemporary style.</p>
                </div>
              </div>
            </div>

            <div className="brand-card-split" aria-hidden="true">
              <div className="brand-visual">
                <img src="https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800" alt="Cartier" className="brand-img" />
              </div>
              <div className="brand-info">
                <div className="brand-info-inner">
                  <span className="brand-cat">Jeweller of Kings</span>
                  <h4 className="brand-name-split" style={{ fontFamily: "'Georgia', serif", fontStyle: 'italic', letterSpacing: '2px' }}>Cartier</h4>
                  <div className="brand-divider"></div>
                  <p className="brand-short-desc">Timeless elegance, crafted for the extraordinary.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <hr className="section-divider" aria-hidden="true" /> */}

      {/* FEATURED EXPERIENCES */}
      <section className="featured-section">
        <div className="section-header-centered">
          <span className="section-tag">Premium Services</span>
          <h2 className="section-title">Discover The <span>Extraordinary</span></h2>
          <div className="title-underline"></div>
        </div>

        <div className="experience-grid">
          <div className="mall-experience-card">
            <div className="exp-card-image">
              <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop" alt="Luxury Brands" />
              <div className="exp-overlay"></div>
            </div>
            <div className="exp-content">
              <div className="exp-icon">🛍️</div>
              <h3 className="exp-title">Luxury Brands</h3>
              <p className="exp-desc">Shop from a curated collection of the world's most prestigious fashion houses and boutiques under one elegant roof.</p>
              <a href="#" className="exp-link">Explore Boutiques <span>+</span></a>
            </div>
          </div>

          <div className="mall-experience-card">
            <div className="exp-card-image">
              <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200&auto=format&fit=crop" alt="Fine Dining" />
              <div className="exp-overlay"></div>
            </div>
            <div className="exp-content">
              <div className="exp-icon">🍷</div>
              <h3 className="exp-title">Fine Dining</h3>
              <p className="exp-desc">Savor culinary masterpieces crafted by renowned chefs in atmospheric restaurants featuring diverse global cuisines.</p>
              <a href="#" className="exp-link">Reserve Table <span>+</span></a>
            </div>
          </div>

          <div className="mall-experience-card">
            <div className="exp-card-image">
              <img src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1920&q=80" alt="Entertainment" />
              <div className="exp-overlay"></div>
            </div>
            <div className="exp-content">
              <div className="exp-icon">🎬</div>
              <h3 className="exp-title">Entertainment</h3>
              <p className="exp-desc">Immerse yourself in our premier 4K cinemaplex, featuring ultra-plush seating, gourmet snacks, and immersive sound.</p>
              <a href="#" className="exp-link">View Showtimes <span>+</span></a>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED VIDEO */}
      <section className="video-showcase-section">
        <div className="video-showcase-copy">
          <span className="section-tag">Visual Journal</span>
          <h2 className="section-title">Watch Magneto <span>In Motion</span></h2>
          <p className="video-showcase-text">
            A cinematic preview of the atmosphere, arrival experience, and curated energy that defines the Magneto Mall story.
          </p>
          <div className="video-pills" aria-label="Video highlights">
            <span>Architecture tours</span>
            <span>Lifestyle moments</span>
            <span>Retail energy</span>
          </div>
        </div>

        <div className="video-frame-shell">
          <iframe
            src="https://www.youtube.com/embed/eEiHKZC78wU"
            title="Magneto Mall video preview"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </section>

      {/* <hr className="section-divider" aria-hidden="true" /> */}

      {/* FOOD & DINING SPLIT SECTION */}
      <DiningCarousel />

      {/* EMAIL SUBSCRIPTION */}
      <section className="newsletter-section">
        <div className="newsletter-card">
          <div className="newsletter-copy">
            <span className="section-tag">Stay Connected</span>
            <h2 className="newsletter-title">Join the Magneto mailing list</h2>
            <p>
              Get first access to new store arrivals, dining launches, mall events, and limited-time offers.
            </p>
          </div>

          <form className="newsletter-form">
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              placeholder="Enter your email address"
              autoComplete="email"
            />
            <button type="button">Subscribe</button>
          </form>
        </div>

        <div className="newsletter-marquee" aria-label="Upcoming Magneto experiences">
          <div className="newsletter-marquee-track">
            {NEWSLETTER_ITEMS.map((item, index) => (
              <span key={`${item.label}-${index}`} className="newsletter-marquee-item">
                <span className="newsletter-marquee-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </span>
            ))}
            {NEWSLETTER_ITEMS.map((item, index) => (
              <span key={`${item.label}-repeat-${index}`} className="newsletter-marquee-item" aria-hidden="true">
                <span className="newsletter-marquee-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
