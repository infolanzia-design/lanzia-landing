import { useEffect, useState } from 'react';

const ES = {
  badge: "Bilingüe · ES / EN",
  heroTitle: "Lanza tu idea en minutos con IA",
  heroSubtitle: "Crea páginas web, tiendas online o apps sin programar. Escribe lo que necesitas y LanzIA lo construye por ti en minutos. En español, con traducción automática a cualquier idioma.",
  ctaStart: "Empieza gratis",
  ctaHow: "Ver cómo funciona",
  howTitle: "Cómo funciona",
  how: [
    "Escribe qué necesitas → “Quiero una web para mi restaurante”",
    "La IA genera estructura, textos e imágenes",
    "Personaliza si quieres",
    "Publica y comparte tu enlace o dominio"
  ],
  benefitsTitle: "Beneficios clave",
  benefits: [
    "Sin código, sin complicaciones",
    "En tu idioma (ES/EN)",
    "Rápido: resultados en minutos",
    "Global: traduce tu sitio",
    "Profesional: diseños listos para publicar"
  ],
  pricingTitle: "Planes y precios",
  plans: [
    { name: "Gratis", amount: "$0", items: [
      "1 app o web básica generada",
      "Textos y diseño automáticos",
      "Cambio de idioma ES/EN"
    ]},
    { name: "Pro", amount: "$15/mes", items: [
      "Plantillas premium",
      "Exportar código",
      "Dominio propio",
      "Traducción automática",
      "Soporte IA por email"
    ]},
    { name: "Agencia / Partner", amount: "$49/mes", items: [
      "Múltiples proyectos",
      "API & webhooks",
      "Marca blanca",
      "Prioridad de soporte"
    ]},
  ],
  contactTitle: "Contáctanos",
  contactSubtitle: "¿Listo para lanzar? Escríbenos y te respondemos en 24 horas.",
  formName: "Nombre",
  formEmail: "Email",
  formMessage: "Mensaje",
  formSend: "Enviar",
  footer: "© 2025 Lanzia — Todos los derechos reservados"
};

const EN = {
  badge: "Bilingual · ES / EN",
  heroTitle: "Launch your idea in minutes with AI",
  heroSubtitle: "Create websites, online stores or apps without coding. Type what you need and LanzIA builds it for you in minutes. Spanish-first, with automatic translation to any language.",
  ctaStart: "Start free",
  ctaHow: "See how it works",
  howTitle: "How it works",
  how: [
    "Describe what you need → “I want a website for my restaurant”",
    "AI generates structure, copy and images",
    "Customize if you want",
    "Publish and share your link or domain"
  ],
  benefitsTitle: "Key benefits",
  benefits: [
    "No-code, no hassle",
    "In your language (ES/EN)",
    "Fast: results in minutes",
    "Global: translate your site",
    "Professional: ready-to-publish designs"
  ],
  pricingTitle: "Pricing",
  plans: [
    { name: "Free", amount: "$0", items: [
      "1 basic app or website",
      "Automatic copy & design",
      "Language switch ES/EN"
    ]},
    { name: "Pro", amount: "$15/mo", items: [
      "Premium templates",
      "Export code",
      "Custom domain",
      "Auto translation",
      "AI support via email"
    ]},
    { name: "Agency / Partner", amount: "$49/mo", items: [
      "Multiple projects",
      "API & webhooks",
      "White‑label",
      "Priority support"
    ]},
  ],
  contactTitle: "Contact us",
  contactSubtitle: "Ready to launch? Write to us and we'll reply within 24 hours.",
  formName: "Name",
  formEmail: "Email",
  formMessage: "Message",
  formSend: "Send",
  footer: "© 2025 Lanzia — All rights reserved"
};

export default function Home() {
  const [lang, setLang] = useState('es');
  const t = lang === 'es' ? ES : EN;

  useEffect(() => {
    try {
      const nav = (navigator.language || navigator.userLanguage || 'es').toLowerCase();
      if (nav.startsWith('en')) setLang('en');
      else setLang('es');
    } catch (e) {
      setLang('es');
    }
  }, []);

  // Formspree action placeholder - replace with your form endpoint
  const FORMSPREE_ACTION = process.env.NEXT_PUBLIC_FORMSPREE_ACTION || '';

  const onSubmit = (e) => {
    if (!FORMSPREE_ACTION) {
      e.preventDefault();
      alert(lang === 'es' ?
        'Configura Formspree para activar el formulario. Lee el README.' :
        'Configure Formspree to activate the form. Read the README.'
      );
    }
  };

  return (
    <main className="container">
      <nav className="nav">
        <div className="logo">
          <img src="/logo.svg" alt="Lanzia logo" width="28" height="28" className="logo-mark" />
          <span>Lanzia</span>
          <span className="badge">· {t.badge}</span>
        </div>
        <div className="lang-switch" role="tablist" aria-label="Language switch">
          <button className={lang==='es' ? 'active' : ''} onClick={()=>setLang('es')}>ES</button>
          <button className={lang==='en' ? 'active' : ''} onClick={()=>setLang('en')}>EN</button>
        </div>
      </nav>

      <header className="hero section">
        <h1>{t.heroTitle} 🚀</h1>
        <p>{t.heroSubtitle}</p>
        <div className="cta-row">
          <a href="#contact"><button className="btn">{t.ctaStart}</button></a>
          <a href="#how"><button className="btn secondary">{t.ctaHow}</button></a>
        </div>
      </header>

      <section id="how" className="section">
        <h2>{t.howTitle}</h2>
        <div className="cards">
          {t.how.map((item, i)=> (
            <div key={i} className="card"><h3>{i+1}️⃣</h3><p>{item}</p></div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{t.benefitsTitle}</h2>
        <div className="cards">
          {t.benefits.map((item, i)=> (
            <div key={i} className="card"><h3>✓</h3><p>{item}</p></div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{t.pricingTitle}</h2>
        <div className="pricing">
          {t.plans.map((plan, i)=> (
            <div key={i} className="price">
              <h4>{plan.name}</h4>
              <div className="amount">{plan.amount}</div>
              <ul>
                {plan.items.map((it, j)=> (<li key={j}>{it}</li>))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <h2>{t.contactTitle}</h2>
        <p>{t.contactSubtitle}</p>
        <form method="POST" action={FORMSPREE_ACTION} onSubmit={onSubmit}>
          <div style={{display:'grid', gap: '10px', maxWidth: 520}}>
            <input name="name" type="text" placeholder={t.formName} required
                   style={{padding:'12px', borderRadius:12, border:'1px solid rgba(255,255,255,.12)', background:'#0f0f1a', color:'#fff'}} />
            <input name="email" type="email" placeholder={t.formEmail} required
                   style={{padding:'12px', borderRadius:12, border:'1px solid rgba(255,255,255,.12)', background:'#0f0f1a', color:'#fff'}} />
            <textarea name="message" placeholder={t.formMessage} rows={5} required
                   style={{padding:'12px', borderRadius:12, border:'1px solid rgba(255,255,255,.12)', background:'#0f0f1a', color:'#fff'}} />
            <button className="btn" type="submit">{t.formSend}</button>
          </div>
        </form>
      </section>

      <footer className="footer">
        <span>{t.footer}</span>
        <span>Contact: <a href="mailto:infolanzia@gmail.com">infolanzia@gmail.com</a></span>
      </footer>
    </main>
  )
}
