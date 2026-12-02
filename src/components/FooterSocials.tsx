import { organizationProfiles } from '../content/organization-profiles';

const profiles = [
  {
    name: 'Facebook',
    href: organizationProfiles.facebook,
    icon: <path d="M13.7 22v-9h3.05l.5-3.5H13.7V7.2c0-1.05.3-1.7 1.8-1.7h1.85V2.35A23 23 0 0 0 14.65 2C12 2 10.2 3.6 10.2 6.45V9.5H7V13h3.2v9h3.5Z"/>,
  },
  {
    name: 'Instagram',
    href: organizationProfiles.instagram,
    icon: <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/>
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/>
      <circle cx="17.5" cy="6.5" r="1.25"/>
    </>,
  },
  {
    name: 'LinkedIn',
    href: organizationProfiles.linkedin,
    icon: <>
      <circle cx="5.6" cy="5.4" r="1.8"/>
      <path d="M4 8.8h3.3V20H4zm5.8 0H13v1.55c.75-1.15 1.85-1.85 3.5-1.85 3.2 0 4.5 2 4.5 5.5v6h-3.3v-5.55c0-1.8-.35-3.05-2.05-3.05-1.75 0-2.55 1.2-2.55 3.2V20H9.8V8.8Z"/>
    </>,
  },
  {
    name: 'Google Cégprofil',
    href: organizationProfiles.google,
    icon: <>
      <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      <circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" strokeWidth="2"/>
    </>,
  },
];

export function FooterSocials() {
  return (
    <nav className="footer-socials" aria-label="Üzleti profilok">
      {profiles.map(({ name, href, icon }) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={name + ' (új lapon)'}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">{icon}</svg>
        </a>
      ))}
    </nav>
  );
}
