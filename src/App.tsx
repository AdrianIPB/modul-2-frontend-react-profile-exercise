import NavBar from "./components/ui/NavBar";
import HeroSection from "./components/section/HeroSection";
import ProfileSection from "./components/section/ProfileSection";
import AttributesSection from "./components/section/AttributesSection";

/* ---PAGE IMPORTS--- */

import "./App.css";

function App() {
  return (
    <>
      <div className="page-wrapper">
        <NavBar />
        <main>
          <HeroSection />
          <ProfileSection />
          <AttributesSection />
        </main>
      </div>
    </>
  );
}

export default App;
