import { about } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about">
      <div className="pixel-box">
        <h2>ABOUT ME</h2>
        <p>{about.intro}</p>
        <br />
        <p>{about.passion}</p>
      </div>
    </section>
  );
}
