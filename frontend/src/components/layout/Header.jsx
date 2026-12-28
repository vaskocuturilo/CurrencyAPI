import {ArrowRightLeft} from "lucide-react";

export function Header() {
    return (
        <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
            <a href="#" className="flex items-center gap-2.5 font-display text-lg font-bold">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                    <ArrowRightLeft size={18}/>
                </span>
                Currency Converter
            </a>
            <nav className="hidden gap-8 text-sm font-medium text-muted-foreground md:flex">
                <a href="#features" className="transition hover:text-foreground">
                    Features
                </a>
                <a href="#how" className="transition hover:text-foreground">
                    How it works
                </a>
                <a href="#faq" className="transition hover:text-foreground">
                    FAQ
                </a>
                <a href="#github" className="transition hover:text-foreground">
                    GitHub
                </a>
            </nav>
            <a
                href="#install"
                className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-accent-foreground transition hover:opacity-90"
            >
                Add to browser
            </a>
        </header>
    );
}

export default Header;
