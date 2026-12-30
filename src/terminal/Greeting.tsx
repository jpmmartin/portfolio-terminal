import type { ReactNode } from 'react';
import { contact, profile } from '../content/profile';
import type { Lang } from '../content/types';
import { ui } from '../content/ui';
import { Address } from '../shared/Address';
import { Rich } from '../shared/Rich';
import { Run } from './run';

/** Who this is, and what a phone menu says when it picks up. */
export function Greeting({ lang }: { lang: Lang }) {
  const other: Lang = lang === 'en' ? 'es' : 'en';
  return (
    <div className="greeting">
      <p className="who">
        <strong>
          <Rich text={profile.title[lang]} />
        </strong>{' '}
        <span>{profile.tagline[lang]}</span>{' '}
        <span className="facts">
          <span>
            {profile.facts.map((fact) => fact[lang]).join('\u00a0· ')}
          </span>{' '}
          <a href={`mailto:${contact.email}`}>
            <Address text={contact.email} />
          </a>
        </span>
      </p>
      <p className="wide">
        {ui.welcome[lang]}{' '}
        <Option text={ui.everything[lang]}>
          <Run command="7" />
        </Option>
      </p>
      <p>
        <span className="wide">
          <Option text={ui.reachMe[lang]}>
            <Run command="0" />
          </Option>
        </span>
        <span className="narrow">{ui.pressAKey[lang]}</span>{' '}
        <span lang={other}>
          <Option text={ui.otherLanguage[lang]}>
            <Run command="9">{ui.nine[lang]}</Run>
          </Option>
        </span>
      </p>
    </div>
  );
}

/** `To reach a human, press 0.` */
export function Option({
  text,
  children,
}: {
  text: string;
  children: ReactNode;
}) {
  return (
    <>
      {text} <span className="nowrap">{children}.</span>
    </>
  );
}
