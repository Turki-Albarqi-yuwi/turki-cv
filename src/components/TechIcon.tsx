import { assetUrl } from '../utils/asset';

export type TechIconName =
  | 'python'
  | 'go'
  | 'typescript'
  | 'bash'
  | 'pinescript'
  | 'postgresql'
  | 'mysql'
  | 'antigravity'
  | 't3code'
  | 'opencode'
  | 'kimi'
  | 'piagent'
  | 'linux'
  | 'server'
  | 'cloud'
  | 'opensource'
  | 'git'
  | 'github'
  | 'lazygit'
  | 'terminal';

const LOGO_SRC: Record<TechIconName, string> = {
  python: '/logos/python.svg',
  go: '/logos/go.svg',
  typescript: '/logos/typescript.svg',
  bash: '/logos/bash.svg',
  pinescript: '/logos/pinescript.svg',
  postgresql: '/logos/postgresql.svg',
  mysql: '/logos/mysql.svg',
  antigravity: '/logos/antigravity.png',
  t3code: '/logos/t3code.svg',
  opencode: '/logos/opencode.svg',
  kimi: '/logos/kimi.svg',
  piagent: '/logos/pi-agent.svg',
  linux: '/logos/linux.svg',
  server: '/logos/redhat.svg',
  cloud: '/logos/aws.svg',
  opensource: '/logos/opensource.svg',
  git: '/logos/git.svg',
  github: '/logos/github.svg',
  lazygit: '/logos/git.svg',
  terminal: '/logos/terminal.svg',
};

const INVERT_ON_DARK = new Set<TechIconName>(['github']);
const INVERT_ON_LIGHT = new Set<TechIconName>(['kimi']);
const ROUNDED_BADGE = new Set<TechIconName>(['t3code', 'opencode']);

interface Props {
  name: TechIconName;
  className?: string;
  onLightSurface?: boolean;
}

export default function TechIcon({
  name,
  className = 'h-5 w-5 shrink-0 object-contain',
  onLightSurface = false,
}: Props) {
  const src = assetUrl(LOGO_SRC[name] ?? '/logos/terminal.svg');
  const invertDarkClass =
    !onLightSurface && INVERT_ON_DARK.has(name) ? 'logo-invert-dark' : '';
  const invertLightClass = INVERT_ON_LIGHT.has(name)
    ? onLightSurface
      ? 'invert hue-rotate-180'
      : 'logo-invert-light'
    : '';
  const roundedClass = ROUNDED_BADGE.has(name) ? 'rounded-[4px]' : '';

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={`${className} ${invertDarkClass} ${invertLightClass} ${roundedClass}`.trim()}
    />
  );
}
