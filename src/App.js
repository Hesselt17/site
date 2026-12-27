import { lazy, Suspense } from "react";
import { BrowserRouter, Link, Route } from "react-router-dom";
import Compass from "./Compass";

const Globe = lazy(() => import("./Globe"));

const Page = ({ title, children }) => (
  <main className="page">
    <Link to="/" aria-label="Home">←</Link>
    <h1>{title}</h1>
    {children}
  </main>
);

const App = () => (
  <BrowserRouter>
    <Route exact path="/"><Compass /></Route>
    <Route path="/AboutMe">
      <Page title="About">
        <img className="photo" src="/tommy.jpg" alt="Tommy Hessel" />
        <p>
          I'm a product manager at Scale AI in San Francisco, where I build the tools needed to deliver pre-, mid-, and
          post-training data across GenAI, Enterprise, and Robotics. Recent work includes 3D radiology viewers, digital
          ECG calipers, and rubrics for grading medical answers.
        </p>
        <p>
          Before that, I spent 3.5 years in EY‑Parthenon's Software Strategy Group in Boston, advising on product and
          technology across defense, energy, government, and software. I worked on 20+ due diligences and led the team
          behind an internal tool with 60,000 users.
        </p>
        <p>
          I'm a native Texan and studied computer science, energy, and economics at Duke, where I was{" "}
          <a href="https://today.duke.edu/2020/08/duke-2020-convocation-tommy-hessel-student-body-president">student body president</a>.
          I also helped research an{" "}
          <a href="https://www.bushcenter.org/publications/the-innovation-impact-of-u-s-universities">innovation ranking of U.S. universities</a>{" "}
          with the George W. Bush Presidential Center.
        </p>
        <p>
          I'm also a licensed private pilot (single-engine land). When I'm not flying, I enjoy hiking (ideally in Alaska),
          training for Ironmans, fly fishing, 3D printing, and watching Jeopardy.
        </p>
        <dl>
          <dt>2026–Present</dt><dd>Product Manager, Scale AI</dd>
          <dt>2025–26</dt><dd>Strategic Projects Lead, Scale AI</dd>
          <dt>2021–25</dt><dd>Consultant, EY‑Parthenon</dd>
          <dt>2017–21</dt><dd>Computer Science, Energy & Environment, Economics, Duke</dd>
        </dl>
        <p><a href="https://www.linkedin.com/in/tommy-hessel/">LinkedIn</a></p>
      </Page>
    </Route>
    <Route path="/Energy">
      <Page title="Energy">
        <h2>Smart HVAC</h2>
        <p>
          Buildings heat and cool empty rooms. Using Wi-Fi data to estimate occupancy in Duke's Grainger Hall, we
          found that smarter HVAC scheduling could cut its HVAC energy use by an estimated 23.2% and its carbon footprint by 19.6%.
        </p>
        <cite>
          Hessel, T., Ives, L., Jiang, I., Kochansky, J., Lamb, E., Picone, F., & Williams, B. (2021).{" "}
          <a href="https://sites.duke.edu/adhoc_energy__environment_/files/2021/05/SmartHVAC-Final.pdf">
            Smart HVAC: Applying Wi-Fi Occupancy Data to HVAC Scheduling
          </a>
          . Bass Connections in Energy, Duke University.
        </cite>
      </Page>
    </Route>
    <Route path="/Projects">
      <Page title="Projects">
        <h2>PSI Bench</h2>
        <p>
          Personal Superintelligence Bench tests whether AI assistants can act for one person, inside their own apps,
          over days and weeks. I contributed to the benchmark and built the website.
        </p>
        <cite><a href="https://psi-benchmark.com/psi-bench">psi-benchmark.com</a>. Scale AI, 2026.</cite>
        <h2>The Innovation Impact of U.S. Universities</h2>
        <p>
          A George W. Bush Institute report ranking 195 research institutions on how well they turn research into
          innovation. I helped with the research as a Duke undergraduate.
        </p>
        <cite>
          Clark, J. H. C., Blackwell, C. T., Murri, K., Overton, D., Nijhawan, V., & Ingram, S. (2020).{" "}
          <a href="https://www.bushcenter.org/publications/the-innovation-impact-of-u-s-universities">
            The Innovation Impact of U.S. Universities: Rankings and Policy Conclusions
          </a>
          . George W. Bush Institute and Opus Faveo Innovation Development.
        </cite>
      </Page>
    </Route>
    <Route path="/Wander"><Page title="Wander"><Suspense fallback={null}><Globe /></Suspense></Page></Route>
  </BrowserRouter>
);

export default App;
