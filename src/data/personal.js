/**
 * personal.js
 * All personal information, social links, and skills in one place.
 * Update this file to personalise the portfolio.
 */

export const personal = {
  name: 'Sulav Sapkota',
  initials: 'SS',
  role: 'AI/ML Enthusiast and Full Stack Developer',
  roleAccent: 'Computer Vision Researcher',
  tagline: 'Pushing the boundaries of artificial intelligence — from neural radiance fields to fraud detection systems. I build intelligent solutions that matter.',
  bio: [
    "I'm an AI/ML engineer with a focus on computer vision and deep learning. I love tackling complex problems at the intersection of research and real-world application.",
    "My work spans 3D scene reconstruction using Neural Radiance Fields (NeRF), real-time fraud detection with machine learning, and video understanding through automatic captioning systems.",
    "When I'm not training models, I'm exploring new papers, contributing to open-source projects, and mentoring fellow developers.",
  ],
  stats: [
    { num: '3+', label: 'Years Coding' },
    { num: '5+', label: 'Projects Built' },
    { num: '2', label: 'Research Areas' },
  ],
  cvFile: '/cv.pdf',   // ← place your CV as /public/cv.pdf
  email: 'sulavspkt7@gmail.com',
}

export const socials = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/sulavs7',
    color: '#ffffff',
    bg: '#24292e',
    icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>`,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sulav-sapkota-398775301/',
    color: '#0a66c2',
    bg: 'rgba(10,102,194,0.1)',
    icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/sulav_spkt/',
    color: '#e1306c',
    bg: 'rgba(225,48,108,0.1)',
    icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>`,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/sulav.sapkota.395',
    color: '#1877f2',
    bg: 'rgba(24,119,242,0.1)',
    icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
  },
]

export const skills = [
  'Python', 'PyTorch', 'TensorFlow', 'OpenCV',
  'NeRF', 'Scikit-learn', 'React', 'Node.js',
  'Docker', 'Git', 'CUDA', 'Transformers',
  'FastAPI', 'PostgreSQL', 'Linux', 'NumPy',
]

export const aboutCards = [
  {
    icon: '🎓',
    title: 'Education',
    body: 'BE. Computer Science — Specialised in AI & Machine Learning. ',
  },
  {
    icon: '🔬',
    title: 'Research Focus',
    body: 'Neural Radiance Fields, video captioning with transformer architectures.',
  },
  {
    icon: '💡',
    title: 'What Drives Me',
    body: 'Building AI systems that are not just accurate, but interpretable, scalable, and impactful in the real world.',
  },
  {
    icon: '🌍',
    title: 'Open to Collaborate',
    body: 'Always excited to work on novel AI research, open-source projects, and challenging engineering problems.',
  },
]
