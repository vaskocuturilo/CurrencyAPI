export function Footer() {
    return (
        <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Real-time Currency Converter Extension
        </footer>
    );
}

export default Footer;
