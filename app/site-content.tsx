'use client';

import { FormEvent, useRef, useState } from 'react';

type GalleryImage = { source: string; alt: string; className: string; width: number; height: number };

const imagePath = (name: string) => `/images/${encodeURIComponent(name)}`;

const galleryImages: GalleryImage[] = [
  { source: imagePath('WhatsApp Image 2026-09-11 at 12.46.59(1).jpeg'), alt: 'Large rough amazonite pieces shown at hand scale', className: 'photo-a', width: 1282, height: 1599 },
  { source: imagePath('WhatsApp Image 2026-09-11 at 12.46.59(2).jpeg'), alt: 'Natural rough amazonite pieces with blue-green colour variation', className: 'photo-b', width: 1600, height: 1507 },
  { source: imagePath('WhatsApp Image 2026-09-11 at 12.46.59(3).jpeg'), alt: 'Close photograph showing rough texture of amazonite', className: 'photo-c', width: 1282, height: 1599 },
  { source: imagePath('WhatsApp Image 2026-09-11 at 12.46.59(4).jpeg'), alt: 'Rough blue amazonite pieces photographed in daylight', className: 'photo-d', width: 1600, height: 1600 },
  { source: imagePath('WhatsApp Image 2026-09-11 at 12.46.59(7).jpeg'), alt: 'Grouped rough amazonite pieces with naturally irregular shape', className: 'photo-e', width: 1600, height: 1600 },
];

export function SiteContent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [formMessage, setFormMessage] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openLightbox = (image: GalleryImage) => {
    setSelectedImage(image);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setSelectedImage(null);
  };

  const handleEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setFormMessage('Recipient email is not configured yet. Add the company email or form service before publishing.');
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Blue Amazonite Peru, home"><span>Blue Amazonite</span><small>Peru</small></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen((open) => !open)}>
          <span className="sr-only">Open navigation</span><i></i><i></i>
        </button>
        <nav id="site-nav" className={`site-nav${menuOpen ? ' open' : ''}`} aria-label="Primary navigation">
          <a href="#material" onClick={() => setMenuOpen(false)}>Material</a><a href="#origin" onClick={() => setMenuOpen(false)}>Origin</a><a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a><a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Request a quote <span>↗</span></a>
        </nav>
      </header>
      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy"><p className="eyebrow">Peru · Commercial supply</p><h1 id="hero-title">Natural amazonite,<br /><em>shown as it is.</em></h1><p className="hero-intro">Blue Amazonite Peru supplies natural Peruvian amazonite in rough / unpolished form for international wholesale and commercial enquiries.</p><a className="button button-dark" href="#contact">Request a quote <span>↘</span></a></div>
          <figure className="hero-image evidence-image"><img src={imagePath('WhatsApp Image 2026-09-11 at 12.46.59.jpeg')} width="1600" height="1507" alt="Close view of natural rough blue amazonite pieces" fetchPriority="high" /><figcaption><span>Material view</span><span>Unpolished</span></figcaption></figure>
          <p className="hero-note">A direct presentation of the material—its colour, texture and naturally irregular forms.</p>
        </section>
        <section className="material section" id="material" aria-labelledby="material-title">
          <div className="section-label"><span>01</span><p>Material</p></div><div className="material-layout"><div className="material-heading"><h2 id="material-title">Peruvian amazonite<br />in its <em>rough state.</em></h2><p>Each piece retains the variations of a natural, unpolished material. We make the material visible first, so buyers can begin from a clear view of what is being discussed.</p></div><dl className="material-facts"><div><dt>Material</dt><dd>Natural amazonite</dd></div><div><dt>Origin</dt><dd>Peru</dd></div><div><dt>Condition</dt><dd>Rough / unpolished</dd></div><div><dt>Commercial details</dt><dd>Available on request</dd></div></dl></div>
          <figure className="wide-image evidence-image"><img src={imagePath('WhatsApp Image 2026-09-11 at 12.46.59(6).jpeg')} width="1600" height="1600" alt="Natural rough amazonite arranged in groups to show variation in size and form" loading="lazy" /><figcaption><span>Real material photograph</span><span>Colour and size variation visible</span></figcaption></figure>
        </section>
        <section className="origin section" id="origin" aria-labelledby="origin-title">
          <div className="section-label"><span>02</span><p>Origin</p></div><div className="origin-grid"><div className="origin-copy"><h2 id="origin-title">From Peru,<br />presented with <em>clarity.</em></h2><p>Our focus is simple: make it easy to assess Peruvian rough amazonite and start a well-informed commercial discussion.</p><p className="quiet-copy">Further provenance and sourcing details can be shared directly as part of an enquiry.</p></div><div className="origin-mark" aria-label="Peru"><span>PERU</span><i></i><i></i><i></i></div><figure className="origin-image evidence-image"><img src={imagePath('WhatsApp Image 2026-09-11 at 12.46.59(5).jpeg')} width="1156" height="1600" alt="Vertical photograph of rough blue amazonite pieces in natural variation" loading="lazy" /></figure></div>
        </section>
        <section className="gallery section" id="gallery" aria-labelledby="gallery-title">
          <div className="gallery-intro"><div className="section-label"><span>03</span><p>Gallery</p></div><h2 id="gallery-title">Look closely.<br /><em>This is the material.</em></h2><p>Photographs are part of the conversation. Ask for additional current photographs or videos when discussing a specific requirement.</p></div>
          <div className="photo-grid">{galleryImages.map((image) => <button key={image.source} className={`photo ${image.className}`} type="button" onClick={() => openLightbox(image)}><img src={image.source} width={image.width} height={image.height} alt={image.alt} loading="lazy" /><span>View</span></button>)}</div>
        </section>
        <section className="enquiry section" id="contact" aria-labelledby="contact-title">
          <div className="section-label"><span>04</span><p>Commercial enquiries</p></div><div className="enquiry-layout"><div><h2 id="contact-title">Start with<br />the <em>material.</em></h2><p>Tell us what you need to evaluate. We can discuss availability, quantities, price, material specifications, current photographs or video, and logistics.</p><p className="contact-placeholder">For direct commercial enquiries:<br /><a className="contact-whatsapp" href="https://wa.me/56928260797" target="_blank" rel="noreferrer" aria-label="Contact Blue Amazonite Peru on WhatsApp at +56 9 2826 0797">WhatsApp +56 9 2826 0797 <span aria-hidden="true">↗</span></a></p></div>
          <form className="enquiry-form" onSubmit={handleEnquiry} noValidate><div className="form-row"><label htmlFor="name">Name <b>*</b></label><input id="name" name="name" autoComplete="name" required /></div><div className="form-row"><label htmlFor="email">Business email <b>*</b></label><input id="email" name="email" type="email" autoComplete="email" required /></div><div className="form-row"><label htmlFor="company">Company</label><input id="company" name="company" autoComplete="organization" /></div><div className="form-row"><label htmlFor="interest">I would like to discuss <b>*</b></label><select id="interest" name="interest" required defaultValue=""><option value="">Select an option</option><option>Availability & quantity</option><option>Price / quote</option><option>Photos or video</option><option>Specifications</option><option>Logistics & transport</option></select></div><div className="form-row full"><label htmlFor="message">Your enquiry <b>*</b></label><textarea id="message" name="message" rows={4} required placeholder="Quantity, intended use, destination, or any material requirements."></textarea></div><button className="button button-dark form-submit" type="submit">Prepare enquiry <span>↗</span></button><p className="form-status" aria-live="polite">{formMessage}</p></form></div>
        </section>
      </main>
      <footer className="site-footer"><a className="wordmark" href="#top"><span>Blue Amazonite</span><small>Peru</small></a><p>Natural rough amazonite from Peru.<br />For wholesale and commercial enquiries.</p><p className="footer-note">© {new Date().getFullYear()} Blue Amazonite Peru</p></footer>
      <dialog ref={dialogRef} className="lightbox" aria-label="Expanded gallery image" onClick={(event) => { if (event.target === event.currentTarget) closeLightbox(); }}><button className="lightbox-close" type="button" aria-label="Close image" onClick={closeLightbox}>×</button>{selectedImage && <img src={selectedImage.source} alt={selectedImage.alt} />}</dialog>
    </>
  );
}
