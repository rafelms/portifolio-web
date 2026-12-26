import { Github, Linkedin, Instagram, Mail } from 'lucide-react';

export const CONTACT_EMAIL_URL = 'mailto:menezesrafaelsantana@gmail.com?subject=Contato%20via%20Portf%C3%B3lio';

// Fonte única dos contatos usados no Hero e no Footer
const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rafael-menezes-de-santana-344802234/',
    Icon: Linkedin,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/rafelms',
    Icon: Github,
  },
  {
    name: 'E-mail',
    href: CONTACT_EMAIL_URL,
    Icon: Mail,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/rafel.ms/',
    Icon: Instagram,
  },
];

export function SocialLinks({ className, linkClassName }) {
  return (
    <div className={className}>
      {SOCIAL_LINKS.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          // mailto: abre o programa de e-mail; nova aba só para links externos
          {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}
          aria-label={name}
          title={name}
          className={linkClassName}
        >
          <Icon size={24} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
