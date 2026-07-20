'use client';

import Link from 'next/link';
import { Globe, Play, Music2 } from 'lucide-react';
import { NAV_LINKS, SITE_NAME, SOCIAL_LINKS } from '@/lib/constants';

const socialIcons: Record<string, React.ReactNode> = {
  Instagram: <Globe size={18} strokeWidth={1.5} />,
  YouTube: <Play size={18} strokeWidth={1.5} />,
  TikTok: <Music2 size={18} strokeWidth={1.5} />,
};

export default function Footer() {
  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, #1A1A1A 0%, #121212 100%)',
      }}
      className="text-osso/60"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand — takes 5 cols */}
          <div className="md:col-span-5 space-y-5">
            <h3 className="font-titulo text-3xl text-osso font-bold tracking-tight">
              {SITE_NAME}
            </h3>
            <p className="font-corpo text-sm leading-[1.8] max-w-xs font-medium text-osso/80">
              Synthesize Nutrition Science. Are you ready? Suplementos de alta performance com qualidade certificada e pureza incomparável.
            </p>
            {/* Social inline */}
            <div className="flex gap-3 pt-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full border border-osso/[0.12] flex items-center justify-center text-osso/60 hover:border-terracota hover:text-terracota hover:bg-terracota/[0.1] transition-all duration-300"
                >
                  {socialIcons[social.label]}
                </a>
              ))}
            </div>
          </div>

          {/* Links — takes 3 cols */}
          <div className="md:col-span-3 md:col-start-7 space-y-4">
            <h4 className="font-destaque text-[10px] uppercase tracking-[0.25em] text-osso/40 font-bold">
              Navegação
            </h4>
            <nav
              className="flex flex-col gap-2.5"
              aria-label="Links do rodapé"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-corpo font-medium hover:text-terracota transition-colors duration-300 w-fit"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/carrinho"
                className="text-sm font-corpo font-medium hover:text-terracota transition-colors duration-300 w-fit"
              >
                Carrinho
              </Link>
            </nav>
          </div>

          {/* Contact — takes 4 cols */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-destaque text-[10px] uppercase tracking-[0.25em] text-osso/40 font-bold">
              Contato
            </h4>
            <div className="space-y-2.5">
              <p className="text-sm font-corpo font-medium">
                contato@synthesize.com.br
              </p>
              <p className="text-sm font-corpo font-medium">
                www.synthesize.com.br
              </p>
              <p className="text-sm font-corpo font-medium text-osso/50">
                Brasil
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-osso/[0.1] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-corpo font-medium tracking-wider text-osso/40">
            © {new Date().getFullYear()} {SITE_NAME}. Todos os direitos
            reservados.
          </p>
          <p className="text-[11px] font-corpo font-medium tracking-wider text-osso/30">
            Synthesize Nutrition Science. Are you ready?
          </p>
        </div>
      </div>
    </footer>
  );
}
