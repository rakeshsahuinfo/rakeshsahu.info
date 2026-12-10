import { ArrowRight, Compass, Network, Users, Music, Mountain, HeartHandshake } from 'lucide-react';
import {profile, metrics, timeline, capabilities} from '../data/profile';
export function HomePage(){return <>
<section className="section hero">
  <div className="hero-layout">
    <div className="hero-content">
<div className="eyebrow">HELLO, I'M</div><h1>{profile.name}</h1><p className="headline">{profile.headline}</p><h2 className="hero-message">Building solutions.<br/><span>Developing people.</span></h2><p className="lead">I help businesses design scalable technology solutions and turn complex technology into practical outcomes.</p><p>My journey from teaching and entrepreneurship to enterprise architecture and technology leadership has been driven by curiosity, continuous learning and a passion for helping people grow.</p><div className="actions"><a className="button primary" href="#/journey">Explore My Journey <ArrowRight size={18}/></a><a className="button" href="#/contact/work-with-me">Work With Me</a></div>
</div>
    <div className="hero-portrait">
    <img
        src={`${import.meta.env.BASE_URL}images/professional/portrait.jpg`}
        alt="Professional portrait of Rakesh Kumar Sahu"
        loading="eager"
        fetchPriority="high"
    />
</div>
  </div>
</section>
<section className="section"><div className="eyebrow">WHAT I DO</div><h2>Advise. Architect. Enable.</h2><div className="cards three">{([[Compass,'Advise','Help teams and stakeholders understand technology choices, evaluate trade-offs and make informed decisions.'],[Network,'Architect','Design scalable, maintainable enterprise solutions that connect business requirements with technology.'],[Users,'Enable','Develop people through mentoring, technical guidance, knowledge sharing and collaborative leadership.']] as const).map(([Icon,title,description])=>{const Symbol=Icon as typeof Compass;return <article className="panel" key={String(title)}><Symbol className="accent"/><h3>{String(title)}</h3><p>{String(description)}</p></article>})}</div></section>
<section className="section"><div className="eyebrow">CAREER SNAPSHOT</div><h2>A journey built on learning and experience</h2><div className="metrics">{metrics.map(([n,t])=><div key={t}><strong>{n}</strong><span>{t}</span></div>)}</div><ol className="timeline">{timeline.map(([d,t])=><li key={d}><span>{d}</span><strong>{t}</strong></li>)}</ol><a className="text-link" href="#/journey">Explore my complete journey →</a></section>
<section className="section"><div className="eyebrow">WHAT I BRING</div><h2>Experience across technology, industries and people</h2><p>My experience spans enterprise integration, solution architecture, cloud-based platforms, SaaS products and engineering leadership. Working across different industries has taught me to look beyond individual technologies and understand the business problems they are meant to solve.</p><div className="capabilities">{capabilities.map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div><a className="text-link" href="#/expertise">Explore My Expertise →</a></section>
<section className="section"><div className="eyebrow">BEYOND TECHNOLOGY</div><h2>There is more to life than technology.</h2><p>Music, travel, teaching and giving back to society have always been important parts of my life. They keep me curious, grounded and connected to the world beyond my profession.</p><p>I believe that the experiences we have outside work and the positive difference we make in the lives of others are equally important in shaping who we become.</p><div className="cards three"><article className="panel"><Music className="accent"/><h3>Music & Creativity</h3><p>Finding joy in music, singing and creative expression.</p></article><article className="panel"><Mountain className="accent"/><h3>Travel & Exploration</h3><p>Discovering new places, cultures and perspectives.</p></article><article className="panel"><HeartHandshake className="gold"/><h3>Social Responsibility & Giving Back</h3><p>Contributing to society through volunteering, education, community engagement and social initiatives since 2001.</p></article></div><a className="text-link" href="#/about">Get to Know Me →</a></section>
<section className="section"><div className="eyebrow">LET'S CONNECT</div><h2>Good conversations often lead to meaningful opportunities.</h2><p>I enjoy connecting with people who are passionate about technology, leadership, architecture and learning. I am always interested in exchanging ideas, building professional relationships and exploring future opportunities.</p><div className="actions"><a className="button primary" href="#/contact/work-with-me">Work With Me</a><a className="button" href={profile.linkedin}>Connect on LinkedIn</a></div></section>
</>}
