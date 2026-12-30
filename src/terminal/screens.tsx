import { useState, type ReactNode } from 'react';
import { experience } from '../content/experience';
import { formatPeriod, inLang } from '../content/format';
import { contact, education, leadership, profile } from '../content/profile';
import { pluginsNote, projects } from '../content/projects';
import { CONTACT_FILE } from '../content/site';
import { skills } from '../content/skills';
import type { Job, Lang, Localized, Project } from '../content/types';
import { ui } from '../content/ui';
import { Address } from '../shared/Address';
import { Rich } from '../shared/Rich';
import { extensions, type ScreenId } from './commands';
import { Option } from './Greeting';
import { Menu } from './Menu';
import { Run } from './run';

interface ScreenProps {
  lang: Lang;
  detail?: string | undefined;
}

export const screens: Readonly<
  Record<ScreenId, (props: ScreenProps) => ReactNode>
> = {
  menu: Menu,
  about: About,
  experience: Experience,
  projects: Projects,
  skills: Skills,
  leadership: Leadership,
  education: Education,
  contact: Contact,
};

function About({ lang }: ScreenProps) {
  return (
    <>
      <p>
        <Rich text={profile.intro[lang]} />
      </p>
      <p>
        <Rich text={profile.career[lang]} />
      </p>
      <Bullets items={profile.focus} lang={lang} />
      <p>
        <Rich text={profile.availability[lang]} />
      </p>
    </>
  );
}

function Experience({ lang, detail }: ScreenProps) {
  return (
    <>
      <ol>
        {experience.filter(isAsked(detail)).map((job) => (
          <Row
            key={job.id}
            id={job.id}
            name={job.company}
            about={roleOf(job, lang)}
            when={formatPeriod(job, lang)}
            startOpen={job.id === detail}
          >
            {(open) => <JobBody job={job} lang={lang} open={open} />}
          </Row>
        ))}
      </ol>
      {!detail && <HowToOpen lang={lang} screen="experience" />}
    </>
  );
}

/** The one job or project that was asked for, or all of them. */
function isAsked(detail: string | undefined) {
  return ({ id }: { id: string }) => !detail || id === detail;
}

function roleOf({ role, contract }: Job, lang: Lang): string {
  return contract ? `${role[lang]}, ${ui.contract[lang]}` : role[lang];
}

function JobBody({ job, lang, open }: { job: Job; lang: Lang; open: boolean }) {
  if (!open && !job.figures && !job.note) return null;
  return (
    <div className="body">
      {open && (
        <p>
          <Rich text={job.summary[lang]} />
        </p>
      )}
      {job.note && (
        <p>
          <Rich text={job.note[lang]} />
        </p>
      )}
      {job.figures && (
        <ul className="figures">
          {job.figures.map(({ value, label }) => (
            <li key={label.en}>
              <strong>{value[lang]}</strong> {label[lang]}
            </li>
          ))}
        </ul>
      )}
      {open && (
        <>
          <Bullets items={job.highlights} lang={lang} />
          {job.stack.length > 0 && <p>{job.stack.join(', ')}</p>}
          {job.url && (
            <p>
              <Site url={job.url} />
            </p>
          )}
        </>
      )}
    </div>
  );
}

function Projects({ lang, detail }: ScreenProps) {
  return (
    <>
      <ul>
        {projects.filter(isAsked(detail)).map((project) => (
          <Row
            key={project.id}
            id={project.id}
            name={project.name}
            about={project.stack.join(', ')}
            startOpen={project.id === detail}
          >
            {(open) => (
              <ProjectBody project={project} lang={lang} open={open} />
            )}
          </Row>
        ))}
      </ul>
      {!detail && (
        <>
          <p>
            {pluginsNote.text[lang]}{' '}
            <a href={pluginsNote.link.href}>{pluginsNote.link.label}</a>.
          </p>
          <HowToOpen lang={lang} screen="projects" />
        </>
      )}
    </>
  );
}

interface ProjectBodyProps {
  project: Project;
  lang: Lang;
  open: boolean;
}

function ProjectBody({ project, lang, open }: ProjectBodyProps) {
  return (
    <div className="body">
      <p>
        <Rich text={project.summary[lang]} />
      </p>
      {open && (
        <>
          <Bullets items={project.highlights} lang={lang} />
          {project.caveat && <p>{project.caveat[lang]}</p>}
          {project.composer && (
            <p>
              <code>composer require {project.composer}</code>
            </p>
          )}
          {project.license && <p>{project.license[lang]}.</p>}
        </>
      )}
      <p>
        <Site url={project.repo} />
      </p>
    </div>
  );
}

interface RowProps {
  id: string;
  name: string;
  about: string;
  when?: string;
  startOpen: boolean;
  /** What goes under the line, which depends on whether it is open. */
  children: (open: boolean) => ReactNode;
}

/** A line of a list, with its extension, that opens in place. */
function Row({ id, name, about, when, startOpen, children }: RowProps) {
  const [open, setOpen] = useState(startOpen);
  const extension = extensions.find((each) => each.id === id)?.number;
  return (
    <li>
      <button
        type="button"
        className="row"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="extension">{extension}</span> <strong>{name}</strong>{' '}
        <span>{about}</span> {when && <span className="when">{when}</span>}
      </button>
      {children(open)}
    </li>
  );
}

function HowToOpen({ lang, screen }: { lang: Lang; screen: ScreenId }) {
  const example = extensions.find((each) => each.screen === screen);
  if (!example) return null;
  return (
    <p className="wide">
      <Option text={ui.openAny[lang]}>
        <Run command={example.number} />
      </Option>
    </p>
  );
}

function Skills({ lang }: ScreenProps) {
  return (
    <dl>
      {skills.map((group) => (
        <div key={group.id}>
          <dt>{group.name[lang]}</dt>
          <dd>
            <Rich
              text={group.skills.map((skill) => inLang(skill, lang)).join(', ')}
            />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Leadership({ lang }: ScreenProps) {
  return (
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
  );
}

function Education({ lang }: ScreenProps) {
  return (
    <>
      <p>
        <strong>{education.degree[lang]}</strong>
        <br />
        {education.school[lang]}&nbsp;·{' '}
        <span className="nowrap">{education.years}</span>
        <br />
        <Rich text={education.note[lang]} />
      </p>
      <p>{education.languages[lang]}</p>
    </>
  );
}

function Contact({ lang }: ScreenProps) {
  return (
    <>
      <dl>
        <div>
          <dt>{ui.email[lang]}</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>
              <Address text={contact.email} />
            </a>
          </dd>
        </div>
        <div>
          <dt>{ui.phone[lang]}</dt>
          <dd>
            <a href={contact.phone.href}>{contact.phone.label}</a>{' '}
            <span className="wide">{ui.aCall[lang]}</span>
          </dd>
        </div>
        <div>
          <dt>LinkedIn</dt>
          <dd>
            <Site url={contact.linkedin.href} />
          </dd>
        </div>
        <div>
          <dt>GitHub</dt>
          <dd>
            <Site url={contact.github.href} />
          </dd>
        </div>
      </dl>
      <p>
        <a href={`./${CONTACT_FILE}`} download>
          {ui.saveContact[lang]}
        </a>
      </p>
      <p>
        <Rich text={profile.availability[lang]} />
      </p>
    </>
  );
}

function Bullets({ items, lang }: { items: readonly Localized[]; lang: Lang }) {
  if (items.length === 0) return null;
  return (
    <ul className="bullets">
      {items.map((item) => (
        <li key={item.en}>
          <Rich text={item[lang]} />
        </li>
      ))}
    </ul>
  );
}

/** A link that reads as its address, without the protocol. */
function Site({ url }: { url: string }) {
  return (
    <a href={url}>
      <Address
        text={url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}
      />
    </a>
  );
}
