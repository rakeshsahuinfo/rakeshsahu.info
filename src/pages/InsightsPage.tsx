import {Network, Users, BrainCircuit, GraduationCap, BookOpen, ArrowRight} from 'lucide-react';
import {insights, insightTopics} from '../data/insights';
const icons = {architecture:Network, leadership:Users, ai:BrainCircuit, learning:GraduationCap, life:BookOpen};
export function InsightsPage(){
  return <section className="section subpage story-page insights-page">
    <div className="eyebrow">INSIGHTS &amp; REFLECTIONS</div>
    <h1>Learning never stops. Neither should sharing.</h1>
    <p className="lead">A space to share experiences, lessons learned and perspectives gathered throughout my journey in technology, leadership, teaching and life.</p>
    <div className="story-block"><h2>Topics I look forward to exploring</h2>
      <div className="cards about-cards insight-topics">{insightTopics.map(topic=>{const Icon=icons[topic.id];return <article className="panel" key={topic.id}><Icon size={26} color="var(--teal)" aria-hidden="true"/><h3>{topic.title}</h3><p>{topic.description}</p></article>})}</div>
    </div>
    <div className="story-block"><h2>Articles &amp; reflections</h2>
      {insights.length===0?<p>More insights and reflections will be shared here as I continue to learn, explore and document my experiences.</p>:<div className="cards about-cards">{[...insights].sort((a,b)=>b.publishedOn.localeCompare(a.publishedOn)).map(article=><article className="panel" key={article.slug}><div className="eyebrow">{insightTopics.find(topic=>topic.id===article.topic)?.title}</div><h3>{article.title}</h3><p><time dateTime={article.publishedOn}>{article.publishedOn}</time></p><p>{article.summary}</p><a className="text-link" href={'#/insights/'+article.slug}>Read article <ArrowRight size={16} aria-hidden="true"/></a></article>)}</div>}
    </div>
    <div className="actions"><a className="button" href="#/contact">Connect With Me</a></div>
  </section>;
}
export function InsightArticlePage({slug}:{slug:string}){
  const article=insights.find(item=>item.slug===slug);
  if(!article)return <section className="section subpage"><h1>Article not found</h1><a className="text-link" href="#/insights">Back to Insights</a></section>;
  return <article className="section subpage story-page chapter-detail"><a className="text-link" href="#/insights">Back to Insights</a><div className="eyebrow chapter-label">{insightTopics.find(topic=>topic.id===article.topic)?.title}</div><h1>{article.title}</h1><p><time dateTime={article.publishedOn}>{article.publishedOn}</time></p><p className="lead">{article.summary}</p><div className="story-block">{article.paragraphs.map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div></article>;
}
