// src/lib/constants.js

export const SITE = {
  name: 'DoonAcademy',
  phone: '+91-7983887661, +91-9837218345',
  whatsapp: '917983887661',
  email: 'info@doonrankers.in',
  address: 'ATS Colony, Sahastradhara Road, Dehradun, Uttarakhand',
  instagram: 'https://instagram.com/doonacademy',
  youtube: 'https://youtube.com/@doonacademy',
  facebook: 'https://facebook.com/doonacademy',
};

export const WA = (msg) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

export const STATS = [
  { value: 2400, suffix: '+', label: 'Students Taught' },
  { value: 92, suffix: '%', label: 'Score 90%+ in Boards' },
  { value: 5, suffix: '+', label: 'Years of Excellence' },
  { value: 25, suffix: '+', label: 'Expert Faculty' },
];

export const BOARDS = {
  cbse: { name: 'CBSE', color: '#1E6BFF', bg: '#EBF2FF', icon: '📘' },
  icse: { name: 'ICSE', color: '#E07B00', bg: '#FFF4E6', icon: '📗' },
  ib:   { name: 'IB',   color: '#009980', bg: '#E6FFF9', icon: '📙' },
};

export const CLASSES = [6, 7, 8, 9, 10, 11, 12];

export const SUBJECTS = {
  cbse: {
    '6-8':  ['Mathematics', 'Science', 'English', 'Social Science', 'Hindi'],
    '9-10': ['Mathematics', 'Science', 'English', 'Social Science', 'Hindi', 'Computer Science'],
    '11-12': ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Accountancy', 'Economics', 'Business Studies'],
  },
  icse: {
    '6-8':  ['Mathematics', 'Science', 'English Language', 'English Literature', 'History & Geography'],
    '9-10': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History & Civics', 'Geography'],
    '11-12': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Accounts', 'Economics', 'Commerce'],
  },
  ib: {
    '6-10': ['Mathematics', 'Sciences', 'Language & Literature', 'Individuals & Societies', 'Arts', 'Design'],
    '11-12': ['Mathematics HL/SL', 'Physics HL/SL', 'Chemistry HL/SL', 'Biology HL/SL', 'English A/B', 'Economics HL/SL', 'TOK', 'Extended Essay'],
  },
};

export const FEATURES = [
  { icon: '🏆', title: '90%+ Guaranteed Results', desc: 'Systematic approach delivers consistent board exam results above 90%.' },
  { icon: '👨‍🏫', title: '5+ Years Expert Faculty', desc: 'Experienced educators with deep subject knowledge and proven methods.' },
  { icon: '📊', title: 'Weekly Tests & Tracking', desc: 'Regular assessments with parent reports to monitor every student.' },
  { icon: '👥', title: 'Small Batch Sizes', desc: 'Maximum 12 students per batch ensuring individual attention for all.' },
  { icon: '💻', title: 'Online + Offline Classes', desc: 'Flexible learning from Dehradun or anywhere in Uttarakhand.' },
  { icon: '🎯', title: 'Personalized Mentorship', desc: 'Custom study plans tailored to each student\'s strengths and weaknesses.' },
  { icon: '🙋', title: 'Unlimited Doubt Sessions', desc: 'No question left unanswered with dedicated doubt clearing every week.' },
  { icon: '📱', title: 'Parent Reporting', desc: 'Transparent weekly updates to keep parents informed on their child.' },
];

export const TESTIMONIALS = [
  { name: 'Priya Sharma', role: 'Class 12 CBSE • 96%', text: 'DoonAcademy transformed my preparation. The faculty dedication and weekly tests helped me score 96%. Highly recommended!', avatar: 'PS', stars: 5 },
  { name: 'Aryan Negi', role: 'Class 10 ICSE • 94%', text: 'My Maths went from 67 to 94 in just 4 months. The small batch system really works. Best coaching in Dehradun!', avatar: 'AN', stars: 5 },
  { name: 'Mrs. Kavita Rawat', role: 'Parent', text: 'The weekly reports gave me complete visibility into my daughter\'s progress. Her confidence skyrocketed. Best investment!', avatar: 'KR', stars: 5 },
  { name: 'Ishaan Bisht', role: 'IB Class 12 • 44/45', text: 'IB can be overwhelming but the faculty here made it manageable. Scored 44 points — got into my dream university abroad!', avatar: 'IB', stars: 5 },
  { name: 'Ananya Joshi', role: 'Class 12 CBSE • 98%', text: 'Physics and Chemistry coaching here is world-class. Got 98% in Science! The way concepts are simplified is amazing.', avatar: 'AJ', stars: 5 },
  { name: 'Mr. Deepak Thapliyal', role: 'Parent', text: 'Both my kids study here. Online classes are as effective as offline. The faculty goes above and beyond. Truly the best.', avatar: 'DT', stars: 5 },
];

export const FAQS = [
  { q: 'Which is the best coaching institute in Dehradun for CBSE?', a: 'DoonAcademy is consistently rated the best CBSE coaching in Dehradun with 92%+ students scoring above 90% in board exams. Our experienced faculty, small batches, and weekly assessments make us the top choice for Classes 6–12.' },
  { q: 'Do you offer free demo classes?', a: 'Yes! We offer completely free demo classes for all boards (CBSE, ICSE, IB) and all classes (6th to 12th). Simply fill the form or WhatsApp us to book your free demo session.' },
  { q: 'Are both online and offline classes available?', a: 'Absolutely. We offer both offline classes at our Rajpur Road, Dehradun center and live online classes for students across Uttarakhand and beyond.' },
  { q: 'What subjects are covered?', a: 'We cover all major subjects: Mathematics, Science (Physics, Chemistry, Biology), English, Social Studies, Accountancy, Economics, Business Studies and more — for all three boards.' },
  { q: 'What are the batch timings?', a: 'Morning (7–9 AM), Afternoon (2–4 PM), and Evening batches (5–7 PM and 7–9 PM) on all days including weekends. Online batches are flexible.' },
  { q: 'How many students are there in each batch?', a: 'We strictly maintain a maximum of 12 students per batch so every student gets individual attention and can freely ask doubts.' },
  { q: 'Do you provide IB coaching in Dehradun?', a: 'Yes, we are one of the very few institutes in Dehradun offering specialized IB coaching for all IB curriculum levels — from MYP to Diploma Programme.' },
  { q: 'What is the fee structure?', a: 'Fee varies by class, board, and number of subjects. We offer competitive pricing with EMI options. Contact us or book a free demo to get detailed fee information.' },
];

export const RESULTS = [
  { name: 'Priya S.', board: 'CBSE', class: 'XII', before: '72%', after: '96.8%' },
  { name: 'Aryan N.', board: 'ICSE', class: 'X', before: '67%', after: '94.2%' },
  { name: 'Ishaan B.', board: 'IB', class: 'XII', before: '35/45', after: '44/45' },
  { name: 'Ananya J.', board: 'CBSE', class: 'XII', before: '75%', after: '98%' },
  { name: 'Rohan M.', board: 'CBSE', class: 'X', before: '68%', after: '95%' },
  { name: 'Sneha R.', board: 'ICSE', class: 'XII', before: '70%', after: '93%' },
];

export const LOCAL_AREAS = [
  { slug: 'rajpur-road', name: 'Rajpur Road' },
  { slug: 'ballupur', name: 'Ballupur' },
  { slug: 'clement-town', name: 'Clement Town' },
  { slug: 'premnagar', name: 'Premnagar' },
  { slug: 'sahastradhara-road', name: 'Sahastradhara Road' },
  { slug: 'race-course', name: 'Race Course' },
];

export const FACULTY = [
  { name: 'Dr. Rajesh Kumar', subject: 'Mathematics & Physics', exp: '12 years', qual: 'IIT Roorkee Alumni', avatar: 'RK', color: '#1E6BFF' },
  { name: 'Mrs. Priya Nanda', subject: 'Chemistry & Biology', exp: '9 years', qual: 'MSc Chemistry, Delhi University', avatar: 'PN', color: '#00C9A7' },
  { name: 'Mr. Amit Singh', subject: 'IB Coordinator & Sciences', exp: '8 years', qual: 'Certified IB Educator', avatar: 'AS', color: '#F5A623' },
  { name: 'Ms. Kavita Rawat', subject: 'Commerce & Economics', exp: '7 years', qual: 'CA Inter + MBA Finance', avatar: 'KR', color: '#7C3AED' },
];
