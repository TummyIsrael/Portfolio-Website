// app/page.tsx - Enhanced Version
import { Navbar, Hero, ProjectCard, SkillsSection } from "@/components/Portfolio";
import { ContactSection } from "@/components/ContactSection";
import { RotatingTicker } from "@/components/RotatingTicker";
import { PROJECTS } from "@/constants";

export default function Home() {
  return (
    <main className="min-h-screen pb-10 md:pb-20">
      <Navbar />
      <Hero />

      <RotatingTicker variant="bar" />
      
      {/* Featured Projects Section */}
      <section id="projects" className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-32">
        {/* Section Header */}
        <div className="mb-10 md:mb-20 relative">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-xs font-black tracking-widest text-emerald-400 uppercase mb-4 md:mb-6">
                Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-7xl font-black tracking-tighter text-white">
                Featured Work
              </h2>
            </div>
            <p className="text-zinc-400 text-base sm:text-lg max-w-md">
              Four live products spanning secure voting, private media storage, note-taking, and smart traffic management.
            </p>
          </div>
          
          {/* Decorative Line */}
          <div className="mt-8 md:mt-12 h-px w-full bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 md:gap-10">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* Background Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] md:w-[600px] md:h-[600px] bg-blue-500/5 rounded-full blur-[100px] md:blur-[150px] -z-10" />
      </section>

      <SkillsSection />

      {/* Process Section */}
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-32">
        <div className="mb-10 md:mb-20 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-xs font-black tracking-widest text-emerald-400 uppercase mb-4 md:mb-6">
            How I Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-7xl font-black tracking-tighter text-white mb-4 md:mb-6">
            My Process
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto px-2">
            A systematic approach to delivering exceptional results
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            {
              number: "01",
              title: "Discovery",
              description: "Understanding your goals, challenges, and target audience through in-depth research and analysis.",
              icon: "🔍"
            },
            {
              number: "02",
              title: "Strategy",
              description: "Creating a comprehensive plan that aligns technical solutions with business objectives.",
              icon: "🎯"
            },
            {
              number: "03",
              title: "Execution",
              description: "Building scalable, performant solutions with clean code and best practices.",
              icon: "⚡"
            },
            {
              number: "04",
              title: "Delivery",
              description: "Deploying, testing, and iterating to ensure exceptional quality and user experience.",
              icon: "🚀"
            }
          ].map((step, index) => (
            <div 
              key={step.number}
              className="glass glass-card group relative rounded-3xl md:rounded-[2.5rem] p-6 sm:p-8 overflow-hidden"
              style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both` }}
            >
              {/* Number Badge */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <span className="text-xs font-black text-emerald-500">{step.number}</span>
              </div>

              {/* Icon */}
              <div className="text-5xl mb-6 transition-transform duration-500 group-hover:scale-110">
                {step.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-emerald-400 transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-500 leading-relaxed">
                {step.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500/0 via-emerald-500/50 to-emerald-500/0 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </section>

      <ContactSection />

      {/* Footer */}
      <footer className="relative mx-auto max-w-7xl px-4 sm:px-6 py-10 md:py-16">
        <div className="glass rounded-3xl md:rounded-[3rem] p-6 sm:p-8 md:p-12">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-center">
            {/* Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-black text-white mb-2">Israel Tumininu</h3>
              <p className="text-sm text-zinc-500">Full Stack Engineer</p>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
              {['About', 'Projects', 'Skills', 'Contact'].map((link) => (
                <a 
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm font-bold tracking-widest text-zinc-600 uppercase transition-colors hover:text-emerald-400"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {[
                { name: 'GitHub', url: 'https://github.com/TummyIsrael' },
                { name: 'LinkedIn', url: 'https://linkedin.com/in/yourusername' },
                { name: 'Twitter', url: 'https://twitter.com/yourusername' }
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center transition-all duration-300 hover:bg-emerald-500/10 hover:border-emerald-500/30 hover:scale-110"
                  aria-label={social.name}
                >
                  <span className="text-zinc-500 hover:text-emerald-400 transition-colors text-sm">
                    {social.name[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/5 text-center">
            <p className="text-sm text-zinc-600">
              © {new Date().getFullYear()} Israel Tumininu. Crafted with precision and passion.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
