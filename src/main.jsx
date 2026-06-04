import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Mail, Phone, Send, X, Camera, ArrowRight } from 'lucide-react';
import { photos } from './photos.js';
import './styles.css';

const categories = ['Tout', 'Portraits', 'Lumières & nuit', 'Nature', 'Matières & objets'];

function App() {
  const [active, setActive] = useState('Tout');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => active === 'Tout' ? photos : photos.filter(p => p.category === active), [active]);

  return (
    <main>
      <nav className="nav">
        <a href="#top" className="brand">Jennifer Simon Alexandre</a>
        <div>
          <a href="#portfolio">Portfolio</a>
          <a href="#about">À propos</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header id="top" className="hero">
        <div className="heroText">
          <span className="eyebrow"><Camera size={16}/> Portfolio photographie</span>
          <h1>Jennifer Simon Alexandre</h1>
          <p>
            J’explore la lumière, les matières et les atmosphères à travers le portrait, la nature, les objets et la photographie de nuit. Mon objectif est de développer une pratique visuelle soignée, sensible et professionnelle.
          </p>
          <div className="heroActions">
            <a className="primaryBtn" href="#portfolio">Découvrir mon travail <ArrowRight size={18}/></a>
            <a className="secondaryBtn" href="#contact">Me contacter</a>
          </div>
        </div>
        <div className="heroCard">
          <img src="/photos/portrait-jennifer.jpg" alt="Jennifer Simon Alexandre avec son appareil photo" />
          <div>
            <strong>Jennifer Simon Alexandre</strong>
            <span>Photographie • lumière • objets • nature</span>
          </div>
        </div>
      </header>

      <section id="portfolio" className="section">
        <div className="sectionHead">
          <span className="sectionKicker">Portfolio</span>
          <h2>Sélection photographique</h2>
          <p>Une première sélection construite autour de la lumière, des formes, des ambiances et de la mise en valeur des sujets.</p>
        </div>
        <div className="filters">
          {categories.map(cat => <button key={cat} className={active === cat ? 'active' : ''} onClick={() => setActive(cat)}>{cat}</button>)}
        </div>
        <div className="gallery">
          {filtered.map((photo, index) => (
            <button className="tile" key={photo.src} onClick={() => setSelected(photo)} style={{ animationDelay: `${index * 35}ms` }}>
              <img src={photo.thumb} alt={photo.title} loading="lazy" />
              <span><small>{photo.category}</small>{photo.title}</span>
            </button>
          ))}
        </div>
      </section>

      <section id="about" className="section aboutGrid">
        <div>
          <span className="sectionKicker">À propos</span>
          <h2>À propos de mon parcours</h2>
        </div>
        <div className="aboutText">
          <p>
            Diplômée initialement dans le domaine de la qualité agroalimentaire, j’ai choisi en 2025 de reprendre mes études afin de me consacrer à la photographie.
          </p>
          <p>
            Aujourd’hui en formation, je développe progressivement mes compétences techniques et artistiques à travers différents exercices de prise de vue : portrait, lumière, nature, architecture, objets et détails.
          </p>
          <p>
            J’ai un intérêt particulier pour la photographie de produit, le packshot, la photographie commerciale et le travail en studio. Je reste également ouverte à d’autres projets photographiques : reportage, événementiel, communication visuelle, portrait ou création de contenu.
          </p>
        </div>
      </section>

      <section className="stageBox">
        <span>Opportunités</span>
        <h2>Ouverte aux projets, stages et collaborations</h2>
        <p>
          Je souhaite continuer à progresser au contact de professionnels et participer à des projets concrets. Je suis ouverte aux stages, aux collaborations, aux shootings encadrés et aux opportunités autour de l’image, du studio, du produit ou de la communication visuelle.
        </p>
      </section>

      <section id="contact" className="section contactSection">
        <div className="sectionHead">
          <span className="sectionKicker">Contact</span>
          <h2>Envoyer un message</h2>
          <p>Pour une opportunité, un stage, une collaboration ou un échange autour de mon travail photographique.</p>
        </div>
        <form className="contactForm" action="https://formspree.io/f/mkoagbaj" method="POST">
          <input type="text" name="name" placeholder="Votre nom" required />
          <input type="email" name="email" placeholder="Votre adresse e-mail" required />
          <input type="text" name="subject" placeholder="Objet" />
          <textarea name="message" rows="6" placeholder="Votre message" required />
          <button type="submit"><Send size={18}/> Envoyer le message</button>
        </form>
        <div className="directContact">
          <a href="mailto:jennifersimonalexandre@gmail.com"><Mail size={18}/> jennifersimonalexandre@gmail.com</a>
          <a href="tel:+33659875253"><Phone size={18}/> 06 59 87 52 53</a>
        </div>
      </section>

      <footer>
        <strong>Jennifer Simon Alexandre</strong>
        <span>Portfolio Photographie © 2026</span>
      </footer>

      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <button className="close" aria-label="Fermer"><X/></button>
          <img src={selected.src} alt={selected.title} />
          <div className="caption"><small>{selected.category}</small><strong>{selected.title}</strong></div>
        </div>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
