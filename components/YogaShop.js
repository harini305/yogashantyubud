"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { colourHex, galleryImages, heroImages, products } from "../data/products";

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Tops", "Bottoms", "One-pieces"];
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function BagIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2" /></svg>;
}

function CloseIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>;
}

export default function YogaShop() {
  const root = useRef(null);
  const productDialog = useRef(null);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [colour, setColour] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [bag, setBag] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const [toast, setToast] = useState("");
  const [lightbox, setLightbox] = useState(null);
  const [loaded, setLoaded] = useState(false);

  const visibleProducts = useMemo(
    () => filter === "All" ? products : products.filter((product) => product.category === filter),
    [filter],
  );
  const itemCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const total = bag.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("yoga-shanty-bag") || "[]");
      if (Array.isArray(saved)) setBag(saved);
    } catch { /* Keep an empty bag when storage is unavailable. */ }
    setLoaded(true);
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("yoga-shanty-bag", JSON.stringify(bag));
  }, [bag, loaded]);

  useEffect(() => {
    const dialog = productDialog.current;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  useEffect(() => {
    document.body.style.overflow = bagOpen || menuOpen || lightbox !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [bagOpen, menuOpen, lightbox]);

  useEffect(() => {
    const footer = document.querySelector(".site-footer");
    const observer = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const close = (event) => {
      if (event.key === "Escape") {
        setBagOpen(false);
        setMenuOpen(false);
        setLightbox(null);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.fromTo(".hero-shutter", { clipPath: "inset(0 92% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.15, stagger: 0.08 });
      gsap.to(".hero-shutter img", {
        scale: 1.025, duration: 9, ease: "sine.inOut", yoyo: true, repeat: -1, force3D: true,
      });
      gsap.utils.toArray(".parallax-photo").forEach((image) => {
        gsap.fromTo(image, { yPercent: -4 }, {
          yPercent: 4, ease: "none",
          scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });
      gsap.utils.toArray(".product-image img, .gallery-grid img").forEach((image) => {
        gsap.from(image, {
          y: 24, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: image.parentElement, start: "top 92%", once: true },
        });
      });
      ScrollTrigger.create({
        trigger: ".gallery-panel", start: "top bottom", end: "bottom top",
        toggleClass: { targets: ".gallery-panel", className: "is-inview" },
      });
    });
    const failsafe = setTimeout(() => gsap.set("[data-reveal], .hero-title, .hero-intro > *, .hero-frame", { clearProps: "opacity,transform" }), 2000);
    return () => { clearTimeout(failsafe); media.revert(); };
  }, { scope: root });

  function openProduct(product) {
    setSelected(product);
    setColour(product.colours[0]);
    setSize(product.sizes[Math.min(1, product.sizes.length - 1)]);
    setQuantity(1);
  }

  function addToBag() {
    const key = `${selected.id}-${colour}-${size}`;
    setBag((current) => {
      const exists = current.find((item) => item.key === key);
      if (exists) return current.map((item) => item.key === key ? { ...item, quantity: item.quantity + quantity } : item);
      return [...current, { key, id: selected.id, name: selected.name, price: selected.price, image: selected.image, colour, size, quantity }];
    });
    setSelected(null);
    setToast(`${selected.name} added to your bag`);
  }

  function updateQuantity(key, delta) {
    setBag((current) => current
      .map((item) => item.key === key ? { ...item, quantity: item.quantity + delta } : item)
      .filter((item) => item.quantity > 0));
  }

  function orderMessage() {
    const lines = bag.map((item) => `${item.quantity} × ${item.name} — ${item.colour}, ${item.size} — ${money.format(item.price * item.quantity)}`);
    return `Hello Yoga Shanty, I would like to ask about this order:\n\n${lines.join("\n")}\n\nTotal: ${money.format(total)}\n\nPlease confirm availability and delivery.`;
  }

  function sendOrder(method) {
    const message = orderMessage();
    window.location.href = method === "whatsapp"
      ? `https://wa.me/6287864651816?text=${encodeURIComponent(message)}`
      : `mailto:andayaniyunik@gmail.com?subject=${encodeURIComponent("Yoga Shanty order enquiry")}&body=${encodeURIComponent(message)}`;
  }

  function sendContact(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Hello Yoga Shanty,\n\n${data.get("message")}\n\nFrom: ${data.get("name")}\nEmail: ${data.get("email")}`;
    window.location.href = `mailto:andayaniyunik@gmail.com?subject=${encodeURIComponent("Yoga Shanty store enquiry")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div ref={root}>
      <header className={`site-header ${atFooter ? "header-hidden" : ""}`}>
        <a className="brand" href="#top" aria-label="Yoga Shanty home">
          <img src="/images/logo-white.png" alt="Yoga Shanty" width="532" height="94" />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#shop">Shop</a><a href="#story">Our story</a><a href="#gallery">Gallery</a><a href="#visit">Visit</a>
        </nav>
        <div className="header-actions">
          <button className="bag-button" onClick={() => setBagOpen(true)} aria-label={`Open bag with ${itemCount} items`}>
            <BagIcon /><span>Bag</span><span className="bag-count">{itemCount}</span>
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen}>
            <span /><span />
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="top" aria-labelledby="hero-heading">
          <div className="hero-heading-row">
            <h1 className="hero-title" id="hero-heading">Yoga Shanty</h1>
            <div className="hero-intro">
              <p>Movement, designed in Ubud.</p>
              <a className="button button-gold" href="#shop">Shop the collection</a>
            </div>
          </div>
          <div className="hero-sheet" aria-label="Yoga Shanty collection">
            {heroImages.map((image, index) => (
              <button className="hero-frame hero-shutter" key={image} onClick={() => openProduct(products[index])} aria-label={`View ${products[index].name}`}>
                <img src={image} alt={products[index].name} width="480" height="600" fetchPriority={index < 4 ? "high" : "auto"} />
                <span>{products[index].name}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="shop-panel panel" id="shop" aria-labelledby="shop-heading">
          <div className="section-top" data-reveal>
            <div><h2 id="shop-heading">Find your movement.</h2><p>Real pieces, ready for the studio and the street.</p></div>
            <div className="filters" role="group" aria-label="Filter products">
              {categories.map((category) => <button key={category} className={filter === category ? "active" : ""} onClick={() => setFilter(category)} aria-pressed={filter === category}>{category}</button>)}
            </div>
          </div>
          <div className="product-grid" aria-live="polite" style={{ "--product-columns": Math.min(4, visibleProducts.length), "--product-rows": Math.ceil(Math.min(8, visibleProducts.length) / 4) }}>
            {visibleProducts.slice(0, 8).map((product) => (
              <article className="product-card" key={product.id}>
                <button className="product-image" onClick={() => openProduct(product)} aria-label={`Choose options for ${product.name}`}>
                  <img src={product.image} alt={product.name} width="480" height="600" loading="lazy" />
                  <span className="quick-view">Choose options</span>
                </button>
                <div className="product-info"><h3>{product.name}</h3><p>{money.format(product.price)}</p></div>
                <div className="mini-colours" aria-label={`${product.colours.length} colours available`}>
                  {product.colours.slice(0, 5).map((name) => <span key={name} style={{ background: colourHex[name] }} title={name} />)}
                  <span>{product.colours.length} colours</span>
                </div>
              </article>
            ))}
          </div>
          <p className="catalogue-note">Showing {Math.min(8, visibleProducts.length)} of {visibleProducts.length} selected pieces. Choose any piece for colour and size options.</p>
        </section>

        <section className="story-panel panel" id="story" aria-labelledby="story-heading">
          <div className="story-main">
            <div className="story-copy" data-reveal>
              <h2 id="story-heading">A painter’s eye for movement.</h2>
              <p>Yoga Shanty is designed by founder Kadek Yunik Andayani, a painter and fashion designer whose work follows the natural curve of the body.</p>
              <p>Premium and organic fabrics feel like a second skin, with support for yoga, gymnastics, sport and daily life in Bali.</p>
              <a className="text-link" href="#visit">Meet us in Ubud</a>
            </div>
            <div className="founder-frame">
              <img className="parallax-photo" src="/images/about-0.webp" alt="Kadek Yunik Andayani, founder and designer of Yoga Shanty" width="430" height="575" loading="lazy" />
              <p>Kadek Yunik Andayani<br /><span>Founder and designer</span></p>
            </div>
          </div>
          <div className="fabric-notes" data-reveal>
            <div><h3>Second-skin comfort</h3><p>Soft, breathable fabrics selected to support movement without getting in its way.</p></div>
            <div><h3>Made for your shape</h3><p>Considered cuts and support follow the body through practice and beyond.</p></div>
            <div className="colour-story"><h3>Colours from the collection</h3><div>{["Army", "Clay", "Indigo Blue", "Butter Yellow", "Coffee"].map((name) => <span key={name} style={{ background: colourHex[name] }} title={name} />)}</div></div>
          </div>
        </section>

        <section className="gallery-panel panel" id="gallery" aria-labelledby="gallery-heading">
          <div className="gallery-heading" data-reveal><h2 id="gallery-heading">The collection, up close.</h2><p>Studio staples in solid colours and expressive prints.</p></div>
          <div className="gallery-grid">
            {[galleryImages.slice(0, 6), galleryImages.slice(6)].map((row, rowIndex) => (
              <div className="gallery-row" key={rowIndex}>
                {[0, 1].map((copy) => (
                  <div className="gallery-set" key={copy} aria-hidden={copy === 1}>
                    {row.map((image, index) => {
                      const photoIndex = rowIndex * 6 + index;
                      return <button key={image} tabIndex={copy === 1 ? -1 : 0} onClick={() => setLightbox(photoIndex)} aria-label={`Open collection photo ${photoIndex + 1}`}>
                        <img src={image} alt={`Yoga Shanty collection look ${photoIndex + 1}`} width="320" height="400" loading="lazy" />
                      </button>;
                    })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="visit-panel" id="visit" aria-labelledby="visit-heading">
          <div className="visit-intro" data-reveal>
            <h2 id="visit-heading">Visit us in Ubud.</h2>
            <p>Visit the Yoga Shanty store or ask us about colours, sizing and availability.</p>
            <img src="/images/long-jumpsuit-gaury.webp" alt="Long Jumpsuit Gaury from Yoga Shanty" width="320" height="400" loading="lazy" />
          </div>
          <div className="store-details">
            <h3>Yoga Shanty Store</h3>
            <address>Jl. Hanoman No. 30, Padang Tegal<br />Ubud, Bali, Indonesia</address>
            <p>Every day, 9:30am–8:30pm<br />Bali time (GMT +8)</p>
            <a className="text-link" href="https://wa.me/6287864651816" target="_blank" rel="noreferrer">WhatsApp +62 87 864 651 816</a>
            <a className="text-link" href="mailto:andayaniyunik@gmail.com">andayaniyunik@gmail.com</a>
          </div>
          <form className="contact-form" onSubmit={sendContact}>
            <h3>Ask the store</h3>
            <label>Name<input name="name" autoComplete="name" required placeholder="Your name" /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
            <label>Message<textarea name="message" required rows="3" placeholder="What can we help you find?" /></label>
            <button className="button button-gold" type="submit">Compose email</button>
            <p>This opens your email app; no message is sent automatically.</p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#top" className="footer-brand">Yoga Shanty Ubud</a>
        <nav aria-label="Footer navigation"><a href="#shop">Shop</a><a href="#story">Story</a><a href="#visit">Contact</a></nav>
        <p>© 2026 Yoga Shanty Ubud</p>
      </footer>

      <dialog className="product-dialog" ref={productDialog} onClose={() => setSelected(null)} onClick={(event) => { if (event.target === productDialog.current) setSelected(null); }}>
        {selected && <div className="product-modal">
          <button className="icon-button modal-close" onClick={() => setSelected(null)} aria-label="Close product options"><CloseIcon /></button>
          <div className="modal-image"><img src={selected.image} alt={selected.name} width="600" height="750" /></div>
          <div className="modal-content">
            <h2>{selected.name}</h2><p className="modal-price">{money.format(selected.price)}</p><p>{selected.description}</p>
            <fieldset><legend>Colour <strong>{colour}</strong></legend><div className="colour-options">
              {selected.colours.map((name) => <button type="button" key={name} className={colour === name ? "selected" : ""} onClick={() => setColour(name)} aria-label={name} aria-pressed={colour === name} title={name}><span style={{ background: colourHex[name] }} /></button>)}
            </div></fieldset>
            <fieldset><legend>Size <strong>{size}</strong></legend><div className="size-options">
              {selected.sizes.map((option) => <button type="button" key={option} className={size === option ? "selected" : ""} onClick={() => setSize(option)} aria-pressed={size === option}>{option}</button>)}
            </div></fieldset>
            <div className="add-row"><div className="quantity"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">−</button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity">+</button></div><button className="button button-dark" onClick={addToBag}>Add to bag · {money.format(selected.price * quantity)}</button></div>
            <p className="modal-note">Your bag creates an order enquiry. Availability and delivery are confirmed by the store.</p>
          </div>
        </div>}
      </dialog>

      {(bagOpen || menuOpen) && <div className="drawer-backdrop visible" onClick={() => { setBagOpen(false); setMenuOpen(false); }} />}
      <aside className={`bag-drawer ${bagOpen ? "open" : ""}`} aria-hidden={!bagOpen} aria-label="Shopping bag">
        <div className="drawer-head"><h2>Your bag <span>{itemCount}</span></h2><button className="icon-button" onClick={() => setBagOpen(false)} aria-label="Close bag"><CloseIcon /></button></div>
        <div className="bag-items">
          {bag.length === 0 ? <div className="empty-bag"><BagIcon /><h3>Room to move.</h3><p>Your bag is empty. Find a piece and make it yours.</p><button className="button button-dark" onClick={() => setBagOpen(false)}>Explore the collection</button></div> : bag.map((item) => (
            <article className="bag-item" key={item.key}><img src={item.image} alt="" width="88" height="110" /><div><h3>{item.name}</h3><p>{item.colour} · {item.size}</p><p>{money.format(item.price)}</p><div className="quantity"><button onClick={() => updateQuantity(item.key, -1)} aria-label={`Remove one ${item.name}`}>−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.key, 1)} aria-label={`Add one ${item.name}`}>+</button></div></div></article>
          ))}
        </div>
        {bag.length > 0 && <div className="bag-summary"><div><span>Order total</span><strong>{money.format(total)}</strong></div><p>No payment is taken here. Send your bag to confirm availability and delivery.</p><button className="button button-gold" onClick={() => sendOrder("whatsapp")}>Enquire on WhatsApp</button><button className="button button-outline-dark" onClick={() => sendOrder("email")}>Send by email</button></div>}
      </aside>

      <aside className={`mobile-menu ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <div className="drawer-head"><img src="/images/logo-black.png" alt="Yoga Shanty" width="200" height="35" /><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><CloseIcon /></button></div>
        <nav aria-label="Mobile navigation">{[["Shop", "#shop"], ["Our story", "#story"], ["Gallery", "#gallery"], ["Visit", "#visit"]].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
        <p>Jl. Hanoman No. 30, Ubud<br />Open every day, 9:30am–8:30pm</p>
      </aside>

      {lightbox !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Collection photo"><button className="icon-button" onClick={() => setLightbox(null)} aria-label="Close photo"><CloseIcon /></button><img src={galleryImages[lightbox]} alt={`Yoga Shanty collection look ${lightbox + 1}`} /><div className="lightbox-dots">{galleryImages.map((image, index) => <button key={image} className={index === lightbox ? "active" : ""} onClick={() => setLightbox(index)} aria-label={`Show photo ${index + 1}`} />)}</div></div>}
      <div className={`toast ${toast ? "show" : ""}`} role="status">{toast}<button onClick={() => { setToast(""); setBagOpen(true); }}>View bag</button></div>
    </div>
  );
}
