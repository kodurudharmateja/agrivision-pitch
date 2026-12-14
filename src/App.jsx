import usePresentation from './hooks/usePresentation.js';
import Header from './components/Header.jsx';
import PresenterControls from './components/PresenterControls.jsx';
import Hero from './components/Hero.jsx';
import Problem from './components/Problem.jsx';
import Solution from './components/Solution.jsx';
import Product from './components/Product.jsx';
import DataSection from './components/DataSection.jsx';
import Soil from './components/Soil.jsx';
import TechStack from './components/TechStack.jsx';
import Architecture from './components/Architecture.jsx';
import Roadmap from './components/Roadmap.jsx';
import Team from './components/Team.jsx';
import Risks from './components/Risks.jsx';
import Future from './components/Future.jsx';
import Close from './components/Close.jsx';

export default function App() {
  const { current, go, notesOpen, toggleNotes, toggleFullscreen, solid } = usePresentation();
  return (
    <>
      <Header current={current} solid={solid} />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Product />
        <DataSection />
        <Soil />
        <TechStack />
        <Architecture />
        <Roadmap />
        <Team />
        <Risks />
        <Future />
        <Close />
      </main>
      <PresenterControls
        current={current}
        go={go}
        notesOpen={notesOpen}
        toggleNotes={toggleNotes}
        toggleFullscreen={toggleFullscreen}
      />
    </>
  );
}
