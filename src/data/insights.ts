export const insightTopics = [
  {id:'architecture', title:'Architecture & Technology', description:'Architecture decisions, enterprise integration and engineering experiences.'},
  {id:'leadership', title:'Leadership & People', description:'Building teams, mentoring and lessons in leadership.'},
  {id:'ai', title:'AI & Emerging Technology', description:'Experiments, discoveries and perspectives on evolving technologies.'},
  {id:'learning', title:'Learning & Career', description:'Continuous learning, career development and professional growth.'},
  {id:'life', title:'Life & Reflections', description:'Personal experiences, values and lessons beyond technology.'},
] as const;
export type Insight = {slug:string; title:string; topic:typeof insightTopics[number]['id']; publishedOn:string; summary:string; paragraphs:string[]};
// Add only reviewed, publication-ready articles. Dates use YYYY-MM-DD.
export const insights: Insight[] = [];
