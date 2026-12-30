import { profile } from '../content/profile';

/** The name, with the last surname across the edge between the two colors. */
export function Name() {
  const space = profile.name.lastIndexOf(' ');
  return (
    <h1 className="name">
      <span>{profile.name.slice(0, space)}</span>{' '}
      <span>{profile.name.slice(space + 1)}</span>
    </h1>
  );
}
