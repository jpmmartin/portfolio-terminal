import type { ReactNode } from 'react';
import { experience } from '../content/experience';
import { formatPeriod, inLang } from '../content/format';
import { contact, education, leadership, profile } from '../content/profile';
import { pluginsNote, projects } from '../content/projects';
import {
  CONTACT_FILE,
  LANG_NAMES,
  pagePath,
  SITE_URL,
  SOURCE_URL,
} from '../content/site';
import { leadershipOnPaper, skills } from '../content/skills';
import type { Job, Lang, Localized, Project } from '../content/types';
import { ui } from '../content/ui';
import { Address } from '../shared/Address';
import { Icon, type IconName } from '../shared/Icon';
import { Name } from '../shared/Name';
import { Rich } from '../shared/Rich';
import { Handset, People, Telephone } from './drawings';

/** The normal page. It is written to HTML when the site is built. */
export function Page({ lang }: { lang: Lang }) {
  return (
    <>
      <Cover lang={lang} />
      <main>
        <Section id="experience" lang={lang}>
          <p className="lead">
            <Rich text={profile.career[lang]} />
          </p>
          <ol className="jobs">
            {experience.map((job) => (
              <JobItem key={job.id} job={job} lang={lang} />
            ))}
          </ol>
        </Section>

        <Section id="leadership" lang={lang}>
          <People />
          <dl>
            {leadership.map((area) => (
              <div key={area.name.en}>
                <dt>{area.name[lang]}</dt>
                <dd>
                  <Rich text={area.text[lang]} />
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="projects" lang={lang} amber>
          <ul className="cards">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} lang={lang} />
            ))}
          </ul>
          <p className="lead">
            {pluginsNote.text[lang]}{' '}
            <a href={pluginsNote.link.href}>{pluginsNote.link.label}</a>.
          </p>
        </Section>

        <Section id="skills" lang={lang}>
          <dl>
            {[leadershipOnPaper, ...skills].map((group) => (
              <div
                key={group.id}
                className={group === leadershipOnPaper ? 'on-paper' : undefined}
              >
                <dt>{group.name[lang]}</dt>
                <dd>
                  <Chips
                    items={group.skills.map((skill) => inLang(skill, lang))}
                  />
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" lang={lang}>
          <dl>
            <div>
              <dt>{education.years}</dt>
              <dd>
                <strong>{education.degree[lang]}</strong>
                <br />
                {education.school[lang]}. <Rich text={education.note[lang]} />
              </dd>
            </div>
            <div>
              <dt>{ui.languages[lang]}</dt>
              <dd>{education.languages[lang]}</dd>
            </div>
          </dl>
        </Section>
      </main>

      <footer className="band amber" aria-labelledby="contact">
        <h2 id="contact">{ui.contact[lang]}</h2>
        <p className="lead">
          <Rich text={profile.availability[lang]} />
        </p>
        <ul className="contact">
          {channels.map(({ icon, label, href }) => (
            <li key={icon}>
              <a href={href}>
                <Icon name={icon} />
                <span>
                  <Address text={label} />
                </span>
              </a>
            </li>
          ))}
          <li>
            <a href={`../${CONTACT_FILE}`} download>
              <Icon name="person" />
              <span>{ui.saveContact[lang]}</span>
            </a>
          </li>
        </ul>
        <a className="to-telephone" href={`../?lang=${lang}`}>
          <Telephone />
          <span>{ui.openTerminal[lang]}</span>
        </a>
        <p className="source">
          <a href={SOURCE_URL}>{ui.sourceCode[lang]}</a>
        </p>
      </footer>
    </>
  );
}

function Cover({ lang }: { lang: Lang }) {
  const other: Lang = lang === 'en' ? 'es' : 'en';
  return (
    <header>
      <div className="top">
        <nav aria-label={ui.pageOptions[lang]}>
          <a className="to-terminal" href={`../?lang=${lang}`}>
            <Icon name="keypad" /> {ui.openTerminal[lang]}
          </a>
          <a href={`../${pagePath(other)}`} hrefLang={other} lang={other}>
            {LANG_NAMES[other]}
          </a>
          {/* Only useful with JavaScript, which is what shows them. */}
          <div className="buttons">
            <button
              type="button"
              id="theme"
              aria-label={ui.switchTheme[lang]}
              hidden
            >
              <Icon name="contrast" />
              <span>{ui.switchTheme[lang]}</span>
            </button>
            <button type="button" id="print" aria-label={ui.print[lang]} hidden>
              <Icon name="printer" />
              <span>{ui.print[lang]}</span>
            </button>
          </div>
        </nav>
        <Name />
      </div>
      {/* Always there, so that a screen reader reads what appears in it. */}
      <div role="status">
        <p id="no-print" hidden>
          {ui.noPrint[lang]}
        </p>
      </div>
      <div className="intro">
        <p className="role">
          <Rich text={profile.title[lang]} />
        </p>
        <p className="tagline">{profile.tagline[lang]}</p>
        <p>
          <Rich text={profile.intro[lang]} />
        </p>
        <p>
          {profile.facts.map((fact) => fact[lang]).join('\u00a0· ')}
          <strong className="on-paper">
            {'\u00a0· '}
            <a href={SITE_URL}>{SITE_URL.replace(/^https:\/\/|\/$/g, '')}</a>
          </strong>
        </p>
        <p>
          <Rich text={profile.availability[lang]} />
        </p>
        <ul>
          {channels.map(({ icon, name, label, href }) => (
            <li key={icon}>
              <a href={href}>
                <Icon name={icon} />
                {/* On paper nothing can be followed: it needs the address. */}
                {name && <span className="on-screen">{name}</span>}
                <span className={name && 'on-paper'}>
                  <Address text={label} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Handset />
    </header>
  );
}

interface Channel {
  readonly icon: IconName;
  /** Shorter than the address, and enough where it can be followed. */
  readonly name?: string;
  readonly label: string;
  readonly href: string;
}

const channels: readonly Channel[] = [
  { icon: 'phone', ...contact.phone },
  { icon: 'email', label: contact.email, href: `mailto:${contact.email}` },
  { icon: 'linkedin', name: 'LinkedIn', ...contact.linkedin },
  { icon: 'github', name: 'GitHub', ...contact.github },
];

interface SectionProps {
  id: 'experience' | 'leadership' | 'projects' | 'skills' | 'education';
  lang: Lang;
  amber?: boolean;
  children: ReactNode;
}

function Section({ id, lang, amber, children }: SectionProps) {
  return (
    <section className={amber ? 'band amber' : 'band'} aria-labelledby={id}>
      <h2 id={id}>{ui[id][lang]}</h2>
      {children}
    </section>
  );
}

function JobItem({ job, lang }: { job: Job; lang: Lang }) {
  const details = [job.contract && ui.contract[lang], job.location];
  return (
    <li className={job.contract && 'contract'}>
      <p className={job.end ? 'when' : 'when now'}>{formatPeriod(job, lang)}</p>
      <h3>{job.url ? <a href={job.url}>{job.company}</a> : job.company}</h3>
      <p className="position">
        <strong>{job.role[lang]}</strong>
        {details.filter(Boolean).map((detail) => `\u00a0· ${detail}`)}
      </p>
      <p>
        <Rich text={job.summary[lang]} />{' '}
        {job.note && <Rich text={job.note[lang]} />}
      </p>
      {job.figures && (
        <dl className="figures">
          {job.figures.map(({ value, label }) => (
            <div key={label.en}>
              <dt>{label[lang]}</dt>
              <dd>{value[lang]}</dd>
            </div>
          ))}
        </dl>
      )}
      <Highlights items={job.highlights} lang={lang} />
      <Chips items={job.stack} />
    </li>
  );
}

/** Drawn as a payment card, with the name on its stripe. */
function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  return (
    <li>
      <h3>{project.name}</h3>
      <div>
        <p>
          <Rich text={project.summary[lang]} />
        </p>
        <Highlights items={project.highlights} lang={lang} />
      </div>
      <Chips items={project.stack} />
      <p className="small-print">
        <a href={project.repo}>
          {ui.readCode[lang]}
          <span className="sr-only">: {project.name}</span>
        </a>
        <span>{(project.license ?? project.caveat)?.[lang]}</span>
      </p>
    </li>
  );
}

interface HighlightsProps {
  items: readonly Localized[];
  lang: Lang;
}

function Highlights({ items, lang }: HighlightsProps) {
  if (items.length === 0) return null;
  return (
    <ul className="highlights">
      {items.map((item) => (
        <li key={item.en}>
          <Rich text={item[lang]} />
        </li>
      ))}
    </ul>
  );
}

function Chips({ items }: { items: readonly string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="chips">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
