import { Hero } from '../components/Hero';
import { Ticker } from '../components/Ticker';
import { About } from '../components/About';
import { Principles } from '../components/Principles';
// import { Timeline } from '../components/Timeline';
import { CTA } from '../components/CTA';

export const Home = () => {
  return (
    <>
      <Hero />
      <Ticker />
      <About />
      <Principles />
      {/* <Timeline /> */}
      <CTA />
    </>
  );
};
export default Home;
