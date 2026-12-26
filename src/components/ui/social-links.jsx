import { Github, Instagram, Linkedin, Mail } from 'lucide-react';

const CONTACT_EMAIL_URL = 'mailto:menezesrafaelsantana@gmail.com?subject=Contato%20via%20Portf%C3%B3lio';

const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/rafael-menezes-de-santana-344802234/', Icon: Linkedin },
  { name: 'GitHub', href: 'https://github.com/rafelms', Icon: Github },
  { name: 'Instagram', href: 'https://www.instagram.com/rafel.ms/', Icon: Instagram },
];

/** E-mail e redes, usados no contato e na página 404. */
export function ContactLinks({ emailLabel }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <a href={CONTACT_EMAIL_URL} className="button-primary gap-2.5">
        <Mail size={20} strokeWidth={1.75} aria-hidden="true" />
        {emailLabel}
      </a>
      {SOCIAL_LINKS.map(({ name, href, Icon }) => (
        <a key={name} href={href} target="_blank" rel="noreferrer" className="button-secondary gap-2.5">
          <Icon size={20} strokeWidth={1.75} aria-hidden="true" className="text-accent" />
          {name}
        </a>
      ))}
    </div>
  );
}
