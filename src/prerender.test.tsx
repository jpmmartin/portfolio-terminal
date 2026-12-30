import { act, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest';
import { experience } from './content/experience';
import { formatPeriod, inLang } from './content/format';
import { contact, education, leadership, profile } from './content/profile';
import { pluginsNote, projects } from './content/projects';
import { CONTACT_FILE, SITE_URL } from './content/site';
import { leadershipOnPaper, skills } from './content/skills';
import { LANGS } from './content/types';
import { ui } from './content/ui';
import { files, renderDocument } from './prerender';
import { texts } from './test-texts';

/** Puts one of the HTML files in the document, as a browser would. */
function open(path: string) {
  const { lang, head, body } = renderDocument(path);
  document.documentElement.lang = lang;
  document.head.innerHTML = head;
  document.body.innerHTML = body;
}

const canonical = () => document.querySelector('link[rel="canonical"]');
const hrefs = () =>
  screen.getAllByRole('link').map((link) => link.getAttribute('href'));

describe.each(LANGS)('the page in %s', (lang) => {
  const other = lang === 'en' ? 'es' : 'en';

  beforeEach(() => {
    open(`/${lang}/index.html`);
  });

  it('says which language it is in, and where the other one is', () => {
    expect(document.documentElement).toHaveAttribute('lang', lang);
    expect(canonical()).toHaveAttribute('href', `${SITE_URL}${lang}/`);
    expect(document.title).toContain('Juan Pablo Moreno Martín');
    expect(document.title).toContain(ui.resume[lang]);
    expect(hrefs()).toContain(`../${other}/`);
    expect(hrefs()).toContain(`../?lang=${lang}`);
    expect(document.querySelector('meta[property="og:image"]')).toHaveAttribute(
      'content',
      `${SITE_URL}${lang === 'en' ? 'og.png' : 'og-es.png'}`,
    );
  });

  it('says on the cover which roles are sought and how to make contact', () => {
    // On paper there is no other place for it: the footer is not printed.
    const cover = screen.getByRole('banner');
    expect(cover).toHaveTextContent('jpmmartin.github.io/portfolio-terminal');
    expect(cover).toHaveTextContent(profile.availability[lang]);
    for (const { label } of [contact.phone, contact.linkedin, contact.github]) {
      expect(cover).toHaveTextContent(label);
    }
    expect(cover).toHaveTextContent(contact.email);
  });

  it('has everything there is in the content', () => {
    /** All the texts of some content, in the place where they are read. */
    const has = (place: Element | null, content: unknown) => {
      for (const text of texts(content)) {
        expect(place).toHaveTextContent(text[lang].replaceAll('**', ''));
      }
    };
    const itemOf = (name: string) =>
      screen.getByRole('heading', { name }).closest('li');

    // `focus` sums up in the terminal what the page tells job by job.
    const about = { ...profile, focus: [] };
    has(document.body, [about, leadership, education, pluginsNote, skills]);
    // The one for the paper, where the section of its name is not printed.
    has(document.querySelector('.on-paper dd'), leadershipOnPaper.skills);
    expect(document.body).toHaveTextContent(education.years);
    for (const { company, stack, url, location, ...job } of experience) {
      has(itemOf(company), job);
      for (const each of [...stack, formatPeriod(job, lang)]) {
        expect(itemOf(company)).toHaveTextContent(each);
      }
      if (location) expect(itemOf(company)).toHaveTextContent(location);
      if (url) expect(hrefs()).toContain(url);
    }
    for (const { name, stack, repo, ...project } of projects) {
      has(itemOf(name), project);
      for (const each of stack) expect(itemOf(name)).toHaveTextContent(each);
      expect(hrefs()).toContain(repo);
    }
    for (const skill of skills.flatMap((group) => group.skills)) {
      expect(document.body).toHaveTextContent(inLang(skill, lang));
    }
  });

  it('gives every way to make contact', () => {
    const footer = within(screen.getByRole('contentinfo'));
    const channels = [contact.phone, contact.linkedin, contact.github];
    for (const { label, href } of channels) {
      expect(footer.getByRole('link', { name: label })).toHaveAttribute(
        'href',
        href,
      );
    }
    expect(footer.getByRole('link', { name: contact.email })).toHaveAttribute(
      'href',
      `mailto:${contact.email}`,
    );
    expect(
      footer.getByRole('link', { name: ui.saveContact[lang] }),
    ).toHaveAttribute('href', `../${CONTACT_FILE}`);
  });

  it('has one main heading, and no level is skipped', () => {
    const levels = screen
      .getAllByRole('heading')
      .map((heading) => Number(heading.tagName.slice(1)));
    expect(levels.filter((level) => level === 1)).toHaveLength(1);
    levels.reduce((previous, level) => {
      expect(level).toBeLessThanOrEqual(previous + 1);
      return level;
    }, 0);
  });
});

describe('the buttons of the page', () => {
  it('appear with the script, and change the theme and print', async () => {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    open('/en/index.html');
    const print = vi.spyOn(window, 'print').mockImplementation(() => {
      window.dispatchEvent(new Event('beforeprint'));
    });
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    await import('./page/page');

    const theme = screen.getByRole('button', { name: ui.switchTheme.en });
    theme.click();
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(localStorage.getItem('theme')).toBe('light');
    theme.click();
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

    const button = screen.getByRole('button', { name: ui.print.en });
    button.click();
    expect(print).toHaveBeenCalledOnce();
    vi.advanceTimersByTime(2000);
    expect(screen.getByText(ui.noPrint.en)).not.toBeVisible();

    // The browser inside another app, which does nothing.
    print.mockReturnValue();
    button.click();
    vi.advanceTimersByTime(2000);
    expect(screen.getByText(ui.noPrint.en)).toBeVisible();
    // It was only slow.
    window.dispatchEvent(new Event('beforeprint'));
    expect(screen.getByText(ui.noPrint.en)).not.toBeVisible();
  });
});

describe('the terminal', () => {
  // Each test is a first visit, and its script runs again.
  beforeEach(() => {
    vi.resetModules();
    history.replaceState(null, '', '/');
  });

  /** Runs the script of the HTML, which setting `innerHTML` does not. */
  function runScript() {
    const script = document.createElement('script');
    script.text =
      document.querySelector('script:not([type])')?.textContent ?? '';
    document.head.append(script);
  }

  it('starts in the theme and the language of the last visit', async () => {
    localStorage.setItem('theme', 'light');
    localStorage.setItem('lang', 'es');
    // With a slash too many, the address still opens.
    history.replaceState(null, '', `${location.origin}//`);
    open('/index.html');
    runScript();
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(document.documentElement).toHaveAttribute('lang', 'es');

    // The browser goes back to it as it was, and the theme has changed since.
    localStorage.setItem('theme', 'dark');
    window.dispatchEvent(new Event('pageshow'));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

    // It asks for the language that it is about to start in.
    screen.getByRole('button', { name: '9 Español' }).click();
    await act(() => import('./terminal/main'));
    expect(screen.getByRole('log')).toHaveTextContent('Líder técnico');
    expect(location.search).toBe('?lang=es');
  });

  it('is not for the browser to translate, and the page is', () => {
    const meta = () => document.querySelector('meta[content="notranslate"]');
    open('/index.html');
    expect(document.getElementById('root')).toHaveAttribute('translate', 'no');
    expect(meta()).toBeInTheDocument();
    open('/en/index.html');
    expect(meta()).not.toBeInTheDocument();
    const kept = [...document.querySelectorAll('[translate="no"]')];
    expect(kept).not.toHaveLength(0);
    for (const { textContent } of kept) {
      expect(JSON.stringify(contact), 'an address').toContain(textContent);
    }
  });

  it('goes on from what was scrolled and pressed before it worked', async () => {
    const scrollTo = vi.spyOn(Element.prototype, 'scrollTo');
    open('/index.html');
    runScript();
    screen.getByRole('main').scrollTop = 120;
    const press = (...names: string[]) => {
      for (const name of names) screen.getByRole('button', { name }).click();
    };
    press('9 Español', '9 Español');
    press('4 Projects', '0 Contact', '4 Projects');
    expect(screen.getByRole('log')).not.toHaveTextContent('MerchantFlow');

    await act(() => import('./terminal/main'));
    expect(scrollTo).toHaveBeenCalledWith({ top: 120, behavior: 'instant' });
    expect(screen.getByRole('log')).toHaveTextContent('Continuamos en español');
    expect(screen.getByRole('log')).toHaveTextContent('4 proyectos');
    const last = screen.getAllByRole('button', { name: /^404/ }).at(-1);
    expect(last).toHaveAttribute('aria-expanded', 'true');
  });

  it('sends the visitor to the page if it breaks', async () => {
    const replace = vi.fn();
    vi.stubGlobal('location', { ...location, search: '', replace });
    vi.stubGlobal('reportError', vi.fn());
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', false);
    vi.stubEnv('DEV', false);
    open('/index.html');
    await import('./terminal/main');
    await vi.waitFor(() =>
      expect(document.querySelector('.prerendered')).not.toBeInTheDocument(),
    );

    // What a translator does to every text.
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
    );
    const texts: Node[] = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    for (const text of texts) {
      const font = document.createElement('font');
      font.textContent = text.textContent;
      text.parentNode?.replaceChild(font, text);
    }
    screen.getByRole('button', { name: /^9/ }).click();
    await vi.waitFor(() => expect(replace).toHaveBeenCalledWith('./es/'));
  });

  it('keeps the name in its place when only the text is enlarged', async () => {
    open('/index.html');
    // The window where the script runs, which is not the one of the tests.
    const { jsdom } = globalThis as unknown as { jsdom: { window: Window } };
    vi.spyOn(jsdom.window, 'getComputedStyle').mockReturnValueOnce({
      fontSize: '130px',
    } as CSSStyleDeclaration);
    runScript();
    const { style } = document.documentElement;
    expect(style.getPropertyValue('--text-zoom')).toBe('1.3');

    // It is measured again when the name changes size.
    class ResizeObserver {
      observe: () => void;
      constructor(measure: () => void) {
        this.observe = measure;
      }
    }
    Object.assign(jsdom.window, { ResizeObserver });
    window.dispatchEvent(new Event('load'));
    await vi.waitFor(() =>
      expect(style.getPropertyValue('--text-zoom')).toBe(''),
    );
  });

  it('comes with its first screen, and with links that need no script', () => {
    open('/index.html');
    expect(canonical()).toHaveAttribute('href', SITE_URL);
    expect(document.body).toHaveTextContent('Zonitel');
    // The tests run with JavaScript, so <noscript> is only text here.
    const without = document.querySelector('noscript')?.textContent;
    for (const lang of LANGS) {
      expect(without).toContain(ui.needsScript[lang]);
      expect(without).toContain(`href="./${lang}/"`);
    }
  });
});

describe('the page of the errors', () => {
  it('leads to the terminal and the page from any address', () => {
    const page = files.find(({ fileName }) => fileName === '404.html');
    const { body } = new DOMParser().parseFromString(page!.source, 'text/html');
    const links = [...body.querySelectorAll('a')].map(({ href }) => href);
    expect(links).toEqual([
      `${SITE_URL}?lang=en`,
      `${SITE_URL}en/`,
      `${SITE_URL}?lang=es`,
      `${SITE_URL}es/`,
    ]);
    for (const lang of LANGS) {
      expect(body.textContent).toContain(ui.notFound[lang]);
    }
  });
});

describe('the contact card', () => {
  it('has the phone and the email that the site shows', () => {
    const card = files.find(({ fileName }) => fileName === CONTACT_FILE);
    const lines = card!.source.split('\r\n');
    expect(lines.at(0)).toBe('BEGIN:VCARD');
    expect(lines).toContain('N:Moreno Martín;Juan Pablo;;;');
    expect(lines).toContain(`EMAIL:${contact.email}`);
    expect(contact.phone.label.replace(/[^+\d]/g, '')).toBe(
      lines.find((line) => line.startsWith('TEL:'))?.slice(4),
    );
  });
});
