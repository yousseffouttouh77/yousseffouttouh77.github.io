import { useEffect } from 'react';
import $ from 'jquery';
import ProjectCard from './ProjectCard';

const MainContent = ({
  profile,
  skills,
  education,
  projects,
  projectTypes,
  selectedProjectType,
  setSelectedProjectType,
  activeSection,
  setActiveSection,
}) => {
  useEffect(() => {
    const animateSkills = () => {
      $('.skill-fill').each(function () {
        const level = $(this).data('level');
        $(this).stop(true).css('width', '0%').animate({ width: `${level}%` }, 900);
      });
    };

    animateSkills();

    $('.skill-card')
      .off('mouseenter.cv')
      .on('mouseenter.cv', function () {
        const fill = $(this).find('.skill-fill');
        const level = fill.data('level');
        fill.stop(true).css('width', '0%').animate({ width: `${level}%` }, 650);
      });

    $('.timeline-header')
      .off('click.cv')
      .on('click.cv', function () {
        const details = $(this).next('.formation-details');
        $('.formation-details').not(details).slideUp(250);
        details.slideToggle(250);
      });

    $('.contact-form')
      .off('submit.cv')
      .on('submit.cv', function (event) {
        event.preventDefault();

        const form = $(this);
        const name = $.trim(form.find('input[name="name"]').val());
        const email = $.trim(form.find('input[name="email"]').val());
        const message = $.trim(form.find('textarea[name="message"]').val());
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let error = '';

        if (!name || !email || !message) {
          error = 'Tous les champs sont obligatoires.';
        } else if (!emailRegex.test(email)) {
          error = 'Veuillez saisir une adresse email valide.';
        }

        form.find('.form-error').text(error);
        form.find('.form-success').text('');

        if (error) {
          form.find('input, textarea').filter(function () {
            return !$.trim($(this).val());
          }).first().trigger('focus');
          return;
        }

        form.find('.form-success').text('Merci, votre message est pret a etre envoye.');
        this.reset();
      });

    return () => {
      $('.skill-card').off('mouseenter.cv');
      $('.timeline-header').off('click.cv');
      $('.contact-form').off('submit.cv');
    };
  }, [activeSection, projects]);

  return (
    <main className="main-content">
      <header className="hero">
        <p className="eyebrow">CV interactif</p>
        <h1>{profile.name}</h1>
        <p>{profile.role}</p>
        <div className="hero-actions">
          <button type="button" onClick={() => setActiveSection('contact')}>
            Me contacter
          </button>
          <button className="secondary" type="button" onClick={() => window.print()}>
            Imprimer le CV
          </button>
        </div>
      </header>

      <div className="content-area">
        {activeSection === 'profil' && (
          <section className="content-section">
            <div className="section-title">
              <span>01</span>
              <h2>Profil</h2>
            </div>
            <p className="profile-text">
              Etudiant en 2eme annee de Licence Informatique a la FSSM, je construis mon parcours
              autour du developpement web, des structures de donnees et de l'administration systeme.
              J'aime comprendre comment une application fonctionne depuis l'interface utilisateur
              jusqu'au serveur et au reseau. Mes centres d'interet sont React, Linux, les bases de
              donnees et la resolution de problemes algorithmiques. Je cherche a progresser dans des
              projets concrets ou je peux apprendre, tester et ameliorer mes solutions. Mon objectif
              professionnel est de devenir developpeur logiciel capable de concevoir des outils
              fiables, utiles et faciles a utiliser.
            </p>

            <div className="skill-grid">
              {skills.map((skill) => (
                <article className="skill-card" key={skill.name}>
                  <div className="skill-row">
                    <span>{skill.name}</span>
                    <strong>{skill.level}%</strong>
                  </div>
                  <div className="skill-track" aria-hidden="true">
                    <div className="skill-fill" data-level={skill.level} />
                  </div>
                  <small>{skill.group}</small>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeSection === 'projets' && (
          <section className="content-section">
            <div className="section-title">
              <span>02</span>
              <h2>Projets</h2>
            </div>
            <div className="filter-tabs" role="tablist" aria-label="Filtrer les projets">
              {projectTypes.map((type) => (
                <button
                  key={type}
                  className={selectedProjectType === type ? 'active' : ''}
                  type="button"
                  onClick={() => setSelectedProjectType(type)}
                >
                  {type}
                </button>
              ))}
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
          </section>
        )}

        {activeSection === 'formation' && (
          <section className="content-section">
            <div className="section-title">
              <span>03</span>
              <h2>Formation</h2>
            </div>
            <div className="timeline">
              {education.map((item) => (
                <article className="timeline-item" key={item.title}>
                  <button type="button" className="timeline-header">
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.school}</small>
                    </span>
                    <em>{item.date}</em>
                  </button>
                  <p className="formation-details">{item.details}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeSection === 'contact' && (
          <section className="content-section">
            <div className="section-title">
              <span>04</span>
              <h2>Contact</h2>
            </div>
            <form className="contact-form" noValidate>
              <label>
                Nom
                <input name="name" type="text" placeholder="Votre nom" />
              </label>
              <label>
                Email
                <input name="email" type="email" placeholder="votre@email.com" />
              </label>
              <label>
                Message
                <textarea name="message" rows="5" placeholder="Votre message" />
              </label>
              <button type="submit">Envoyer</button>
              <p className="form-error" aria-live="polite" />
              <p className="form-success" aria-live="polite" />
            </form>
          </section>
        )}
      </div>
    </main>
  );
};

export default MainContent;
