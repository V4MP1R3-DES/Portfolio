import { useState } from "react";

const projects = [
  {
    title: "ESP32-S3 IoT System",
    category: "Electronics",
    description:
      "Embedded monitoring system using ESP32-S3, sensors, LEDs and wireless communication.",
    tech: ["ESP32-S3", "IoT", "Sensors", "MQTT"],
    icon: "◈",
  },
  {
    title: "LoRa Communication",
    category: "Embedded",
    description:
      "Long-range wireless communication system using RYLR498 LoRa modules.",
    tech: ["ESP32", "LoRa", "RYLR498"],
    icon: "⌁",
  },
  {
    title: "Autonomous Surface Vehicle",
    category: "Robotics",
    description:
      "Autonomous marine vehicle designed for navigation and controlled propulsion.",
    tech: ["Arduino", "GPS", "IMU", "BLDC"],
    icon: "⌁",
  },
  {
    title: "Precision Farming",
    category: "IoT",
    description:
      "IoT based farming system combining environmental monitoring, irrigation and intelligent recommendations.",
    tech: ["ESP32", "Python", "IoT", "AI"],
    icon: "◉",
  },
  {
    title: "PCB Design",
    category: "Electronics",
    description:
      "Custom PCB design and electronic circuit development using modern EDA tools.",
    tech: ["KiCad", "EasyEDA", "PCB"],
    icon: "▦",
  },
  {
    title: "Creative Design",
    category: "Design",
    description:
      "Posters, branding, social media creatives and digital visual design.",
    tech: ["Figma", "Photoshop", "Illustrator"],
    icon: "✦",
  },
];

const skills = [
  "ESP32",
  "Arduino",
  "Embedded C",
  "C++",
  "Python",
  "IoT",
  "PCB Design",
  "Sensors",
  "Robotics",
  "React",
  "Figma",
  "UI/UX",
  "Graphic Design",
  "MATLAB",
];

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const filters = [
    "All",
    "Electronics",
    "Embedded",
    "Robotics",
    "IoT",
    "Design",
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div className="min-h-screen bg-[#05070a] text-white overflow-x-hidden">

      {/* BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,255,255,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,255,0.3) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />

        <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-violet-500/10 blur-[140px] rounded-full" />
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#05070a]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          <a
            href="#home"
            className="text-xl font-black tracking-widest"
          >
            Arghya<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <a href="#about" className="hover:text-cyan-400 transition">ABOUT</a>
            <a href="#projects" className="hover:text-cyan-400 transition">PROJECTS</a>
            <a href="#skills" className="hover:text-cyan-400 transition">SKILLS</a>
            <a href="#design" className="hover:text-cyan-400 transition">DESIGN</a>
            <a href="#contact" className="hover:text-cyan-400 transition">CONTACT</a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-cyan-400 text-2xl"
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-white/10 px-6 py-5 space-y-4 bg-[#05070a]">
            <a href="#about" onClick={() => setMenuOpen(false)} className="block text-gray-300">
              ABOUT
            </a>
            <a href="#projects" onClick={() => setMenuOpen(false)} className="block text-gray-300">
              PROJECTS
            </a>
            <a href="#skills" onClick={() => setMenuOpen(false)} className="block text-gray-300">
              SKILLS
            </a>
            <a href="#design" onClick={() => setMenuOpen(false)} className="block text-gray-300">
              DESIGN
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="block text-gray-300">
              CONTACT
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative min-h-screen flex items-center px-6 pt-20"
      >
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <div className="inline-flex items-center gap-3 border border-cyan-400/30 bg-cyan-400/5 px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              <span className="text-cyan-300 text-sm">
                ELECTRONICS × DESIGN
              </span>
            </div>

            <p className="text-gray-500 tracking-[0.3em] text-sm mb-5">
              HELLO, I'M
            </p>

            <h1 className="text-6xl sm:text-7xl lg:text-7xl font-black leading-none">
              ARGHYA SAHA
              <span className="text-cyan-400">.</span>
            </h1>

            <h2 className="text-2xl sm:text-3xl text-gray-300 mt-6">
              Electronics Engineer
              <span className="text-cyan-400"> + </span>
              Creative Designer
            </h2>

            <p className="text-gray-400 max-w-xl mt-7 text-lg leading-relaxed">
              I build embedded systems, IoT projects and robotics systems,
              while turning ideas into visual experiences through graphic
              design and UI/UX.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="#projects"
                className="px-7 py-4 bg-cyan-400 text-black font-bold rounded-lg hover:bg-cyan-300 transition"
              >
                VIEW PROJECTS
              </a>

              <a
                href="#contact"
                className="px-7 py-4 border border-white/20 rounded-lg hover:border-cyan-400 hover:text-cyan-400 transition"
              >
                CONTACT ME
              </a>
            </div>
          </div>

          {/* CIRCUIT VISUAL */}
          <div className="relative hidden lg:block">
            <div className="relative w-125 h-125 mx-auto">

              <div className="absolute inset-10 border border-cyan-400/30 rounded-3xl rotate-3" />

              <div className="absolute inset-20 border border-violet-400/30 rounded-2xl -rotate-3" />

              <div className="absolute inset-32 border border-cyan-400/40 rounded-xl flex items-center justify-center">

                <div className="w-32 h-32 border border-cyan-300/50 bg-cyan-400/5 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl text-cyan-400">ESP32</div>
                    <div className="text-xs text-gray-500 mt-2">
                      CORE
                    </div>
                  </div>
                </div>

              </div>

              {/* Circuit points */}
              <div className="absolute top-12 left-24 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_20px_#22d3ee]" />
              <div className="absolute top-32 right-10 w-3 h-3 bg-violet-400 rounded-full shadow-[0_0_20px_#a78bfa]" />
              <div className="absolute bottom-24 left-10 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_20px_#22d3ee]" />
              <div className="absolute bottom-10 right-32 w-3 h-3 bg-violet-400 rounded-full shadow-[0_0_20px_#a78bfa]" />

              {/* Circuit lines */}
              <div className="absolute top-[58px] left-[108px] w-[130px] h-px bg-cyan-400/50" />
              <div className="absolute top-[138px] right-[42px] w-[110px] h-px bg-violet-400/50 rotate-90" />
              <div className="absolute bottom-[120px] left-[45px] w-[120px] h-px bg-cyan-400/50 rotate-45" />
              <div className="absolute bottom-[55px] right-[115px] w-[120px] h-px bg-violet-400/50" />

            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="mb-16">
            <p className="text-cyan-400 text-sm tracking-[0.3em] mb-4">
              01 / ABOUT
            </p>

            <h2 className="text-4xl md:text-6xl font-bold">
              Engineering meets
              <span className="text-cyan-400"> creativity.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="border border-white/10 bg-white/[0.03] rounded-2xl p-8 hover:border-cyan-400/40 transition">
              <div className="text-cyan-400 text-4xl mb-6">⌬</div>

              <h3 className="text-2xl font-bold mb-4">
                Electronics Engineering
              </h3>

              <p className="text-gray-400 leading-relaxed">
                I work with microcontrollers, sensors, communication systems,
                IoT devices and robotics. My focus is turning hardware ideas
                into working prototypes.
              </p>
            </div>

            <div className="border border-white/10 bg-white/[0.03] rounded-2xl p-8 hover:border-violet-400/40 transition">
              <div className="text-violet-400 text-4xl mb-6">✦</div>

              <h3 className="text-2xl font-bold mb-4">
                Graphic Design
              </h3>

              <p className="text-gray-400 leading-relaxed">
                I create visual identities, posters, social media creatives,
                interfaces and digital experiences. I combine technical
                thinking with visual communication.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="mb-12">
            <p className="text-cyan-400 text-sm tracking-[0.3em] mb-4">
              02 / PROJECTS
            </p>

            <h2 className="text-4xl md:text-6xl font-bold">
              Things I <span className="text-cyan-400">build.</span>
            </h2>
          </div>

          {/* FILTERS */}
          <div className="flex flex-wrap gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full border text-sm transition ${
                  activeFilter === filter
                    ? "bg-cyan-400 text-black border-cyan-400"
                    : "border-white/10 text-gray-400 hover:border-cyan-400 hover:text-cyan-400"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* PROJECT GRID */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredProjects.map((project, index) => (
              <div
                key={project.title}
                className="group border border-white/10 bg-white/[0.03] rounded-2xl overflow-hidden hover:border-cyan-400/50 transition duration-300"
              >

                <div className="h-52 relative bg-gradient-to-br from-cyan-400/10 to-violet-500/10 flex items-center justify-center">

                  <div className="absolute inset-0 opacity-20">
                    <div
                      className="w-full h-full"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
                        backgroundSize: "25px 25px",
                      }}
                    />
                  </div>

                  <div className="relative text-7xl text-cyan-400/80 group-hover:scale-110 transition duration-300">
                    {project.icon}
                  </div>

                  <div className="absolute top-4 right-4 text-xs text-gray-500">
                    0{index + 1}
                  </div>
                </div>

                <div className="p-6">

                  <p className="text-cyan-400 text-xs tracking-widest mb-3">
                    {project.category.toUpperCase()}
                  </p>

                  <h3 className="text-xl font-bold mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs border border-white/10 px-3 py-1 rounded-full text-gray-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="mb-16">
            <p className="text-cyan-400 text-sm tracking-[0.3em] mb-4">
              03 / SKILLS
            </p>

            <h2 className="text-4xl md:text-6xl font-bold">
              My <span className="text-cyan-400">toolbox.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 max-w-5xl">
            {skills.map((skill) => (
              <div
                key={skill}
                className="px-5 py-3 border border-white/10 rounded-xl bg-white/3 text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition"
              >
                {skill}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* DESIGN */}
      <section id="design" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="mb-16">
            <p className="text-violet-400 text-sm tracking-[0.3em] mb-4">
              04 / DESIGN
            </p>

            <h2 className="text-4xl md:text-6xl font-bold">
              Visual <span className="text-violet-400">experiments.</span>
            </h2>

            <p className="text-gray-500 max-w-2xl mt-6">
              A selection of graphic design, branding, UI/UX and visual
              communication work.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

            <div className="aspect-square rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center hover:scale-[1.02] transition">
              <img src="./janmasthami.jpeg" alt="" />
            </div>

            <div className="aspect-square rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center hover:scale-[1.02] transition">
              <img src="./resplandor.jpeg" alt="" />
            </div>

            <div className="aspect-square rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center hover:scale-[1.02] transition">
              <img src="./RRoborumble.jpeg" alt="" />
            </div>

            <div className="aspect-square rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center hover:scale-[1.02] transition">
              <img src="./science.jpeg" alt="" />
            </div>

          </div>

        </div>
      </section>

      {/* CONTACT */}
      {/* CONTACT */}
<section id="contact" className="relative py-32 px-6">
  <div className="max-w-7xl mx-auto">

    <div className="grid lg:grid-cols-2 gap-16 items-center">

      <div className="flex justify-center lg:justify-center lg:items-center">

        <div className="relative">

          {/* Glow */}
          <div className="absolute inset-0 bg-cyan-400/20 blur-[100px] rounded-full" />

          {/* Image frame */}
          <div className="relative w-72 h-80 md:w-80 md:h-96 rounded-3xl border border-cyan-400/30 bg-white/[0.03] overflow-hidden">

            {/* Circuit decoration */}
            <div className="absolute inset-0 pointer-events-none">

              <div className="absolute top-6 left-6 w-16 h-px bg-cyan-400/50" />

              <div className="absolute top-6 left-6 w-px h-16 bg-cyan-400/50" />

              <div className="absolute bottom-6 right-6 w-16 h-px bg-cyan-400/50" />

              <div className="absolute bottom-6 right-6 w-px h-16 bg-cyan-400/50" />

              <div className="absolute top-6 left-6 w-2 h-2 bg-cyan-400 rounded-full" />

              <div className="absolute bottom-6 right-6 w-2 h-2 bg-cyan-400 rounded-full" />

            </div>

            {/* PROFILE IMAGE */}

            <img
              src="/profile.jpeg"
              alt="Profile"
              className="w-full h-full object-cover"
            />

          </div>

          {/* Small label */}
          <div className="absolute -bottom-5 -left-5 px-5 py-3 bg-[#05070a] border border-cyan-400/30 rounded-xl">

            <p className="text-xs text-gray-500">
              STATUS
            </p>

            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-green-400">
                AVAILABLE
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* LEFT SIDE */}
      {/* LEFT SIDE */}
<div>

  <p className="text-cyan-400 text-sm tracking-[0.3em] mb-5">
    05 / CONTACT
  </p>

  <h2 className="text-5xl md:text-7xl font-black leading-tight">
    Let's
    <span className="text-cyan-400"> connect.</span>
  </h2>

  <p className="text-gray-500 max-w-xl mt-7 text-lg leading-relaxed">
    Have a project, collaboration or idea? Feel free to reach out.
    You can contact me directly through email or connect with me
    on LinkedIn and GitHub.
  </p>

  {/* EMAIL */}
  <div className="mt-10 max-w-xl">

    <p className="text-xs tracking-widest text-gray-600 mb-3">
      EMAIL
    </p>

    <div className="flex items-center border border-white/10 bg-white/[0.03] rounded-xl overflow-hidden">

      <div className="flex-1 px-5 py-4 text-gray-300 font-mono text-sm truncate">
        arghyasaha184@gmail.com
      </div>

      <button
        onClick={() => {
          navigator.clipboard.writeText(
            "arghyasaha184@gmail.com"
          );

          const button = document.getElementById("copyEmail");

          button.innerText = "COPIED";

          setTimeout(() => {
            button.innerText = "COPY";
          }, 1500);
        }}
        id="copyEmail"
        className="px-6 py-4 bg-cyan-400 text-black font-bold text-sm hover:bg-cyan-300 transition"
      >
        COPY
      </button>

    </div>

  </div>

  {/* SOCIAL LINKS + CV */}
  <div className="flex flex-wrap gap-4 mt-8">

    <a
      href="https://www.linkedin.com/in/arghya-des-saha/"
      target="_blank"
      rel="noopener noreferrer"
      className="px-6 py-3 border border-white/10 rounded-xl text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition"
    >
      LinkedIn ↗
    </a>

    <a
      href="https://github.com/V4MP1R3-DES"
      target="_blank"
      rel="noopener noreferrer"
      className="px-6 py-3 border border-white/10 rounded-xl text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition"
    >
      GitHub ↗
    </a>

    {/* CV DOWNLOAD */}
    <a
      href="/arghyasahaCV.pdf"
      download
      className="px-6 py-3 bg-cyan-400 text-black rounded-xl font-bold hover:bg-cyan-300 transition flex items-center gap-2"
    >
      Download CV
      <span>↓</span>
    </a>

  </div>

</div>


      {/* RIGHT SIDE */}
      

    </div>

  </div>
</section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 px-6">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-600">

          <p>
            © 2026 V4MP. Built with React.
          </p>

          <p>
            Electronics × Design × Technology
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;