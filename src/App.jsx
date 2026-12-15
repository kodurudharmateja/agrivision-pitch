import usePresentation from './hooks/usePresentation.js';
import Header from './components/Header.jsx';
import PresenterControls from './components/PresenterControls.jsx';
import Hero from './components/Hero.jsx';
import Problem from './components/Problem.jsx';
import Solution from './components/Solution.jsx';
import Product from './components/Product.jsx';
import DataSection from './components/DataSection.jsx';
import SoilWhy from './components/SoilWhy.jsx';
import Soil from './components/Soil.jsx';
import SoilAI from './components/SoilAI.jsx';
import SoilCompare from './components/SoilCompare.jsx';
import SoilField from './components/SoilField.jsx';
import TechStack from './components/TechStack.jsx';
import Architecture from './components/Architecture.jsx';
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
        <SoilWhy />
        <Soil />
        <SoilAI />
        <SoilCompare />
        <SoilField />
        <TechStack />
        <Risks />
        <Future />
        <Architecture />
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
