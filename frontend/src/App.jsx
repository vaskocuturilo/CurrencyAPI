import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import HeroSection from "./components/sections/HeroSection.jsx";
import FeaturesSection from "./components/sections/FeaturesSection.jsx";
import HowItWorksSection from "./components/sections/HowItWorksSection.jsx";
import BrowsersSection from "./components/sections/BrowsersSection.jsx";
import FaqSection from "./components/sections/FaqSection.jsx";
import GitHubSection from "./components/sections/GitHubSection.jsx";
import InstallSection from "./components/sections/InstallSection.jsx";
import CookieConsentModal from "./components/CookieConsentModal.jsx";

export function App() {
    return (
        <div className="min-h-screen font-sans">
            <Header/>
            <main>
                <HeroSection/>
                <FeaturesSection/>
                <HowItWorksSection/>
                <BrowsersSection/>
                <FaqSection/>
                <GitHubSection/>
                <InstallSection/>
            </main>
            <CookieConsentModal/>
            <Footer/>
        </div>
    );
}

export default App;
