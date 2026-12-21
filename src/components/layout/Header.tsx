import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import astnLogo from '@/assets/image/astn/ASTN_LOGO.webp';
import { NAV_LINKS } from '@/constants/data';
import { cn } from '@/lib/utils';

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const toggleRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && menuOpen) {
                setMenuOpen(false);
                toggleRef.current?.focus();
            }
        };

        const desktop = window.matchMedia('(min-width: 768px)');
        const closeOnDesktop = () => {
            if (desktop.matches) {
                setMenuOpen(false);
            }
        };

        window.addEventListener('keydown', closeOnEscape);
        desktop.addEventListener('change', closeOnDesktop);
        return () => {
            window.removeEventListener('keydown', closeOnEscape);
            desktop.removeEventListener('change', closeOnDesktop);
        };
    }, [menuOpen]);

    return (
        <header className="fixed inset-x-0 top-0 z-50 w-full">
            <div
                className={cn(
                    'border-b transition-all duration-300',
                    scrolled || menuOpen
                        ? 'border-line bg-ink/82 backdrop-blur-xl'
                        : 'border-transparent bg-ink/35 backdrop-blur-sm'
                )}
            >
                <div className="page-width flex h-[72px] items-center justify-between gap-4">
                    <a
                        href="#home"
                        aria-label="Astatine LAB 홈"
                        onClick={() => setMenuOpen(false)}
                        className="group inline-flex items-center gap-2.5"
                    >
                        <span className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-[9px] bg-surface ring-1 ring-line-strong transition-all duration-300 group-hover:ring-white/35 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.16)]">
                            <img
                                src={astnLogo}
                                alt=""
                                width={20}
                                height={20}
                                className="h-5 w-5 object-contain brightness-0 invert"
                            />
                        </span>
                        <span className="font-display text-[17px] font-bold tracking-tight text-bone">
                            Astatine <span className="font-medium text-mist">LAB</span>
                        </span>
                    </a>

                    <nav
                        aria-label="주요 메뉴"
                        className="hidden items-center gap-1 rounded-full border border-line bg-surface/55 p-1 backdrop-blur-md md:flex"
                    >
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="rounded-full px-4 py-1.5 text-sm text-mist transition-colors duration-200 hover:bg-white/[0.06] hover:text-bone"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <a
                            href="#showcase"
                            className="group relative hidden items-center gap-1.5 overflow-hidden rounded-full bg-bone px-4 py-2 text-xs font-semibold tracking-tight text-ink transition-all duration-300 hover:bg-white hover:shadow-[0_0_24px_rgba(255,255,255,0.28)] sm:inline-flex"
                        >
                            <span>Showcase</span>
                            <ArrowUpRight
                                size={14}
                                aria-hidden="true"
                                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </a>

                        <button
                            ref={toggleRef}
                            type="button"
                            aria-expanded={menuOpen}
                            aria-controls="mobile-navigation"
                            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
                            onClick={() => setMenuOpen((prev) => !prev)}
                            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/70 text-bone transition-colors hover:border-line-strong md:hidden"
                        >
                            {menuOpen ? <X size={18} /> : <Menu size={18} />}
                        </button>
                    </div>
                </div>
            </div>

            <nav
                id="mobile-navigation"
                aria-label="모바일 메뉴"
                hidden={!menuOpen}
                className="border-b border-line bg-ink/96 backdrop-blur-2xl md:hidden"
            >
                <div className="page-width flex flex-col py-3">
                    {NAV_LINKS.map((link, index) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center gap-4 border-b border-line py-4 text-base font-medium text-bone transition-colors last:border-b-0 hover:text-silver"
                        >
                            <span className="font-mono text-[11px] tracking-widest text-dim">
                                0{index + 1}
                            </span>
                            <span>{link.label}</span>
                            <ArrowUpRight size={17} className="ml-auto text-dim" />
                        </a>
                    ))}
                </div>
            </nav>
        </header>
    );
}
