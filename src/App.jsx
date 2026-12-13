import Features from "./components/Features.jsx";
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
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <ForYou />
      </main>
    </>
  );
}

export default App;
