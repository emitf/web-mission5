import { useTheme } from "./hooks/useTheme.js";

function App() {
  // Applies the saved (or system) light / dark theme.
  // The toggle button arrives with the header in the next stage.
  useTheme();

  // The landing page sections (header, hero, features...) go here.
  return <main className="mx-auto max-w-page px-5 md:px-8" />;
}

export default App;
