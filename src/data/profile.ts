// Who I am and where to find me. About and Contact both read from here. No phone number, ever.

export type Profile = {
  name: string
  // Shown huge at the top of the page. Placeholder until the real copy is ready.
  intro: string
  role: string
  email: string
  // Formspree form that delivers Contact form messages to the email above.
  formEndpoint: string
  status: string
  photo: string
  resume: string
  links: {
    linkedin: string
    github: string
  }
}

export const profile: Profile = {
  name: 'Yousif Al-Anbaki',
  intro: 'Placeholder intro line, real copy coming soon',
  role: 'Software developer · CS & AI student, University of Alberta',
  status: 'Open to SWE internships',
  email: 'yousif.alanbaki06@gmail.com',
  formEndpoint: 'https://formspree.io/f/xwlogzvv',
  // Portrait photo, cropped to a square in About.tsx with the crop biased toward the top to keep the face in view.
  photo: '/profile.jpg',
  // Placeholder PDF; replace public/resume.pdf with the real one (no phone number).
  resume: '/resume.pdf',
  links: {
    linkedin: 'https://www.linkedin.com/in/yousifalanbaki/',
    github: 'https://github.com/Yousif0606',
  },
}
