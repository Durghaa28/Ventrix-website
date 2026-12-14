import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ContactForm from '../components/ContactForm.jsx';
import WaitlistForm from '../components/WaitlistForm.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import Icon from '../components/Icon.jsx';
import { whyChoose } from '../data/content.js';
import { getData, getSiteContent } from '../utils/storage.js';
import { setPageMeta } from '../utils/seo.js';
import { COMPANY, getWhatsAppLink } from '../config.js';
import '../styles/home.css';

function Home() {
  const [products] = useState(() => getData('portfolio'));
  const [siteContent] = useState(() => getSiteContent()); 

  useEffect(() => {
    setPageMeta(
      'Ventrix Technologies | Powering the Future of Digital Innovation',
      'Ventrix Technologies builds AI-powered platforms, SaaS products and digital solutions from Hyderabad, India.'
    );
  }, []);

  const highlights = [
    { id: 'h1', value: COMPANY.founded, label: 'Year established' },
    { id: 'h2', value: 'Hyderabad', label: 'Headquarters, India' },
    { id: 'h3', value: products.length, label: 'Products in our portfolio' },
    { id: 'h4', value: '24 hrs', label: 'Enquiry reply target (business hours)' },
  ];

  return (
    <>
      <Hero title={siteContent.heroTitle} subtitle={siteContent.heroSubtitle} />

      {/* Company introduction and value proposition */}
      <section className="section">
        <div className="container intro-grid">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About Ventrix"
              title="Engineering the digital future"
              subtitle="Ventrix Technologies is a software company based in Hyderabad, India. We design and build digital products and business solutions that help companies grow at the speed of innovation."
            />
            <p className="intro-text">
              From AI-powered platforms to cloud-ready SaaS systems, our teams combine startup agility with careful
              engineering to deliver solutions that matter.
            </p>
            <Link to="/about" className="btn btn-outline">Learn more about us</Link>
          </div>

          <ul className="highlight-grid" aria-label="Company highlights">
            {highlights.map((item) => (
              <li key={item.id} className="highlight-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured products */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Our Products"
            title="Built for scale"
            subtitle="Platforms and products from the Ventrix portfolio."
          />
          <div className="card-grid card-grid-4 product-grid">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="section-action">
            <Link to="/products" className="btn btn-outline">View all products</Link>
          </div>
        </div>
      </section>

      {/* Why choose Ventrix */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="The Ventrix advantage"
            subtitle="What you can expect when you build with us."
          />
          <div className="card-grid card-grid-3">
            {whyChoose.map((item) => (
              <div className="feature-card" key={item.id}>
                <span className="icon-box"><Icon name={item.icon} /></span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to build something great?"
        text="Tell us about your idea and the Ventrix team will help you shape it into a working product."
        buttonLabel="Start Your Project"
        buttonLink="/contact"
      />

      {/* Waitlist sign-up (with consent) */}
      <section className="section section-tight">
        <div className="container waitlist-grid">
          <div>
            <SectionHeading align="left" eyebrow="Early Access" title="Join the waitlist" subtitle="Be first to access our upcoming AI products and exclusive enterprise features." />
          </div>
          <WaitlistForm />
        </div>
      </section>

      {/* Careers teaser */}
      <section className="section section-tight">
        <div className="container">
          <div className="careers-teaser">
            <div>
              <h2>Join the mission</h2>
              <p>We are looking for builders, designers and engineers who want to do their best work.</p>
            </div>
            <Link to="/careers" className="btn btn-outline">See open positions</Link>
          </div>
        </div>
      </section>

      {/* Contact / enquiry */}
      <section className="section section-alt" id="enquiry">
        <div className="container contact-grid">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Get In Touch"
              title="Start your project"
              subtitle="Have an idea? Send us an enquiry and we will get back to you."
            />
            <ul className="contact-list">
              <li><Icon name="mail" /> <a href={`mailto:${siteContent.contactEmail}`}>{siteContent.contactEmail}</a></li>
              <li><Icon name="message" /> <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">{COMPANY.phoneDisplay} (WhatsApp)</a></li>
              <li><Icon name="pin" /> {siteContent.location}</li>
            </ul>
          </div>
          <ContactForm title="Send an enquiry" />
        </div>
      </section>
    </>
  );
}

export default Home;
