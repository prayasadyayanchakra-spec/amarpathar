"use client";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Leaf,
  MapPin,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { categories, products } from "@/lib/catalog";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default function Home() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [favorites, setFavorites] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState("");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pincode, setPincode] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState("Delivering to India");
  const [locationMessage, setLocationMessage] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const matchingProducts = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        !activeCategory || product.category === activeCategory;
      const matchesSearch =
        !searchTerm ||
        `${product.name} ${product.category} ${product.origin} ${product.producer}`
          .toLowerCase()
          .includes(searchTerm);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, query]);

  const cartCount = Object.values(cart).reduce((total, count) => total + count, 0);
  const cartTotal = products.reduce(
    (total, product) => total + (cart[product.id] ?? 0) * product.price,
    0,
  );
  const suggestions = query.trim()
    ? products
        .filter((product) =>
          `${product.name} ${product.category} ${product.origin}`
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
        )
        .slice(0, 4)
    : [];

  function addToCart(productId: string) {
    setCart((current) => ({
      ...current,
      [productId]: (current[productId] ?? 0) + 1,
    }));
    setCartOpen(true);
  }

  function updateCart(productId: string, change: number) {
    setCart((current) => {
      const nextQuantity = (current[productId] ?? 0) + change;
      const next = { ...current };
      if (nextQuantity <= 0) {
        delete next[productId];
      } else {
        next[productId] = nextQuantity;
      }
      return next;
    });
  }

  function selectCategory(category: string) {
    setActiveCategory(category);
    setQuery("");
    setSearchOpen(false);
    document.getElementById("best-sellers")?.scrollIntoView({ behavior: "smooth" });
  }

  function checkLocation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[1-9][0-9]{5}$/.test(pincode)) {
      setLocationMessage("Enter a valid 6-digit Indian PIN code.");
      return;
    }
    setDeliveryLocation(`Delivering to ${pincode}`);
    setLocationMessage("Great news — we deliver to your PIN code.");
  }

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubscribed(true);
  }

  function toggleFavorite(productId: string) {
    setFavorites((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  }

  return (
    <>
      <div className="announcement">
        <Sparkles size={14} aria-hidden="true" />
        <span>Fresh Indian products, thoughtfully brought to your doorstep</span>
        <span className="announcement-side">A little closer to home. <ArrowRight size={13} /></span>
      </div>

      <header className="site-header">
        <div className="header-main page-shell">
          <button
            className="icon-button mobile-menu-button"
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <a className="brand" href="#" aria-label="Amar Pathar home">
            <span className="brand-mark"><Leaf size={22} strokeWidth={1.7} /></span>
            <span className="brand-wordmark">amar<span>pathar</span><small>FRESH FROM OUR ROOTS</small></span>
          </a>

          <div className="search-wrap">
            <Search size={19} aria-hidden="true" />
            <input
              aria-label="Search products"
              placeholder="Search mango pickle, Joha rice, honey..."
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveCategory("");
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setSearchOpen(false);
                if (event.key === "Enter") {
                  setSearchOpen(false);
                  document.getElementById("best-sellers")?.scrollIntoView({ behavior: "smooth" });
                }
              }}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                className="search-clear"
                onClick={() => setQuery("")}
              >
                <X size={16} />
              </button>
            )}
            {searchOpen && query.trim() && (
              <div className="search-suggestions">
                <p className="suggestion-label">Products & places</p>
                {suggestions.length > 0 ? suggestions.map((product) => (
                  <button
                    className="suggestion-item"
                    key={product.id}
                    type="button"
                    onClick={() => {
                      setQuery(product.name);
                      setSearchOpen(false);
                      document.getElementById("best-sellers")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <span className="suggestion-thumb" style={{ backgroundImage: `url("${product.image}")` }} />
                    <span><strong>{product.name}</strong><small>{product.origin} · {formatPrice(product.price)}</small></span>
                    <ArrowUpRight size={15} />
                  </button>
                )) : <p className="no-suggestions">No finds just yet. Try “pickle” or “Assam”.</p>}
              </div>
            )}
          </div>

          <div className="header-actions">
            <div className="location-wrap">
              <button
                className="location-button"
                type="button"
                aria-expanded={locationOpen}
                onClick={() => setLocationOpen((open) => !open)}
              >
                <MapPin size={18} />
                <span><small>Your location</small><strong>{deliveryLocation}</strong></span>
                <ChevronDown size={14} />
              </button>
              {locationOpen && (
                <div className="location-popover">
                  <button className="popover-close" type="button" aria-label="Close location" onClick={() => setLocationOpen(false)}><X size={16} /></button>
                  <span className="eyebrow">DELIVERY CHECK</span>
                  <h3>Where should we bring the good stuff?</h3>
                  <p>Enter your PIN code to check delivery availability.</p>
                  <form className="pincode-form" onSubmit={checkLocation}>
                    <MapPin size={17} />
                    <input
                      aria-label="Indian PIN code"
                      inputMode="numeric"
                      maxLength={6}
                      placeholder="6-digit PIN code"
                      value={pincode}
                      onChange={(event) => setPincode(event.target.value.replace(/\D/g, ""))}
                    />
                    <button type="submit">Check</button>
                  </form>
                  {locationMessage && <p className={locationMessage.startsWith("Great") ? "location-success" : "location-error"}>{locationMessage}</p>}
                  <small className="location-note">Delivery availability may vary by product and season.</small>
                </div>
              )}
            </div>
            <a className="account-link" href="#newsletter">Sign in</a>
            <button className="bag-button" type="button" onClick={() => setCartOpen(true)} aria-label={`Open basket, ${cartCount} items`}>
              <ShoppingBag size={20} />
              <span>Basket</span>
              <b>{cartCount}</b>
            </button>
          </div>
        </div>
        <nav className={`category-nav ${mobileMenuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <div className="page-shell nav-inner">
            <button className={!activeCategory ? "nav-active" : ""} type="button" onClick={() => selectCategory("")}>Shop all</button>
            {categories.slice(0, 5).map((category) => (
              <button
                className={activeCategory === category.name ? "nav-active" : ""}
                key={category.name}
                type="button"
                onClick={() => selectCategory(category.name)}
              >
                {category.name}
              </button>
            ))}
            <a href="#northeast">From the Northeast <ArrowUpRight size={13} /></a>
            <a className="mobile-sign-in" href="/login">Sign in / Register <ArrowUpRight size={13} /></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero page-shell">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-line" /> A MARKETPLACE WITH MEANING</span>
            <h1>Good things<br />grow <em>closer</em><br />to home.</h1>
            <p>Meet the makers, farmers and family kitchens behind India’s most loved regional flavours.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#categories">Explore the market <ArrowRight size={16} /></a>
              <a className="text-link" href="#our-story">Our story <ArrowDownRight size={16} /></a>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true">
                <span>R</span><span>M</span><span>A</span><span>+</span>
              </div>
              <p><strong>Made by real people.</strong><br />Loved in homes across India.</p>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo" role="img" aria-label="A colorful spread of fresh Indian ingredients and traditional dishes" />
            <div className="hero-stamp"><span>ROOTED IN</span><strong>India</strong><Leaf size={19} /></div>
            <div className="hero-note">
              <span className="note-icon"><Leaf size={17} /></span>
              <span><strong>From the hands that make it</strong><small>Every product has a story.</small></span>
              <ArrowUpRight size={17} />
            </div>
            <span className="hero-image-caption">A little taste of where it all begins — Assam, India</span>
          </div>
          <span className="hero-index">01 <i /> 04</span>
        </section>

        <div className="promise-strip page-shell">
          <div><span className="promise-icon"><Leaf size={17} /></span><span><strong>Rooted in India</strong><small>Know where it comes from</small></span></div>
          <div><span className="promise-icon"><Heart size={17} /></span><span><strong>Made with care</strong><small>By people who love what they do</small></span></div>
          <div><span className="promise-icon"><Truck size={18} /></span><span><strong>At your doorstep</strong><small>Freshness, delivered thoughtfully</small></span></div>
          <div className="promise-rating"><span className="rating-stars">★★★★★</span><span><strong>4.9 / 5</strong><small>From our happy customers</small></span></div>
        </div>

        <section className="section-block categories-section page-shell" id="categories">
          <div className="section-heading">
            <div><span className="eyebrow">A GOOD PLACE TO BEGIN</span><h2>Shop by <em>what you love.</em></h2></div>
            <a className="text-link" href="#best-sellers">View everything <ArrowRight size={15} /></a>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <button className="category-card" key={category.name} type="button" onClick={() => selectCategory(category.name)}>
                <span className="category-image" style={{ backgroundImage: `url("${category.image}")` }}>
                  <span className="category-index">0{index + 1}</span>
                  <span className="category-arrow"><ArrowUpRight size={17} /></span>
                </span>
                <span className="category-title">{category.name}</span>
                <span className="category-detail">{category.detail}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="section-block products-section" id="best-sellers">
          <div className="page-shell">
            <div className="section-heading">
              <div><span className="eyebrow">{activeCategory || (query ? "YOUR SEARCH, OUR FINDS" : "THE ONES YOU KEEP COMING BACK TO")}</span><h2>{activeCategory ? activeCategory : query ? "A few good finds." : <>A little bit of <em>everyone’s favourite.</em></>}</h2></div>
              <div className="product-controls">
                {(activeCategory || query) && <button className="reset-filter" type="button" onClick={() => { setActiveCategory(""); setQuery(""); }}>Clear filters <X size={14} /></button>}
                <button className="round-arrow" type="button" aria-label="Previous products"><ChevronLeft size={17} /></button>
                <button className="round-arrow" type="button" aria-label="Next products"><ChevronRight size={17} /></button>
              </div>
            </div>
            {matchingProducts.length > 0 ? (
              <div className="product-grid">
                {matchingProducts.slice(0, 4).map((product) => {
                  const discount = product.compareAt
                    ? Math.round((1 - product.price / product.compareAt) * 100)
                    : 0;
                  return (
                    <article className="product-card" key={product.id}>
                      <div className="product-image" style={{ backgroundImage: `url("${product.image}")` }}>
                        {product.badge && <span className="product-badge">{product.badge}</span>}
                        {discount > 0 && <span className="discount-badge">{discount}% off</span>}
                        <button
                          className={`favorite-button ${favorites.includes(product.id) ? "is-favorite" : ""}`}
                          type="button"
                          aria-label={favorites.includes(product.id) ? "Remove from wishlist" : "Add to wishlist"}
                          aria-pressed={favorites.includes(product.id)}
                          onClick={() => toggleFavorite(product.id)}
                        >
                          <Heart size={17} fill={favorites.includes(product.id) ? "currentColor" : "none"} />
                        </button>
                        <button className="quick-add" type="button" onClick={() => addToCart(product.id)}><Plus size={15} /> Quick add</button>
                      </div>
                      <div className="product-meta"><span>{product.category}</span><span><Star size={12} fill="currentColor" /> {product.rating} <small>({product.reviews})</small></span></div>
                      <h3>{product.name}</h3>
                      <p className="product-origin"><MapPin size={12} /> {product.origin} <span>·</span> {product.producer}</p>
                      <div className="product-price"><strong>{formatPrice(product.price)}</strong><span> / {product.unit}</span>{product.compareAt && <del>{formatPrice(product.compareAt)}</del>}</div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="empty-products">
                <span><Search size={22} /></span>
                <h3>No products found this time.</h3>
                <p>Try another search or browse everything in the market.</p>
                <button className="button button-dark" type="button" onClick={() => { setActiveCategory(""); setQuery(""); }}>See all products <ArrowRight size={16} /></button>
              </div>
            )}
          </div>
        </section>

        <section className="fresh-section page-shell" id="fresh-produce">
          <div className="fresh-heading">
            <span className="eyebrow">FRESH FROM THE FIELD</span>
            <h2>Picked with the<br />season, <em>not a schedule.</em></h2>
            <p>Good produce has a rhythm of its own. Find what’s growing near you, picked at just the right time.</p>
            <a className="text-link" href="#best-sellers">See today’s harvest <ArrowRight size={15} /></a>
          </div>
          <button className="fresh-tile fruit-tile" type="button" onClick={() => selectCategory("Fresh fruits")}>
            <span className="fresh-tile-photo" role="img" aria-label="Fresh Indian fruit picked in season" />
            <span className="fresh-tile-label"><span><small>ORCHARD TO HOME</small><strong>Fruit in its<br />sweet spot.</strong></span><span className="tile-arrow"><ArrowUpRight size={18} /></span></span>
          </button>
          <button className="fresh-tile veg-tile" type="button" onClick={() => selectCategory("Vegetables")}>
            <span className="fresh-tile-photo" role="img" aria-label="A basket of fresh leafy vegetables" />
            <span className="fresh-tile-label"><span><small>FROM NEARBY FARMS</small><strong>Greens with<br />good roots.</strong></span><span className="tile-arrow"><ArrowUpRight size={18} /></span></span>
          </button>
        </section>

        <section className="pickle-section page-shell" id="pickles">
          <div className="pickle-visual">
            <div className="pickle-photo" role="img" aria-label="A jar of traditional homemade Indian pickle" />
            <span className="pickle-note"><Sparkles size={14} /> A little tang, a lot of tradition</span>
          </div>
          <div className="pickle-copy">
            <span className="eyebrow">THE FAMILY RECIPE SHELF</span>
            <h2>Made slowly.<br />Shared <em>generously.</em></h2>
            <p>Every jar starts somewhere: a grandmother’s kitchen, a handwritten recipe, a season’s best produce. These are the flavours that make a meal feel like home.</p>
            <div className="pickle-list">
              {products.filter((product) => product.category === "Pickles & chutneys").map((product) => (
                <div className="pickle-product" key={product.id}>
                  <span className="pickle-product-image" style={{ backgroundImage: `url("${product.image}")` }} />
                  <span className="pickle-product-copy"><strong>{product.name}</strong><small>{product.origin} · {product.unit}</small></span>
                  <strong className="pickle-price">{formatPrice(product.price)}</strong>
                  <button type="button" aria-label={`Add ${product.name} to basket`} onClick={() => addToCart(product.id)}><Plus size={16} /></button>
                </div>
              ))}
            </div>
            <button className="text-link" type="button" onClick={() => selectCategory("Pickles & chutneys")}>Explore all pickles <ArrowRight size={15} /></button>
          </div>
        </section>

        <section className="seasonal-section page-shell" id="seasonal">
          <div className="seasonal-image" role="img" aria-label="Freshly harvested seasonal mangoes" />
          <div className="seasonal-content">
            <span className="eyebrow"><span className="eyebrow-line" /> HERE FOR A GOOD TIME</span>
            <h2>Some things<br />are worth <em>waiting for.</em></h2>
            <p>Sun-ripened Kesar mangoes, picked in season and sent straight from the orchard. A short, sweet window — just like it should be.</p>
            <div className="seasonal-details"><span><strong>From Gir, Gujarat</strong><small>Patel family orchard</small></span><span><strong>In season now</strong><small>Limited harvest</small></span></div>
            <button className="button button-dark" type="button" onClick={() => addToCart("seasonal-mango")}>Shop seasonal picks <ArrowRight size={16} /></button>
          </div>
          <div className="seasonal-label">SEASONAL<br />BY NATURE</div>
        </section>

        <section className="northeast-section" id="northeast">
          <div className="page-shell northeast-layout">
            <div className="northeast-copy">
              <span className="eyebrow">FROM OUR SIDE OF THE MAP</span>
              <h2>A world of flavour<br />in <em>the Northeast.</em></h2>
              <p>There’s more to the Northeast than meets the eye. Discover heirloom ingredients, age-old recipes, and the people keeping them alive.</p>
              <a className="button button-light" href="#best-sellers" onClick={() => setActiveCategory("")}>Meet our makers <ArrowRight size={16} /></a>
              <div className="northeast-footnote"><span>ASSAM · MEGHALAYA · NAGALAND · MANIPUR</span><span>25° N, 93° E</span></div>
            </div>
            <div className="northeast-collage">
              <div className="northeast-main-photo" role="img" aria-label="Traditional food and produce from Northeast India" />
              <div className="northeast-small-photo" role="img" aria-label="A jar of traditional homemade preserve" />
              <div className="maker-note"><span className="maker-avatar">BB</span><span><strong>Made by the Bora family</strong><small>Nagaon, Assam · Since 1987</small></span><ArrowUpRight size={16} /></div>
              <span className="collage-caption">A recipe passed down, and passed around.</span>
            </div>
          </div>
        </section>

        <section className="story-section page-shell" id="our-story">
          <div className="story-copy">
            <span className="eyebrow">DIRECT FROM THE PEOPLE WHO GROW IT</span>
            <h2>Meet the growers.<br />Taste the <em>difference.</em></h2>
            <p>We believe the best way to know your food is to know the people behind it. So we go to the source — meet the makers, learn the stories, and bring their work a little closer to your home.</p>
            <a className="text-link" href="#newsletter">A little more about us <ArrowRight size={15} /></a>
          </div>
          <div className="story-visual">
            <div className="story-photo" role="img" aria-label="A local farmer tending crops in the morning" />
            <div className="story-caption"><span className="story-caption-mark"><Leaf size={20} /></span><span><strong>A fairer way to the table.</strong><small>Good for the people who grow it, good for the people who eat it.</small></span></div>
          </div>
        </section>

        <section className="review-section">
          <div className="page-shell review-layout">
            <div className="review-aside"><span className="eyebrow">GOOD WORDS TRAVEL</span><div className="review-score">4.9<span>/5</span></div><div className="rating-stars">★★★★★</div><p>From people who found a little piece of home in their basket.</p><div className="review-nav"><button type="button" aria-label="Previous review"><ChevronLeft size={16} /></button><button type="button" aria-label="Next review"><ChevronRight size={16} /></button></div></div>
            <div className="review-quote"><span className="quote-mark">“</span><blockquote>It tastes just like the pickle my mother made back home in Jorhat. I didn’t expect to find it in Pune — and now I can’t keep the jar to myself.</blockquote><div className="review-author"><span className="review-avatar">AK</span><span><strong>Ananya K.</strong><small>Verified customer · Pune, Maharashtra</small></span><span className="review-product">On Grandma’s mango pickle</span></div></div>
            <div className="review-photo" role="img" aria-label="A customer enjoying a meal with traditional Indian pickle" />
          </div>
        </section>

        <section className="why-section page-shell">
          <div className="section-heading centered-heading"><div><span className="eyebrow">A FEW THINGS WE BELIEVE IN</span><h2>Good food. <em>Good people.</em></h2></div></div>
          <div className="why-grid">
            <div className="why-card"><span className="why-icon"><MapPin size={20} /></span><span className="why-number">01</span><h3>Know your somewhere</h3><p>Every product comes with its own sense of place — and we’re happy to tell you about it.</p></div>
            <div className="why-card"><span className="why-icon"><Heart size={20} /></span><span className="why-number">02</span><h3>People before products</h3><p>We work with real farmers, makers and small businesses, and celebrate the care they put in.</p></div>
            <div className="why-card"><span className="why-icon"><Leaf size={20} /></span><span className="why-number">03</span><h3>Here for the real thing</h3><p>Honest sourcing, familiar ingredients, and stories that don’t need dressing up.</p></div>
          </div>
        </section>

        <section className="newsletter-section page-shell" id="newsletter">
          <div className="newsletter-art"><div className="newsletter-sticker"><Leaf size={26} /><span>THE GOOD<br />THINGS LIST</span></div></div>
          <div className="newsletter-copy">
            <span className="eyebrow">A GOOD NOTE, NOW AND THEN</span>
            <h2>A little more<br />goodness in your <em>inbox.</em></h2>
            <p>Seasonal finds, maker stories and first dibs on the good stuff. Never the noisy stuff.</p>
            {subscribed ? (
              <div className="subscribe-success"><Check size={18} /><span><strong>You’re on the list.</strong> Look out for a little goodness soon.</span></div>
            ) : (
              <form className="newsletter-form" onSubmit={subscribe}>
                <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
                <input id="newsletter-email" type="email" placeholder="Your email address" required />
                <button type="submit" aria-label="Subscribe to newsletter"><ArrowRight size={18} /></button>
              </form>
            )}
            <small>By subscribing, you agree to receive the occasional note from Amar Pathar.</small>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell">
          <div className="footer-main">
            <div className="footer-brand-block">
              <a className="brand footer-brand" href="#" aria-label="Amar Pathar home"><span className="brand-mark"><Leaf size={22} /></span><span className="brand-wordmark">amar<span>pathar</span><small>FRESH FROM OUR ROOTS</small></span></a>
              <p>A little closer to home.<br />Authentic Indian products, from the people who make them.</p>
              <div className="social-links"><a href="#instagram" aria-label="Instagram">ig</a><a href="#facebook" aria-label="Facebook">f</a><a href="#youtube" aria-label="YouTube">yt</a></div>
            </div>
            <div className="footer-column"><strong>Explore</strong><a href="#categories">Shop all</a><a href="#best-sellers">Bestsellers</a><a href="#seasonal">Seasonal picks</a><a href="#northeast">From the Northeast</a></div>
            <div className="footer-column"><strong>Good to know</strong><a href="#our-story">Our story</a><a href="#our-story">How we source</a><a href="#newsletter">For farmers & makers</a><a href="#newsletter">FAQs</a></div>
            <div className="footer-column"><strong>Here to help</strong><a href="mailto:hello@amarpathar.in">Contact us</a><a href="#footer">Shipping & delivery</a><a href="#footer">Returns & refunds</a><a href="#footer">Privacy policy</a></div>
            <div className="footer-contact"><span className="eyebrow">A HUMAN, WHEN YOU NEED ONE</span><a href="mailto:hello@amarpathar.in">hello@amarpathar.in <ArrowUpRight size={14} /></a><small>Monday to Saturday, 10am–6pm IST</small></div>
          </div>
          <div className="footer-bottom" id="footer"><span>© 2026 Amar Pathar. Made with care, in India.</span><span>INR ₹ <i /> Proudly rooted in India <Leaf size={13} /></span></div>
        </div>
      </footer>

      {cartOpen && (
        <div className="drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
          <aside className="cart-drawer" aria-label="Shopping basket">
            <div className="drawer-header"><div><span className="eyebrow">YOUR LITTLE COLLECTION</span><h2>Your basket <span>({cartCount})</span></h2></div><button className="icon-button" type="button" aria-label="Close basket" onClick={() => setCartOpen(false)}><X size={20} /></button></div>
            {cartCount === 0 ? (
              <div className="cart-empty"><span className="empty-bag"><ShoppingBag size={24} /></span><h3>A good thing is missing.</h3><p>Your basket is waiting for something lovely.</p><button className="button button-dark" type="button" onClick={() => setCartOpen(false)}>Keep exploring <ArrowRight size={16} /></button></div>
            ) : (
              <>
                <div className="cart-items">
                  {products.filter((product) => cart[product.id]).map((product) => (
                    <div className="cart-item" key={product.id}>
                      <span className="cart-item-image" style={{ backgroundImage: `url("${product.image}")` }} />
                      <div className="cart-item-copy"><strong>{product.name}</strong><small>{product.unit} · {product.origin}</small><b>{formatPrice(product.price)}</b></div>
                      <div className="quantity-control"><button type="button" aria-label={`Remove one ${product.name}`} onClick={() => updateCart(product.id, -1)}><Minus size={13} /></button><span>{cart[product.id]}</span><button type="button" aria-label={`Add one ${product.name}`} onClick={() => updateCart(product.id, 1)}><Plus size={13} /></button></div>
                    </div>
                  ))}
                </div>
                <div className="cart-summary"><div><span>Subtotal</span><strong>{formatPrice(cartTotal)}</strong></div><small>Shipping and any applicable discounts are shown at checkout.</small><button className="button button-dark checkout-button" type="button" onClick={() => setCartOpen(false)}>Continue shopping <ArrowRight size={16} /></button><p><Truck size={15} /> Delivery availability depends on your PIN code.</p></div>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
