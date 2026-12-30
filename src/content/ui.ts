import type { Localized } from './types';

/** Interface texts. What the site says about its author is in the other files. */
export const ui = {
  /** What a phone menu says. After the first one, each sentence ends in a key. */
  welcome: {
    en: 'You’ve reached my portfolio.',
    es: 'Usted se ha comunicado con mi portafolio.',
  },
  everything: {
    en: 'For everything on one page, press',
    es: 'Para verlo todo en una sola página, oprima el',
  },
  reachMe: {
    en: 'To reach a human, press',
    es: 'Para hablar con una persona, oprima el',
  },
  /** Said in the other language, for whoever needs it. */
  otherLanguage: {
    en: 'Para español, oprima el',
    es: 'For English, press',
  },
  nine: { en: 'nueve', es: 'nine' },
  /** After a section, the way to the next one. */
  next: { en: 'For {section}, press', es: 'Para {section}, oprima el' },
  languageChanged: {
    en: 'Continuing in English.',
    es: 'Continuamos en español.',
  },
  themeChanged: {
    dark: { en: 'Dark mode on.', es: 'Modo oscuro activado.' },
    light: { en: 'Light mode on.', es: 'Modo claro activado.' },
  },
  promptLabel: {
    en: 'Type a command or press a key from the menu',
    es: 'Escriba un comando u oprima una tecla del menú',
  },
  commandLine: { en: 'Command line', es: 'Línea de comandos' },
  typeCommand: { en: 'type a command', es: 'escriba un comando' },
  typeHere: { en: 'type here', es: 'escriba' },
  menu: { en: 'Menu', es: 'Menú' },
  keys: { en: 'Keys', es: 'Teclas' },
  pressAKey: {
    en: 'Press a key: no call is made.',
    es: 'Oprima una tecla: no se hace ninguna llamada.',
  },
  aCall: { en: 'This one does place a call.', es: 'Este sí hace una llamada.' },
  openAny: {
    en: 'Open any of them, or type its extension, such as',
    es: 'Abra cualquiera o escriba su extensión, como',
  },
  saveContact: { en: 'Save my contact', es: 'Guardar mi contacto' },
  output: { en: 'Terminal output', es: 'Salida de la terminal' },
  needsScript: {
    en: 'The terminal needs JavaScript. Everything it says is also on one page:',
    es: 'La terminal necesita JavaScript. Todo lo que dice también está en una página:',
  },
  notFound: {
    en: 'The address you have dialed is not in service.',
    es: 'La dirección que usted marcó no está en servicio.',
  },
  notAnOption: {
    en: 'Sorry, that is not a valid option:',
    es: 'Lo sentimos, esa no es una opción válida:',
  },
  didYouMean: { en: 'Did you mean', es: '¿Quiso decir' },
  repeatMenu: {
    en: 'To hear the menu again, press',
    es: 'Para repetir el menú, oprima',
  },
  experience: { en: 'Experience', es: 'Experiencia' },
  leadership: { en: 'Leadership', es: 'Liderazgo' },
  projects: { en: 'Projects', es: 'Proyectos' },
  skills: { en: 'Skills', es: 'Habilidades' },
  education: { en: 'Education and languages', es: 'Educación e idiomas' },
  contact: { en: 'Contact', es: 'Contacto' },
  contract: { en: 'contract', es: 'por contrato' },
  languages: { en: 'Languages', es: 'Idiomas' },
  readCode: { en: 'Read the code on GitHub', es: 'Ver el código en GitHub' },
  email: { en: 'Email', es: 'Correo' },
  phone: { en: 'Phone', es: 'Teléfono' },
  pageOptions: { en: 'Page options', es: 'Opciones de la página' },
  resume: { en: 'Résumé', es: 'Currículum' },
  openTerminal: { en: 'Open the terminal', es: 'Abrir la terminal' },
  switchTheme: { en: 'Light/dark', es: 'Claro/oscuro' },
  print: { en: 'Print or PDF', es: 'Imprimir o PDF' },
  /** Said when nothing seems to happen, which is not certain. */
  noPrint: {
    en: 'If no print window opens, open this page in your browser to print it or save it as a PDF.',
    es: 'Si no se abre la ventana de impresión, abra esta página en su navegador para imprimirla o guardarla en PDF.',
  },
  sourceCode: {
    en: 'Source code for this site',
    es: 'Código fuente de este sitio',
  },
} satisfies Record<string, Localized | Record<string, Localized>>;
