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
  const invertClass = !onLightSurface && INVERT_ON_DARK.has(name) ? 'invert' : '';
  const roundedClass = name === 't3code' ? 'rounded-[4px]' : '';

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={`${className} ${invertClass} ${roundedClass}`.trim()}
    />
  );
}
