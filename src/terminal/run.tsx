import { createContext, use, type ReactNode } from 'react';

/** Runs a command as if the visitor had typed it. */
export const RunContext = createContext<(command: string) => void>(() => {});

/** A command inside the text, to press instead of typing it. */
export function Run({
  command,
  children = command,
}: {
  command: string;
  children?: ReactNode;
}) {
  const run = use(RunContext);
  return (
    <button type="button" className="run" onClick={() => run(command)}>
      {children}
    </button>
  );
}
