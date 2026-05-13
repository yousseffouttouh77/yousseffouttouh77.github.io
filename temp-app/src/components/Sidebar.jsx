const navItems = [
  { id: 'profil', label: 'Profil' },
  { id: 'projets', label: 'Projets' },
  { id: 'formation', label: 'Formation' },
  { id: 'contact', label: 'Contact' },
];

const Sidebar = ({
  profile,
  skills,
  languages,
  activeSection,
  setActiveSection,
  darkMode,
  setDarkMode,
}) => {
  return (
    <aside className="sidebar">
      <div className="identity">
        <img
          className="avatar photo"
          src="/photo.png"
          alt={profile.name}
        />

        <h2>{profile.name}</h2>
        <p>{profile.role}</p>
      </div>

      <nav className="cv-nav" aria-label="Navigation du CV">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={activeSection === item.id ? 'nav-button active' : 'nav-button'}
            type="button"
            onClick={() => setActiveSection(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <section className="panel contact-panel">
        <h3>Contact</h3>
        <a href={`tel:${profile.phone.replaceAll(' ', '')}`}>Tel: {profile.phone}</a>
        <a href={`mailto:${profile.email}`}>Mail: {profile.email}</a>
        <span>Ville: {profile.location}</span>
        <a href={`https://${profile.linkedin}`} target="_blank" rel="noreferrer">
          LinkedIn: {profile.linkedin}
        </a>
        <a href={`https://${profile.github}`} target="_blank" rel="noreferrer">
          GitHub: {profile.github}
        </a>
      </section>

      <section className="panel">
        <h3>Competences</h3>
        <div className="skill-list compact">
          {skills.slice(0, 4).map((skill) => (
            <div className="skill-row" key={skill.name}>
              <span>{skill.name}</span>
              <strong>{skill.level}%</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h3>Langues</h3>
        <div className="language-list">
          {languages.map((language) => (
            <span key={language.name}>
              {language.name} <strong>{language.level}</strong>
            </span>
          ))}
        </div>
      </section>

      <button className="theme-toggle" type="button" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? 'Mode clair' : 'Mode sombre'}
      </button>
    </aside>
  );
};

export default Sidebar;
