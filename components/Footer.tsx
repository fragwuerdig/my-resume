export interface FooterProps {
    rightsReservedLabel: string
    links: Array<{ href: string; label: string }>
}

export function Footer({ rightsReservedLabel, links }: FooterProps) {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="w-full border-t border-border bg-surface">
            <div className="container-main py-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-caption">
                    <p>© {currentYear} {rightsReservedLabel}</p>
                    <div className="flex items-center gap-6">
                        {links.map((link) => (
                            <a key={link.href} href={link.href} className="link-underline">
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}
