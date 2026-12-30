import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { contact } from '../content/profile';
import { initialLang } from '../shared/preferences';
import { extensions } from './commands';
import { Terminal } from './Terminal';

const prompt = () => screen.getByRole('textbox');
const bar = (name: string) => screen.getByRole('region', { name });
const output = () => within(screen.getByRole('log'));
const button = (name: string | RegExp) => screen.getByRole('button', { name });
/** What has been asked so far, each one the title of its answer. */
const asked = () =>
  output()
    .getAllByRole('heading', { level: 2 })
    .map((heading) => heading.textContent.replace(/^.*\$ */, ''));

describe('Terminal', () => {
  const user = userEvent.setup();

  beforeEach(() => {
    render(<Terminal initialLang={initialLang('')} />);
  });

  it('opens with the experience, and says the size of the current jobs', () => {
    expect(output().getByText('Zonitel')).toBeVisible();
    expect(output().getByText('~10,000')).toBeVisible();
    expect(screen.getByRole('log')).toHaveTextContent('part-time since');
    expect(output().queryByText(/Mentor engineers/)).not.toBeInTheDocument();
  });

  it('answers a typed command and leaves the line ready for the next', async () => {
    await user.type(prompt(), 'contact{Enter}');
    expect(output().getByRole('link', { name: contact.email })).toHaveAttribute(
      'href',
      `mailto:${contact.email}`,
    );
    expect(prompt()).toHaveValue('');
  });

  it('runs a command from the dial pad and shows how to type it', async () => {
    await user.click(button('4 Projects'));
    expect(asked()).toEqual(['2 experience', '4 projects']);
    expect(output().getByText('MerchantFlow')).toBeVisible();
    expect(button('4 Projects')).toHaveAttribute('aria-current', 'true');
  });

  it('opens and closes a job in its place', async () => {
    const job = () => output().getByRole('button', { name: /^201 Zonitel/ });
    await user.click(job());
    expect(job()).toHaveAttribute('aria-expanded', 'true');
    expect(output().getByText(/Mentor engineers/)).toBeVisible();
    await user.click(job());
    expect(output().queryByText(/Mentor engineers/)).not.toBeInTheDocument();
  });

  it('shows one job by its extension or its name', async () => {
    for (const line of ['203', 'subasta{Enter}', 'experience subasta{Enter}']) {
      await user.type(prompt(), `clear{Enter}${line}`);
      expect(output().getByText(/500,000 vehicles/)).toBeVisible();
      expect(output().queryByText('Zonitel')).not.toBeInTheDocument();
    }
  });

  it('knows each job and project by the name it has on screen', async () => {
    for (const { number, name } of extensions) {
      await user.type(prompt(), `clear{Enter}${name}{Enter}`);
      const shown = output().getByRole('button', { expanded: true });
      expect(shown).toHaveTextContent(`${number} ${name}`);
    }
  });

  it('offers the next section after each one, and a person at the end', async () => {
    await user.click(button('2 Experience'));
    for (const next of ['3', '4', '5', '6', '0']) {
      await user.click(output().getAllByRole('button', { name: next }).at(-1)!);
    }
    expect(output().getAllByRole('heading').at(-1)).toHaveTextContent(
      /contact$/,
    );
  });

  it('moves a repeated answer to the end instead of writing it again', async () => {
    await user.type(prompt(), 'about{Enter}skills{Enter}about{Enter}');
    expect(asked()).toEqual(['2 experience', 'skills', 'about']);
  });

  it('starts in English, and changes everything on screen to Spanish', async () => {
    await user.type(prompt(), 'about{Enter}');
    expect(output().getByText(/I lead software/)).toBeVisible();
    expect(bar('Command line')).toContainElement(prompt());

    await user.type(prompt(), 'lang es{Enter}');
    expect(output().getByText(/Lidero equipos/)).toBeVisible();
    expect(output().queryByText(/I lead software/)).not.toBeInTheDocument();
    expect(output().getByText('Continuamos en español.')).toBeVisible();
    expect(bar('Línea de comandos')).toContainElement(prompt());
    expect(document.documentElement).toHaveAttribute('lang', 'es');
    expect(document.title).toContain('Líder técnico');
    expect(initialLang('')).toBe('es');
    expect(location.search).toBe('?lang=es');
  });

  it('answers in Spanish whoever asks in Spanish, and goes on in it', async () => {
    await user.type(prompt(), 'perfil{Enter}');
    expect(output().getByText(/Lidero equipos/)).toBeVisible();
    expect(initialLang('')).toBe('es');

    // The usual commands are English words in any language.
    await user.type(prompt(), 'contact{Enter}');
    expect(output().getByText('Guardar mi contacto')).toBeVisible();

    await user.type(prompt(), 'english{Enter}');
    expect(output().getByText('Save my contact')).toBeVisible();
  });

  it('leaves for the page in the language that was used', async () => {
    const assign = vi.fn();
    vi.stubGlobal('location', { ...location, assign });
    await user.type(prompt(), 'resume{Enter}currículum{Enter}');
    expect(assign.mock.calls).toEqual([['./en/'], ['./es/']]);
  });

  it('brings into view each answer, but not a new theme or language', async () => {
    const shown = vi.spyOn(Element.prototype, 'scrollIntoView').mockClear();
    await user.type(prompt(), 'skills{Enter}');
    expect(shown.mock.contexts).toEqual([
      output().getByText('skills').closest('section'),
    ]);
    await user.type(prompt(), 'theme{Enter}lang es{Enter}');
    expect(shown).toHaveBeenCalledOnce();
    // With the one already in use, the answer is all there is to see.
    await user.type(prompt(), 'lang es{Enter}theme light{Enter}');
    expect(shown).toHaveBeenCalledTimes(3);
  });

  it('gives the focus to the answer, on a phone, before it is placed', async () => {
    // Only a phone shows the button that brings the keys back.
    vi.spyOn(button('Keys'), 'offsetParent', 'get').mockReturnValue(
      document.body,
    );
    let focused: Element | null = null;
    vi.spyOn(Element.prototype, 'scrollIntoView').mockImplementationOnce(() => {
      focused = document.activeElement;
    });
    await user.type(prompt(), 'skills{Enter}');
    expect(focused).toBe(output().getByText('skills').closest('section'));
  });

  it('moves the text with the page keys and the wheel from anywhere', async () => {
    const text = screen.getByRole('main');
    vi.spyOn(text, 'scrollHeight', 'get').mockReturnValue(1000);
    vi.spyOn(text, 'clientHeight', 'get').mockReturnValue(500);
    const scrollBy = vi.fn();
    text.scrollBy = scrollBy;
    const moved = (top: number) =>
      expect(scrollBy).toHaveBeenLastCalledWith({
        top,
        behavior: 'instant',
      });
    await user.type(prompt(), '{PageDown}');
    moved(450);
    await user.type(prompt(), '{PageUp}');
    moved(-450);
    fireEvent.wheel(button('5 Skills'), { deltaY: 100 });
    moved(100);
  });

  it('clears the output with the pad, the command or Ctrl+L', async () => {
    for (const clear of [
      () => user.click(button('# Clear')),
      () => user.type(prompt(), 'clear{Enter}'),
      () => user.type(prompt(), '{Control>}l{/Control}'),
    ]) {
      await user.type(prompt(), 'skills{Enter}');
      expect(screen.getByRole('log')).not.toBeEmptyDOMElement();
      await clear();
      expect(screen.getByRole('log')).toBeEmptyDOMElement();
    }
  });

  it('explains an unknown command and offers the one that was meant', async () => {
    await user.type(prompt(), 'skils{Enter}');
    expect(output().getByText(/not a valid option/)).toBeVisible();
    await user.click(output().getByRole('button', { name: 'skills' }));
    expect(output().getByText(/FreeSWITCH/)).toBeVisible();
  });

  it('recalls earlier lines with the arrow keys', async () => {
    await user.type(prompt(), 'about{Enter}skills{Enter}');
    await user.type(prompt(), '{ArrowUp}{ArrowUp}');
    expect(prompt()).toHaveValue('about');
    await user.type(prompt(), '{ArrowDown}');
    expect(prompt()).toHaveValue('skills');
    await user.type(prompt(), '{ArrowDown}');
    expect(prompt()).toHaveValue('');
  });

  it('goes back to what was being written after the last of them', async () => {
    await user.type(prompt(), 'skills{Enter}cont{ArrowUp}');
    expect(prompt()).toHaveValue('skills');
    await user.type(prompt(), '{ArrowDown}{ArrowDown}');
    expect(prompt()).toHaveValue('cont');
  });

  it('completes the word with Tab, which leaves only an empty line', async () => {
    await user.type(prompt(), 'exp{Tab}');
    expect(prompt()).toHaveValue('experience');
    await user.keyboard('{Tab}{Enter}');
    expect(asked()).toEqual(['experience']);
    expect(prompt()).toHaveFocus();
    await user.tab();
    expect(prompt()).not.toHaveFocus();
  });

  it('writes in the prompt whatever is typed, wherever the focus is', async () => {
    expect(prompt()).not.toHaveFocus();
    await user.click(button('5 Skills'));
    await user.keyboard('lead');
    expect(prompt()).toHaveFocus();
    expect(prompt()).toHaveValue('lead');
  });

  it('remembers the chosen theme', async () => {
    await user.type(prompt(), 'theme light{Enter}');
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(output().getByText('Light mode on.')).toBeVisible();
  });

  it('puts the keys away to read, and back to choose', async () => {
    const menu = () => button('Keys');
    expect(menu()).toHaveAttribute('aria-expanded', 'true');
    await user.click(button('5 Skills'));
    expect(menu()).toHaveAttribute('aria-expanded', 'false');
    await user.click(menu());
    expect(menu()).toHaveAttribute('aria-expanded', 'true');
  });
});

describe('Dialing', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    render(<Terminal initialLang="en" />);
    return () => vi.useRealTimers();
  });
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  const wait = (time: number) => act(() => vi.advanceTimersByTimeAsync(time));

  it('runs a key at once, without Enter', async () => {
    await user.type(prompt(), '5');
    expect(asked()).toEqual(['2 experience', '5 skills']);
    expect(prompt()).toHaveValue('');
  });

  it('waits a moment after the key that can start an extension', async () => {
    await user.type(prompt(), '4');
    expect(asked()).toEqual(['2 experience']);
    await wait(700);
    expect(asked()).toEqual(['2 experience', '4 projects']);

    await user.type(prompt(), '402');
    expect(asked().at(-1)).toBe('402');
    await wait(700);
    expect(asked()).toHaveLength(3);
  });

  it('takes two quick keys one by one when no extension starts so', async () => {
    await user.type(prompt(), '45');
    expect(asked()).toEqual(['2 experience', '4 projects', '5 skills']);
    await user.type(prompt(), '24');
    expect(asked().at(-1)).toBe('2 experience');
    await wait(700);
    expect(asked().at(-1)).toBe('4 projects');

    await user.type(prompt(), '20');
    await wait(1200);
    expect(prompt()).toHaveValue('20');
    await wait(400);
    expect(asked().at(-1)).toBe('2 experience');
    await wait(1600);
    expect(asked().at(-1)).toBe('0 contact');
    await user.type(prompt(), '405');
    expect(asked().slice(-2)).toEqual(['4 projects', '405']);
    expect(prompt()).toHaveValue('');
  });

  it('leaves in the line what is not only keys', async () => {
    await user.type(prompt(), '2 zonitel{Enter}');
    expect(asked()).toEqual(['2 experience', '2 zonitel']);

    await user.click(prompt());
    await user.paste('1987');
    await user.keyboard('5');
    await wait(700);
    expect(prompt()).toHaveValue('19875');
    expect(asked()).toHaveLength(2);
  });

  it('opens an extension from the pad, or typed slowly', async () => {
    const press = async (...names: string[]) => {
      for (const name of names) await user.click(button(name));
    };
    await press('2 Experience', '0 Contact');
    expect(asked()).toEqual(['2 experience']);
    await press('3 Leadership');
    expect(asked().at(-1)).toBe('203');

    // The key that leaves for the page is also the last one of 207.
    const seven = screen.getByRole('link', { name: '7 Résumé' });
    expect(seven).toHaveAttribute('href', './en/');
    await press('2 Experience', '0 Contact');
    await user.click(seven);
    expect(asked().at(-1)).toBe('207');

    for (const digit of '402') {
      await user.type(prompt(), digit);
      await wait(1200);
    }
    expect(asked().slice(-2)).toEqual(['4 projects', '402']);
  });

  it('forgets the key that an earlier line has replaced', async () => {
    await user.type(prompt(), 'skills{Enter}2{ArrowUp}');
    await wait(700);
    expect(prompt()).toHaveValue('skills');
  });

  it('runs the 0 that no other key follows', async () => {
    await user.click(button('4 Projects'));
    await user.click(button('0 Contact'));
    expect(asked().at(-1)).toBe('4 projects');
    await wait(1600);
    expect(asked().at(-1)).toBe('0 contact');
    // Long after the 4, it does not wait.
    await user.click(button('5 Skills'));
    await user.click(button('0 Contact'));
    expect(asked().at(-1)).toBe('0 contact');
  });

  it('forgets what was being dialed when something else is run', async () => {
    await user.click(button('2 Experience'));
    await user.click(button('0 Contact'));
    await user.type(prompt(), 'skills{Enter}');
    await wait(1600);
    expect(asked()).toEqual(['2 experience', 'skills']);
  });

  it('takes a # after a number as its end, not as the key that clears', async () => {
    await user.type(prompt(), '4#');
    expect(asked().at(-1)).toBe('4 projects');
    await user.type(prompt(), '203#');
    expect(asked()).toEqual(['2 experience', '4 projects', '203']);
    await user.type(prompt(), '0#');
    expect(asked().at(-1)).toBe('0 contact');

    await wait(2000);
    await user.type(prompt(), '#');
    expect(screen.getByRole('log')).toBeEmptyDOMElement();
  });
});
