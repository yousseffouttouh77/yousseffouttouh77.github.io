import { useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import './App.css';

const profile = {
  name: 'YOUSSEF FOUTTOUH',
  role: 'Etudiant en informatique - FSSM',
  location: 'Marrakech',
  phone: '+212 600000000',
  email: 'yousseffouttouh@gmail.com',
  linkedin: 'linkedin.com/in/youssef-fouttouh',
  github: 'github.com/YOUSSEF-FOUTOUH',
};

const skills = [
  { name: 'React', level: 78, group: 'Technique' },
  { name: 'Node.js', level: 68, group: 'Technique' },
  { name: 'C++ / POO', level: 76, group: 'Technique' },
  { name: 'Python', level: 74, group: 'Technique' },
  { name: 'HTML', level: 84, group: 'Technique' },
  { name: 'CSS', level: 80, group: 'Technique' },
  { name: 'JavaScript', level: 78, group: 'Technique' },
  { name: 'C', level: 72, group: 'Technique' },
  { name: 'Structures de donnees', level: 74, group: 'Technique' },
  { name: 'Linux (Kali, Ubuntu)', level: 72, group: 'Technique' },
  { name: 'Bases de donnees (MySQL)', level: 70, group: 'Technique' },
  { name: 'Travail en equipe', level: 82, group: 'Personnelle' },
  { name: 'Autonomie', level: 80, group: 'Personnelle' },
  { name: 'Resolution de problemes', level: 76, group: 'Personnelle' },
];

const projects = [
  {
    title: 'Mini projet web',
    type: 'Web',
    date: '2026',
    description:
      'Projet web publie avec GitHub Pages pour presenter une interface simple, responsive et accessible en ligne.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://yousseffouttouh.github.io/mini_projet/',
  },
  {
    title: 'Jeu en C++',
    type: 'C++',
    date: '2026',
    description:
      'Creation d un jeu simple en C++ avec les principes de la programmation orientee objet: classes, objets, logique de jeu et gestion des actions du joueur.',
    tech: ['C++', 'POO', 'Algorithmique'],
    link: 'https://github.com/YOUSSEF-FOUTOUH',
  },
];

const education = [
  {
    title: 'Baccalaureat Sciences Physiques',
    school: 'Lycee - Marrakech',
    date: '2023 - 2024',
    details:
      'Base scientifique solide avec mathematiques, physique et logique, utile pour aborder les concepts informatiques.',
  },
  {
    title: 'Licence Science Informatique (S4)',
    school: 'Faculte des Sciences Semlalia Marrakech (FSSM)',
    date: '2026',
    details:
      'Formation orientee developpement logiciel, structures de donnees, bases de donnees, reseaux et bases de l ingenierie logicielle.',
  },
];

const languages = [
  { name: 'Arabe', level: 'Maternelle' },
  { name: 'Francais', level: 'Courant' },
  { name: 'Anglais', level: 'Courant' },
];

function App() {
  const [activeSection, setActiveSection] = useState('profil');
  const [darkMode, setDarkMode] = useState(false);
  const [selectedProjectType, setSelectedProjectType] = useState('Tous');

  const projectTypes = useMemo(
    () => ['Tous', ...new Set(projects.map((project) => project.type))],
    [],
  );

  const filteredProjects = useMemo(() => {
    if (selectedProjectType === 'Tous') return projects;
    return projects.filter((project) => project.type === selectedProjectType);
  }, [selectedProjectType]);

  return (
    <div className={darkMode ? 'app-shell dark' : 'app-shell'}>
      <div className="cv-wrapper">
        <Sidebar
          profile={profile}
          skills={skills}
          languages={languages}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
        <MainContent
          profile={profile}
          skills={skills}
          education={education}
          projects={filteredProjects}
          projectTypes={projectTypes}
          selectedProjectType={selectedProjectType}
          setSelectedProjectType={setSelectedProjectType}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />
      </div>
    </div>
  );
}

export default App;
