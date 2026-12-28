import InstallButtons from "../common/InstallButtons.jsx";

export function InstallSection() {
    return (
        <section id="install" className="mx-auto max-w-6xl px-6 pb-20">
            <div className="rounded-3xl bg-secondary p-10 text-center md:p-16">
                <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                    Stop converting in your head.
                </h2>
                <p className="mt-3 text-muted-foreground">
                    Free and lightweight for Google Chrome, Firefox, and Edge.
                </p>
                <div className="mt-8 flex justify-center">
                    <InstallButtons/>
                </div>
            </div>
        </section>
    );
}

export default InstallSection;
