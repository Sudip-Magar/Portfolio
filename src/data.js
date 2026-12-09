// All the site's text content lives here, so it's easy to update in one place.
import helping from './assets/Img/helping.webp'
import travel from './assets/Img/travel.webp'
import bookstore from './assets/Img/bookstore.webp'
import codelab from './assets/Img/codelab.webp'

export const profile = {
  name: 'Sudip Magar',
  roles: ['Full-Stack Developer.', 'Laravel Developer.', 'Front-End Developer.'],
  intro:
    'I build fast, reliable web applications with Laravel, Livewire and Alpine.js on the back end and React and Tailwind CSS on the front end — clean code, responsive layouts and a smooth user experience.',
  email: 'sudeepmagar730@gmail.com',
  phones: ['+977 9823205972', '+977 9761834027'],
  location: 'Nepal',
  // PDF in the public folder; its source is resume/resume.html.
  resume: '/Sudip-Magar-Resume.pdf',
}

export const socials = [
  { label: 'GitHub', icon: 'fa-brands fa-github', url: 'https://github.com/Sudip-Magar' },
  { label: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', url: 'https://www.linkedin.com/in/sudip-magar-406772239/' },
  { label: 'Facebook', icon: 'fa-brands fa-facebook-f', url: 'https://www.facebook.com/sp.sudeepmagar' },
  { label: 'Instagram', icon: 'fa-brands fa-instagram', url: 'https://www.instagram.com/sudeep_magar834/?hl=en' },
  { label: 'X', icon: 'fa-brands fa-x-twitter', url: 'https://x.com/SudipMagar730' },
  { label: 'TikTok', icon: 'fa-brands fa-tiktok', url: 'https://www.tiktok.com/@uchiha_sasuke834?_t=8puN14T2u4l&_r=1' },
]

export const services = [
  {
    icon: 'fa-solid fa-layer-group',
    title: 'Full-Stack Web Apps',
    description:
      'Complete web applications built with Laravel — routing, authentication, Eloquent models and clean, maintainable MVC code.',
  },
  {
    icon: 'fa-solid fa-bolt',
    title: 'Reactive UIs with Livewire',
    description:
      'Dynamic, real-time interfaces such as live search, multi-step forms and dashboards, without building a separate API.',
  },
  {
    icon: 'fa-solid fa-wand-magic-sparkles',
    title: 'Interactivity with Alpine.js',
    description:
      'Lightweight client-side behaviour — dropdowns, modals, tabs and toggles — that keeps pages fast and simple.',
  },
  {
    icon: 'fa-brands fa-react',
    title: 'React Front-Ends',
    description:
      'Component-based single-page interfaces built with React.js and modern tooling like Vite.',
  },
  {
    icon: 'fa-solid fa-mobile-screen-button',
    title: 'Responsive UI Design',
    description:
      'Carefully crafted layouts with Tailwind CSS that look and work great on every screen, from phones to wide monitors.',
  },
  {
    icon: 'fa-solid fa-database',
    title: 'Databases & Performance',
    description:
      'Well-structured MySQL databases, efficient queries and optimized assets so pages load quickly.',
  },
]

export const skillGroups = [
  {
    title: 'Back-End',
    icon: 'fa-solid fa-server',
    skills: ['PHP', 'Laravel', 'Livewire', 'Eloquent ORM', 'MySQL'],
  },
  {
    title: 'Front-End',
    icon: 'fa-solid fa-code',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Alpine.js', 'Tailwind CSS', 'Bootstrap', 'jQuery'],
  },
  {
    title: 'Tools & Design',
    icon: 'fa-solid fa-pen-ruler',
    skills: ['Git & GitHub', 'Composer', 'Vite', 'Figma', 'Photoshop', 'Canva', 'Illustrator'],
  },
]

// Shown as a row of names under the hero.
export const techStack = ['Laravel', 'Livewire', 'Alpine.js', 'Tailwind CSS', 'React', 'PHP', 'MySQL', 'JavaScript']

// Newest first.
export const experience = [
  {
    title: 'Junior PHP Developer',
    place: 'Diyalo Technologies Pvt. Ltd.',
    period: 'Nov 2025 – Present',
    badge: 'Current',
    description:
      'Building and maintaining web applications with PHP and Laravel, developing new features, fixing bugs and working with the team to deliver reliable, well-structured code.',
  },
  {
    title: 'PHP (Laravel) Developer Intern',
    place: 'Diyalo Technologies Pvt. Ltd.',
    period: 'Aug 2025 – Nov 2025 · 3 months',
    badge: 'Internship',
    description:
      'Worked on real Laravel projects alongside senior developers — routing, controllers, Eloquent models, Blade views and database work — and was offered a full-time role at the end of the internship.',
  },
  {
    title: 'Customer Support Intern',
    place: 'Nexus Incorporation Pvt. Ltd.',
    period: 'Apr 2025 – Aug 2025 · 3 months',
    badge: 'Internship',
    description:
      'Helped customers with their questions and issues, communicated clearly to solve problems quickly, and learned how users experience software products day to day.',
  },
]

export const education = [
  {
    title: 'Bachelor in Computer Application (BCA)',
    place: 'Milton International College · Tribhuvan University',
    period: '2021 – 2026',
    badge: 'Graduated',
    description:
      'Completed my BCA with a strong foundation in programming, databases and software engineering, and grew from front-end development into full-stack work with Laravel.',
  },
  {
    title: '+2 in Computer Science',
    place: 'Texas International College',
    period: '2019 – 2021',
    badge: 'GPA 3.25',
    description:
      'Studied programming fundamentals in C, along with HTML, CSS and JavaScript, which sparked my interest in web development.',
  },
  {
    title: 'Secondary Education (SEE)',
    place: 'World Youth International School',
    period: '2019',
    badge: 'GPA 3.60',
    description: 'Built a solid academic foundation that prepared me for further studies in computer science.',
  },
]

export const training = [
  {
    title: 'Full-Stack Development — TALL Stack',
    place: 'Self-directed learning',
    period: 'Laravel · Livewire · Alpine.js · Tailwind',
    description:
      'Learned to build complete, reactive web applications with Laravel and Livewire, adding interactivity with Alpine.js and styling with Tailwind CSS.',
  },
  {
    title: 'Web Designing',
    place: 'Broadway Infosys',
    period: '3 months',
    description:
      'Learned design principles and tools for creating user-friendly websites, with hands-on practice in responsive design.',
  },
]

export const projects = [
  {
    title: 'Code Lab',
    img: codelab,
    url: 'https://sudeeplearningapp.netlify.app/',
    category: 'E-learning',
    description:
      'An interactive coding school I built while learning: 115 hands-on lessons across HTML, CSS, JavaScript, jQuery, Bootstrap, React, Next.js, PHP and Laravel, with an in-browser editor, live preview, console and automatic checks.',
  },
  {
    title: 'Helping Hand Foundation',
    img: helping,
    url: 'https://helping-hand-foundation.netlify.app/',
    category: 'Non-profit',
    description:
      'A website for a non-profit focused on education and healthcare — sharing its mission, success stories and ways to volunteer or donate.',
  },
  {
    title: 'Far & Away',
    img: travel,
    url: 'https://far-and-away.netlify.app/',
    category: 'Travel',
    description:
      'A travel and tourism site with destination guides, travel tips and itineraries that help travellers plan unforgettable journeys.',
  },
  {
    title: 'StoryShelf',
    img: bookstore,
    url: 'https://celebrated-cascaron-42454b.netlify.app/',
    category: 'E-commerce',
    description:
      'An online bookstore with books across many genres, easy navigation and recommendations that connect readers with their next great read.',
  },
]
