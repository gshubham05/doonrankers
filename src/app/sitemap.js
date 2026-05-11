const BASE = 'https://www.doonacademy.in';
const BOARDS = ['cbse','icse','ib'];
const CLASSES = [6,7,8,9,10,11,12];
const AREAS = ['rajpur-road','ballupur','clement-town','premnagar','sahastradhara-road','race-course'];

export default function sitemap() {
  const now = new Date();
  const static_pages = [
    { url: BASE, lastModified: now, changeFrequency:'weekly', priority:1.0 },
    { url: BASE+'/about', lastModified: now, changeFrequency:'monthly', priority:0.8 },
    { url: BASE+'/contact', lastModified: now, changeFrequency:'monthly', priority:0.8 },
    { url: BASE+'/free-demo', lastModified: now, changeFrequency:'weekly', priority:0.9 },
    { url: BASE+'/blog', lastModified: now, changeFrequency:'daily', priority:0.75 },
  ];
  const course_pages = BOARDS.flatMap(b => CLASSES.map(c => ({
    url: BASE+'/'+b+'/class-'+c,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  })));
  const local_pages = AREAS.map(a => ({
    url: BASE+'/local/'+a,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));
  return [...static_pages, ...course_pages, ...local_pages];
}
