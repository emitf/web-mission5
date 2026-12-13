import CallToAction from "./components/CallToAction.jsx";
import Faq from "./components/Faq.jsx";
import Features from "./components/Features.jsx";
import Footer from "./components/Footer.jsx";
import ForYou from "./components/ForYou.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import { useTheme } from "./hooks/useTheme.js";

function App() {
  // Light / dark theme: applied to <html>, toggled from the header
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {/* Skip link: invisible until you press Tab, then it lets keyboard
          users jump past the header straight to the content. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:rounded-full focus:bg-brand-600 focus:px-5 focus:py-3 focus:font-semibold focus:text-white focus:shadow-lift"
      >
        Skip to content
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <HowItWorks />
        <Features />
        <ForYou />
        <Faq />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}

export default App;
