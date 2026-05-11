import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const POSTS_FILE = path.join(DATA_DIR, 'posts.json');

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

const SEED_POSTS = [
  { id:'1', title:'How to Score 95%+ in CBSE Class 10 Board Exams', slug:'how-to-score-95-percent-cbse-class-10', excerpt:'Detailed preparation strategy for CBSE Class 10 students.', content:'# How to Score 95%+ in CBSE Class 10\n\nScoring 95%+ is achievable with the right strategy.\n\n## 1. Understand the Blueprint\n\nDownload the CBSE Class 10 marking scheme.\n\n## 2. NCERT First\n\nComplete every NCERT exercise. CBSE boards are 90% NCERT-based.\n\n## 3. Weekly Revision\n\nRevise every topic within 24 hours of studying it.\n\n## 4. Previous Year Papers\n\nSolve the last 10 years under timed conditions.', category:'CBSE', tags:['CBSE','Class 10','Board Exam','Study Strategy'], status:'published', featured:true, author:'Dr. Rajesh Kumar', readTime:'8 min read', seoTitle:'How to Score 95%+ in CBSE Class 10 | DoonAcademy', seoDescription:'Complete strategy to score 95%+ in CBSE Class 10 board exams from DoonAcademy Dehradun faculty.', views:1243, createdAt:'2025-01-15T09:00:00.000Z', updatedAt:'2025-01-15T09:00:00.000Z', publishedAt:'2025-01-15T09:00:00.000Z' },
  { id:'2', title:'IB Diploma Programme in Dehradun — Complete Guide', slug:'ib-diploma-guide-dehradun', excerpt:'Everything parents and students need to know about the IB Diploma.', content:'# IB Diploma Programme Guide\n\nThe IB Diploma is one of the world most respected pre-university qualifications.\n\n## What is the IB Diploma?\n\nA two-year programme for students aged 16–19.\n\n## The Grading System\n\n- Each subject scored 1–7\n- Maximum: 45 points\n- DoonAcademy average: 38+\n\n## Why DoonAcademy for IB in Dehradun?\n\nWe are one of the only institutes in Dehradun with certified IB educators.', category:'IB', tags:['IB','Diploma','Dehradun','Guide'], status:'published', featured:false, author:'Mr. Amit Singh', readTime:'10 min read', seoTitle:'IB Diploma Programme Dehradun | DoonAcademy', seoDescription:'Complete guide to IB Diploma in Dehradun — scoring, EE, TOK, and expert coaching at DoonAcademy.', views:876, createdAt:'2025-01-10T09:00:00.000Z', updatedAt:'2025-01-10T09:00:00.000Z', publishedAt:'2025-01-10T09:00:00.000Z' },
  { id:'3', title:'ICSE vs CBSE — Which Board is Better? (2025 Guide)', slug:'icse-vs-cbse-which-is-better', excerpt:'An honest comparison of ICSE and CBSE boards for Indian students.', content:'# ICSE vs CBSE: Which Board is Right?\n\nThis is the most common question parents ask us.\n\n## CBSE Overview\n\n- Controlled by the Central Government\n- NCERT-based syllabus\n- Better for JEE/NEET aspirants\n\n## ICSE Overview\n\n- Conducted by CISCE\n- More detailed, analytical syllabus\n- Strong English language focus\n\n## Our Recommendation\n\nChoose CBSE if science-focused. Choose ICSE if strong in English and eyeing international universities.', category:'Guide', tags:['ICSE','CBSE','Board Comparison','Parents Guide'], status:'published', featured:false, author:'Mrs. Priya Nanda', readTime:'12 min read', seoTitle:'ICSE vs CBSE Which is Better 2025 | DoonAcademy', seoDescription:'Honest comparison of ICSE vs CBSE boards — syllabus, difficulty, and college acceptance guide.', views:2105, createdAt:'2025-01-05T09:00:00.000Z', updatedAt:'2025-01-05T09:00:00.000Z', publishedAt:'2025-01-05T09:00:00.000Z' },
];

function readPosts() {
  ensureDir();
  if (!fs.existsSync(POSTS_FILE)) {
    fs.writeFileSync(POSTS_FILE, JSON.stringify(SEED_POSTS, null, 2));
    return SEED_POSTS;
  }
  return JSON.parse(fs.readFileSync(POSTS_FILE, 'utf-8'));
}

function writePosts(posts) {
  ensureDir();
  fs.writeFileSync(POSTS_FILE, JSON.stringify(posts, null, 2));
}

export function getAllPosts() {
  return readPosts().sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function getPublishedPosts() {
  return getAllPosts().filter(p => p.status === 'published');
}

export function getPostById(id) {
  return readPosts().find(p => p.id === id);
}

export function getPostBySlug(slug) {
  return readPosts().find(p => p.slug === slug && p.status === 'published');
}

export function createPost(data) {
  const posts = readPosts();
  const post = { ...data, id: Date.now().toString(), views: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), publishedAt: data.status === 'published' ? new Date().toISOString() : undefined };
  posts.push(post);
  writePosts(posts);
  return post;
}

export function updatePost(id, data) {
  const posts = readPosts();
  const idx = posts.findIndex(p => p.id === id);
  if (idx === -1) return null;
  const existing = posts[idx];
  const updated = { ...existing, ...data, id, updatedAt: new Date().toISOString(), publishedAt: data.status === 'published' && !existing.publishedAt ? new Date().toISOString() : existing.publishedAt };
  posts[idx] = updated;
  writePosts(posts);
  return updated;
}

export function deletePost(id) {
  const posts = readPosts();
  const filtered = posts.filter(p => p.id !== id);
  if (filtered.length === posts.length) return false;
  writePosts(filtered);
  return true;
}

export function generateSlug(title) {
  return title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
}

export function estimateReadTime(content) {
  return Math.max(1, Math.round(content.split(/\s+/).length / 200)) + ' min read';
}
