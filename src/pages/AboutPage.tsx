import { Music, Mountain, Heart, HeartHandshake, UserRound } from "lucide-react";

const acknowledgements = [
  { name: "Ravi Nair", context: "School & Early Education", description: "My school teacher, who now owns a school and junior college." },
  { name: "T.S. Ajit", context: "Guidance & Mentorship", description: "My father's boss during my college days, then a Senior Section Engineer at Central Railway and now a founding member of Imosys Engineering Company Pvt." },
  { name: "Mrs. Shaileja Ravindranathan Madam", context: "SIWS College", description: "Vice principals at SIWS College who contributed to my educational journey." },
  { name: "Dr. Anala Pandit & Prof. Nene", context: "VJTI", description: "People I am grateful to from my postgraduate education journey at VJTI." },
  { name: "Neha Mhadiwalla", context: "CSER · IJME · Sahyog", description: "Someone I am grateful to for her contribution to my journey." },
  { name: "Dr. Kailash Mishra", context: "Teacher and Guide", description: "Someone I am still grateful to for his support in my journey." },
];

export function AboutPage(){return <section className="section subpage story-page"><div className="eyebrow">ABOUT ME</div><div className="about-intro"><div><h1>A technologist by profession. A teacher at heart.</h1><p className="lead">I am Rakesh Kumar Sahu, a technology leader, solution architect and mentor.</p><p>I began teaching in 2001, long before entering the corporate technology world. My journey spans education, entrepreneurship, enterprise integration, architecture and technology leadership.</p><p>Today, I work as a Digital Solutions Architect – Associate Director at NTT DATA, focusing on enterprise SaaS architecture and technical leadership. I enjoy simplifying complexity and helping people grow.</p></div><img src={`${import.meta.env.BASE_URL}images/professional/portrait.jpg`} alt="Professional portrait of Rakesh Kumar Sahu" className="about-portrait" /></div><div className="story-block"><h2>Leadership & personal values</h2><p>I believe in asking why, understanding the bigger picture and creating an environment where people feel comfortable sharing their ideas. I value integrity, openness, empathy and continuous learning.</p><p>Success means more than professional achievement: it includes well-being, time with loved ones and the opportunity to keep learning and contribute to others.</p></div><div className="story-block"><h2>Education & teaching</h2><div className="cards about-cards"><article className="panel"><h3>MCA — VJTI</h3><p>2006–2009</p></article><article className="panel"><h3>B.Sc. Computer Science — SIWS</h3><p>Completed in 2006</p></article></div><p>Teaching since 2001 has shaped how I listen, explain complex ideas and develop people. My training experience includes students, graduates and working professionals.</p><a className="text-link" href="#/journey">Explore my journey →</a></div><div className="story-block" id="beyond-technology">
  <div className="eyebrow">BEYOND TECHNOLOGY</div>
  <h2>There is more to life than technology.</h2>
  <div className="cards about-cards">
    <article className="panel" style={{ minWidth: 0 }}>
      <Music size={26} color="var(--teal)" aria-hidden="true" />
      <h3>Music & Creativity</h3>
      <p>I enjoy singing, karaoke and exploring musical instruments. I have studied the basics of Hindustani classical music and learned Tabla.</p>
    </article>
    <article className="panel" style={{ minWidth: 0 }}>
      <Mountain size={26} color="var(--teal)" aria-hidden="true" />
      <h3>Travel & Exploration</h3>
      <p>Travel gives me opportunities to experience new places and perspectives. I also enjoy photography, cycling, trekking and sports.</p>
    </article>
    <article className="panel" style={{ minWidth: 0 }}>
      <Heart size={26} color="var(--teal)" aria-hidden="true" />
      <h3>Family & Personal Values</h3>
      <p>Quality time with loved ones, kindness, humility and curiosity are important parts of my life.</p>
    </article>
    <article className="panel" style={{ minWidth: 0 }}>
      <HeartHandshake size={26} color="var(--teal)" aria-hidden="true" />
      <h3>Social Responsibility & Giving Back</h3>
      <p>I have been contributing to society since 2001 through volunteering, education, corporate CSR initiatives, community welfare and environmental responsibility.</p>
      <details style={{ marginTop: 16 }}>
        <summary className="text-link" style={{ display: "list-item", cursor: "pointer", marginTop: 0 }}>More about my volunteering</summary>
        <div style={{ display: "grid", gap: 16, marginTop: 16 }}>
          <p>My journey of volunteering and social service began during my college days in 2001. Over the years, giving back to society has become an integral part of my life rather than an occasional activity.</p>
          <p>Throughout my professional journey at IBM, Capgemini and APISERO, I actively participated in Corporate Social Responsibility (CSR) initiatives. I have led and participated in blood donation, teaching underprivileged children, awareness campaigns, tree plantation and street plays.</p>
          <p>As a family, we make a conscious effort to celebrate special occasions by sharing our happiness with others. Visiting and supporting orphanages and old age homes continues to be a meaningful part of our lives.</p>
          <p>I believe sharing our time, knowledge, resources and compassion can make a meaningful difference in someone’s life.</p>
        </div>
      </details>
    </article>
  </div>
</div><div className="story-block" id="acknowledgements">
  <div className="eyebrow">GRATITUDE & ACKNOWLEDGEMENTS</div>
  <h2>People who shaped my journey</h2>
  <p>No journey is truly an individual achievement. At every stage of my life, I have been fortunate to receive encouragement, guidance and support from people who helped shape my thinking, values and aspirations.</p>
  <p>I remain deeply grateful to my parents, family, teachers, mentors, colleagues and friends who have contributed to the person I am today.</p>
  <div className="cards about-cards">
    {acknowledgements.map(person => (
      <article className="panel" key={person.name} style={{ minWidth: 0 }}>
        <UserRound size={26} color="var(--teal)" aria-hidden="true" />
        <h3>{person.name}</h3>
        <div className="eyebrow">{person.context}</div>
        <p>{person.description}</p>
      </article>
    ))}
  </div>
  <p style={{ marginTop: 24 }}><em>There are many more people whose kindness, guidance and encouragement have influenced my life. This is a growing acknowledgement of those who have been part of my journey, and my gratitude extends far beyond the names mentioned here.</em></p>
  <a className="button" href="#/contact">Let's connect</a>
</div></section>}
