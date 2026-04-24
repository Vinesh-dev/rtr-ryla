import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Award, Lightbulb, Sprout, Users } from "lucide-react"

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 })

  const features = [
    {
      icon: <Award className="h-6 w-6 text-[#1d7a43]" />,
      title: "Leadership With Clarity",
      description: "Structured sessions and guided exercises help students turn potential into confident action.",
    },
    {
      icon: <Users className="h-6 w-6 text-[#1d7a43]" />,
      title: "Meaningful Connections",
      description: "Meet peers, mentors, and changemakers in an environment designed for collaboration.",
    },
    {
      icon: <Lightbulb className="h-6 w-6 text-[#1d7a43]" />,
      title: "Fresh Thinking",
      description: "Challenge assumptions and build practical frameworks for solving modern leadership problems.",
    },
    {
      icon: <Sprout className="h-6 w-6 text-[#1d7a43]" />,
      title: "Personal Momentum",
      description: "Grow with a program that balances inspiration, skill-building, and tangible next steps.",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="relative overflow-hidden py-16 md:py-24">
      <div className="section-shell relative z-10">
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">About RYLA</h2>
          </motion.div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 * index + 0.3 }}
              whileHover={{ y: -6 }}
              className="glass-panel group rounded-[30px] p-6 transition-all duration-300 hover:border-[#8d7340] hover:shadow-[0_30px_80px_rgba(0,0,0,0.24)]"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(217,181,106,0.18),rgba(31,122,81,0.2))] transition-transform duration-300 group-hover:scale-110">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-semibold text-[#f4efe4]">{feature.title}</h3>
              <p className="mt-3 text-base leading-7 text-[#aac0b1]">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,#51401f,#113b25,#1d7a43,#9f7630)] p-[1px] shadow-[0_28px_90px_rgba(0,0,0,0.26)]"
        >
          <div className="grid gap-8 rounded-[35px] bg-[radial-gradient(circle_at_top_right,rgba(217,181,106,0.14),transparent_28%),linear-gradient(180deg,rgba(10,31,23,0.9),rgba(8,23,16,0.78))] p-8 text-white md:grid-cols-[1fr_1.2fr] md:p-10">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.26em] text-[#dcc795]/72">Why Attend</p>
              <h3 className="font-display text-3xl leading-tight md:text-4xl">
                Step Into Your Leadership Potential.
              </h3>
              <p className="max-w-xl text-base leading-8 text-white/78">
                RYLA is a transformative experience designed to unlock your capabilities. 
                Discover your core strengths, build lifelong connections with driven peers, 
                and gain the actionable insights needed to lead with confidence in an ever-changing world.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {[
                { title: "Skills Development", content: "Advanced communication, collaboration, and decision-making practice." },
                { title: "Expert Mentorship", content: "Exposure to speakers and role models with real-world perspective." },
                { title: "Innovative Strategies", content: "Fresh approaches to leading teams, projects, and communities." },
                { title: "Practical Tools", content: "Actionable takeaways participants can apply immediately." },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-[#d9b56a]/12 bg-white/6 p-5 backdrop-blur-sm transition-all duration-300 hover:bg-white/10"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <svg className="h-5 w-5 flex-shrink-0 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                  </div>
                  <p className="text-sm leading-7 text-white/78">{item.content}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
