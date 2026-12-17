
import {
  siJavascript,
  siPython,
  siC,
  siHtml5,
  siCss,
  siReact,
  siNodedotjs,
  siExpress,
  siMysql,
  siFirebase,
  siSupabase,
  siFigma,
  siGit,
  siGithub,
  siThreedotjs,
  siVite,
} from 'simple-icons';

export const skillGroups = [
  {
    id: 'languages',
    number: '01',
    skills: [
      { name: 'JavaScript', icon: siJavascript },
      { name: 'Python', icon: siPython },
      { name: 'C', icon: siC },
      { name: 'HTML5', icon: siHtml5 },
      { name: 'CSS', icon: siCss },
    ],
  },
  {
    id: 'frameworks',
    number: '02',
    skills: [
      { name: 'React', icon: siReact },
      { name: 'React Native', icon: siReact },
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'Express', icon: siExpress },
    ],
  },
  {
    id: 'backend',
    number: '03',
    skills: [
      { name: 'MySQL', icon: siMysql },
      { name: 'Firebase', icon: siFirebase },
      { name: 'Supabase', icon: siSupabase },
      { name: 'REST APIs', icon: null },
    ],
  },
  {
    id: 'tools',
    number: '04',
    skills: [
      { name: 'Figma', icon: siFigma },
      { name: 'Git', icon: siGit },
      { name: 'GitHub', icon: siGithub },
      { name: 'VS Code', icon: null },
    ],
  },
  {
    id: 'exploring',
    number: '05',
    skills: [
      { name: 'Three.js', icon: siThreedotjs },
      { name: 'Vite', icon: siVite },
      { name: 'Generative AI', icon: null },
    ],
  },
];
