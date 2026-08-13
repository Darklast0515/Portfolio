"use client";
import Particles from './components/styles/particles';
import About from './components/about';
import Education from './components/education';
import Internship from './components/internship';
import { FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import CurvedLoop from './components/CurvedLoop';


export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-black text-white">
      {/* Background animation */}
      <div className="fixed inset-0 w-full h-screen z-0 pointer-events-none">
        <Particles
          particleColors={["#ffffff"]}
          particleCount={800}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={150}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>

      {/* Scrollable content overlay */}
      <main className="relative z-10 w-full max-w-5xl mx-auto px-4 py-20 flex flex-col gap-16 items-center">
        <p>aaa</p>
        <About />
        <Education />
        <Internship />
        <div className="intro-icons mt-3 flex flex-row justify-center gap-3">
          <a href="https://www.linkedin.com/in/daglas-w-1a1550388" target="_blank" rel="noopener noreferrer" style={{ marginRight: "20px", color: "white" }}>
            <FaLinkedin size={36} />
          </a>
          <a href="mailto:[daglaswalter.edu@gmail.com]" style={{ color: "white" }}>
            <SiGmail size={36} />
          </a>
        </div>

      </main>
      <p className="text-xl flex justify-center text-center text-white/80">Made with</p>
      <CurvedLoop
        marqueeText="React  </>  Typescript XML(.tsx)  </>  TailwindCSS  </>  Next.js  </>  Shadcn UI  </>  ReactBits  </>  CSS  </> "
        speed={1}
        curveAmount={0}
        direction="right"
        interactive
        className=""
      />
    </div>
  );
}
