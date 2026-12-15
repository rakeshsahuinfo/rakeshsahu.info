import {Mail, Linkedin, Github, ArrowUpRight} from 'lucide-react';
import {profile} from '../data/profile';
const interests=['Technology & Architecture','Leadership','Mentoring','Knowledge Sharing','AI & Innovation','Professional Networking','Continuous Learning'];
const channels=[{icon:Mail,title:'Email',description:profile.email,href:'mailto:'+profile.email},{icon:Linkedin,title:'LinkedIn',description:'Connect professionally',href:profile.linkedin},{icon:Github,title:'GitHub',description:'Explore my technical interests',href:profile.github}];
export function ContactPage(){
  return <section className="section subpage story-page contact-page">
    <div className="eyebrow">LET'S CONNECT</div><h1>Meaningful conversations create possibilities.</h1>
    <p className="lead">I enjoy connecting with people who share an interest in technology, architecture, leadership and continuous learning.</p>
    <p>Whether it is exchanging ideas, sharing experiences, learning from one another or exploring possibilities for collaboration, I would be happy to hear from you.</p>
    <div className="story-block"><h2>Areas of shared interest</h2><ul className="contact-interests">{interests.map(interest=><li key={interest}>{interest}</li>)}</ul></div>
    <div className="story-block"><h2>Where to find me</h2><div className="cards contact-channels">{channels.map(({icon:Icon,title,description,href})=><a className="panel contact-channel" key={title} href={href}><Icon size={26} color="var(--teal)" aria-hidden="true"/><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={20} color="var(--teal)" aria-hidden="true"/></a>)}</div></div>
  </section>;
}
