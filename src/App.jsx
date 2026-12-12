import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import { useTheme } from "./hooks/useTheme.js";

function App() {
  // Light / dark theme: applied to <html>, toggled from the header
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
      </main>
    </>
  );
}

export default App;
