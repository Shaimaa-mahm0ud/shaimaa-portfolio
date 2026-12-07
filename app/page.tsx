import BackgroundRobot from "./components/common/BackgroundRobot";
import Footer from "./components/common/Footer";
import Navbar from "./components/common/Navbar";
import PageFlip from "./components/common/PageFlip";
import RobotArt from "./components/common/RobotArt";
import LoadingScreen from "./components/loading/LoadingScreen";
import About from "./components/sections/About";
import Certificates from "./components/sections/Certificates";
import Contact from "./components/sections/Contact";
import Experience from "./components/sections/Experience";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";

export default function Home() {
  return (
    <>
      <LoadingScreen>
        <RobotArt />
      </LoadingScreen>
      <PageFlip>
        <RobotArt />
      </PageFlip>

      <BackgroundRobot>
        <RobotArt />
      </BackgroundRobot>
      <div id="site">
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Certificates />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
