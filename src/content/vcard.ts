import { contact, profile } from './profile';
import { SITE_URL } from './site';

/** The contact card, in the format every phone and mail program understands. */
export function vcard(): string {
  const { name, givenName, familyName, title } = profile;
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${familyName};${givenName};;;`,
    `FN:${name}`,
    `TITLE:${title.en}`,
    `TEL:${contact.phone.href.replace('tel:', '')}`,
    `EMAIL:${contact.email}`,
    `URL:${SITE_URL}`,
    `URL:${contact.linkedin.href}`,
    `URL:${contact.github.href}`,
    'END:VCARD',
    '',
  ];
  return lines.join('\r\n');
}
