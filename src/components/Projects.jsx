import { ExternalLink } from "lucide-react";

function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen px-12 py-24 bg-[#092328] text-[#F2F4F1]"
    >

      {/* HEADING */}
      <h1 className="text-6xl font-bold text-[#8BBB92] mb-4">
        Projects.
      </h1>

      <p className="text-[#AFC0BC] text-2xl mb-16">
        Things I've built — from mobile apps to websites.
      </p>

      <div className="space-y-8">

        {/* PROJECT 1 */}
        <div className="bg-[#12544F]/25 rounded-3xl p-7 flex items-center justify-between border border-[#8BBB92]/10 hover:border-[#2A835F]/50 transition-all duration-300">

          <div className="flex gap-10 items-start">

            <h1 className="text-6xl font-bold text-[#2A835F]/50">
              01
            </h1>

            <div>

              <h2 className="text-3xl font-bold mb-3">
                SkillDeal
              </h2>

              <p className="text-[#AFC0BC] text-lg max-w-3xl leading-relaxed mb-5">
                A platform where students exchange skills without money through skill-based matching,
                 requests, messaging, profiles, and gamified XP/achievements.
                 Built with React, Node.js, Express, Prisma, PostgreSQL, and JWT.
              </p>

              <div className="flex gap-4 flex-wrap">

                <span className="px-5 py-2 rounded-xl border border-[#2A835F]/60 text-[#8BBB92]">
                  Node.js
                </span>

                <span className="px-5 py-2 rounded-xl border border-[#2A835F]/60 text-[#8BBB92]">
                  Express
                </span>

                <span className="px-5 py-2 rounded-xl border border-[#2A835F]/60 text-[#8BBB92]">
                  React
                </span>

                <span className="px-5 py-2 rounded-xl border border-[#2A835F]/60 text-[#8BBB92]">
                  PostgreSQL
                </span>

              </div>

            </div>

          </div>

            <a
  href="https://github.com/Keyapandey/SkillDeal"
  target="_blank"
  rel="noopener noreferrer"
  className="border border-[#2A835F]/60 px-8 py-4 rounded-2xl flex items-center gap-3 text-2xl hover:bg-[#2A835F] hover:text-[#F2F4F1] transition-all duration-300"
>
  <ExternalLink size={24} />
  View
</a>

          

        </div>


        {/* PROJECT 2 */}
        <div className="bg-[#12544F]/25 rounded-3xl p-7 flex items-center justify-between border border-[#8BBB92]/10 hover:border-[#2A835F]/50 transition-all duration-300">

          <div className="flex gap-10 items-start">

            <h1 className="text-6xl font-bold text-[#2A835F]/50">
              02
            </h1>

            <div>

              <h2 className="text-3xl font-bold mb-3">
                Ace it
              </h2>

              <p className="text-[#AFC0BC] text-lg max-w-3xl leading-relaxed mb-5">
                A productivity-focused Android app featuring mood-based theme
                changes, grouped task management, Pomodoro timer, streak system,
                and smart work reports to track consistency and productivity.
              </p>

              <div className="flex gap-4 flex-wrap">

                <span className="px-5 py-2 rounded-xl border border-[#2A835F]/60 text-[#8BBB92]">
                  XML
                </span>

                <span className="px-5 py-2 rounded-xl border border-[#2A835F]/60 text-[#8BBB92]">
                  Java
                </span>

                <span className="px-5 py-2 rounded-xl border border-[#2A835F]/60 text-[#8BBB92]">
                  Android Studio
                </span>

              </div>

            </div>

          </div>

          <a
  href="https://github.com/Keyapandey/Productivity__App"
  target="_blank"
  rel="noopener noreferrer"
  className="border border-[#2A835F]/60 px-8 py-4 rounded-2xl flex items-center gap-3 text-2xl hover:bg-[#2A835F] hover:text-[#F2F4F1] transition-all duration-300"
>
  <ExternalLink size={24} />
  View
</a>

        </div>


        {/* PROJECT 3 */}
        <div className="bg-[#12544F]/25 rounded-3xl p-7 flex items-center justify-between border border-[#8BBB92]/10 hover:border-[#2A835F]/50 transition-all duration-300">

          <div className="flex gap-10 items-start">

            <h1 className="text-6xl font-bold text-[#2A835F]/50">
              03
            </h1>

            <div>

              <h2 className="text-3xl font-bold mb-3">
                Abhilekh
              </h2>

              <p className="text-[#AFC0BC] text-lg max-w-3xl leading-relaxed mb-5">
                Abhilekh is a secure digital legal case management system that stores case 
                documents with role-based access, cryptographic integrity verification, and a
                tamper-evident audit trail of every action.
              </p>

              <div className="flex gap-4 flex-wrap">

                

                <span className="px-5 py-2 rounded-xl border border-[#2A835F]/60 text-[#8BBB92]">
                  Ongoing
                </span>

                

              </div>

            </div>

          </div>


        </div>

              {/* PROJECT 4 */}
        <div className="bg-[#12544F]/25 rounded-3xl p-7 flex items-center justify-between border border-[#8BBB92]/10 hover:border-[#2A835F]/50 transition-all duration-300">

          <div className="flex gap-10 items-start">

            <h1 className="text-6xl font-bold text-[#2A835F]/50">
              04
            </h1>

            <div>

              <h2 className="text-3xl font-bold mb-3">
                UNNATI
              </h2>

              <p className="text-[#AFC0BC] text-lg max-w-3xl leading-relaxed mb-5">
               UNNATI is an AI-driven platform that helps rural entrepreneurs evaluate business opportunities in their local area.
It analyzes market feasibility, competition, pricing, and opportunities, then provides suitable financial and government scheme guidance.
              </p>

              <div className="flex gap-4 flex-wrap">

                

                <span className="px-5 py-2 rounded-xl border border-[#2A835F]/60 text-[#8BBB92]">
                  Ongoing
                </span>

                

              </div>

            </div>

          </div>


        </div>


        {/* MORE PROJECTS */}
        <div className="text-center pt-10">

          <p className="text-3xl text-[#AFC0BC]">
            More projects in work —
            <span className="text-[#8BBB92]">
              {" "}
              check back soon!
            </span>
          </p>

        </div>

      </div>

    </section>
  );
}

export default Projects;