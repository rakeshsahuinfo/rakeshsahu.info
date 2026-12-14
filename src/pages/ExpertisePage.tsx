import { Network, Workflow, Cloud, Users, GraduationCap, BrainCircuit, Award, Building2, ArrowRight } from 'lucide-react';
import { metrics } from '../data/profile';

const areas = [
  {icon: Network, title: 'Enterprise & Solution Architecture', description: 'Designing scalable, maintainable enterprise solutions that connect business requirements with technology. My experience includes product architecture, configurable features and technical decision-making.', skills: ['Solution design', 'Enterprise SaaS', 'Architecture trade-offs']},
  {icon: Workflow, title: 'Enterprise Integration', description: 'Connecting applications and business processes through API-led connectivity, messaging and enterprise integration platforms.', skills: ['MuleSoft', 'TIBCO', 'Dell Boomi', 'REST / SOAP', 'Kafka', 'Messaging']},
  {icon: Cloud, title: 'Cloud & Modern Engineering', description: 'Working across cloud platforms, application engineering and delivery practices to support reliable enterprise solutions.', skills: ['Azure', 'AWS', 'Java', 'Spring Boot', 'SQL databases', 'Azure DevOps', 'Jenkins']},
  {icon: Users, title: 'Technology Leadership', description: 'Taking technical ownership, guiding engineering teams, coordinating with stakeholders and balancing architecture decisions with delivery and operational needs.', skills: ['Technical governance', 'Planning & estimation', 'Team development', 'Stakeholder engagement']},
  {icon: GraduationCap, title: 'Training & Mentoring', description: 'Helping people build technical confidence through classroom teaching, corporate training, mentoring and practical guidance. Teaching has been part of my journey since 2001.', skills: ['Java & full stack training', 'MuleSoft training', 'Technical interviews', 'Career guidance']},
];
const aiGroups = [
  {title: 'Everyday professional use', description: 'I actively use these tools and practices in my day-to-day professional work.', tools: ['ChatGPT', 'Copilot', 'Gemini', 'Claude', 'Prompt Engineering']},
  {title: 'Hands-on exploration', description: 'Tools I have experimented with directly as part of my ongoing learning.', tools: ['Google AI Studio', 'Stitch', 'Gamma']},
  {title: 'Foundational familiarity', description: 'Tools I am learning about and continuing to explore.', tools: ['NotebookLM', 'n8n', 'WhisperFlow', 'Napkin', 'Ideogram']},
];
const certifications = [
  'Microsoft Certified: Azure Solutions Architect Expert',
  'AWS Certified Solutions Architect – Associate',
  'MuleSoft Certified Developer Level 1 (Mule 4)',
  'TIBCO certifications — BusinessWorks, Messaging, Mashery and Cloud Integration',
  'Oracle certifications — Java and PL/SQL',
  'Scrum Foundation Professional Certificate',
];
const industries = [
  ['Financial services', 'Morgan Stanley · Kotak Mahindra'],
  ['Telecommunications', 'Vodafone Ireland'],
  ['Travel & leisure', 'Royal Caribbean'],
  ['Media & entertainment', 'NBCUniversal · DreamWorks · Telemundo'],
  ['Retail & commerce', 'FILA USA'],
  ['Mining & resources', 'Teck Resources'],
  ['Supply chain & logistics', 'Blue Yonder'],
];
function Tags({items}: {items: string[]}) {
  return <ul className="expertise-tags" aria-label="Selected areas">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
export function ExpertisePage() {
  return <section className="section subpage story-page expertise-page">
    <div className="eyebrow">MY EXPERTISE</div>
    <h1>Connecting technology, business and people.</h1>
    <p className="lead">I bring together architecture, engineering, leadership and teaching to turn complex technology into practical outcomes.</p>
    <p>My experience spans enterprise integration, cloud platforms and SaaS products, with a continuing focus on developing people and learning new technologies.</p>
    <div className="metrics">{metrics.map(([value,label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
    <div className="story-block">
      <div className="eyebrow">CORE CAPABILITIES</div><h2>Advise. Architect. Enable.</h2>
      <div className="cards about-cards expertise-grid">{areas.map(({icon: Icon,title,description,skills}) => <article className="panel expertise-card" key={title}><Icon size={26} color="var(--teal)" aria-hidden="true"/><h3>{title}</h3><p>{description}</p><Tags items={skills}/></article>)}</div>
    </div>
    <div className="story-block">
      <div className="eyebrow">CONTINUOUS LEARNING</div><h2 className="expertise-heading"><BrainCircuit aria-hidden="true"/> AI in Practice</h2>
      <p className="lead">Learning, applying and exploring.</p><p>I actively use generative AI in my professional work and have undergone prompt engineering training. My experience is evolving through practical usage and experimentation.</p>
      <div className="cards three">{aiGroups.map(group => <article className="panel expertise-card" key={group.title}><h3>{group.title}</h3><p>{group.description}</p><Tags items={group.tools}/></article>)}</div>
      <aside className="panel reflection"><h3>What I am exploring next</h3><p>AI agents and their potential applications in engineering and enterprise workflows.</p></aside>
    </div>
    <div className="story-block">
      <div className="eyebrow">PROFESSIONAL DEVELOPMENT</div><h2 className="expertise-heading"><Award aria-hidden="true"/> Professional certifications earned</h2>
      <p>Selected credentials from my professional journey. This list reflects certifications earned, rather than a claim of current validity.</p>
      <ul className="expertise-credentials">{certifications.map(cert => <li className="panel" key={cert}><Award size={20} color="var(--teal)" aria-hidden="true"/><span>{cert}</span></li>)}</ul>
    </div>
    <div className="story-block">
      <div className="eyebrow">CROSS-INDUSTRY EXPERIENCE</div><h2 className="expertise-heading"><Building2 aria-hidden="true"/> Technology across industries</h2>
      <p>Selected organisations and industry contexts from my career, including employment and client engagements. Each has contributed to my understanding of different business and technology needs.</p>
      <div className="cards about-cards">{industries.map(([industry,organisations]) => <article className="panel" key={industry}><h3>{industry}</h3><p>{organisations}</p></article>)}</div>
    </div>
    <div className="story-block"><h2>Let's exchange ideas.</h2><p>I welcome conversations about architecture, technology leadership, learning and future opportunities.</p><div className="actions"><a className="button primary" href="#/contact">Connect With Me <ArrowRight size={18} aria-hidden="true"/></a><a className="button" href="#/journey">Explore My Journey</a></div></div>
  </section>;
}
