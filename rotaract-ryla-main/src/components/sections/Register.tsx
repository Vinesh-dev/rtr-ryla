import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowRight, Calendar, Clock3, IndianRupee, MapPin, ShieldCheck, Users } from "lucide-react"

export default function RegisterSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 })

  return (
    <section id="register" ref={sectionRef} className="relative overflow-hidden py-16 md:py-24">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,59,37,0.12),rgba(11,26,18,0.18))]" />
      <div className="absolute left-0 top-10 h-64 w-64 rounded-full bg-[#123d29] blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#8f6a25]/20 blur-3xl" />

      <div className="section-shell relative z-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.92fr]">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-[36px] p-7 md:p-9"
          >
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Register for RYLA
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: Calendar, label: "Event Date", value: "April 29, 2026" },
                { icon: Clock3, label: "Duration", value: "8:15 AM to 2:45 PM" },
                { icon: MapPin, label: "Venue", value: "Indoor Auditorium, REC Chennai" },
                { icon: IndianRupee, label: "Fee", value: "Rs. 99 + transaction fees" },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -4 }}
                  className="rounded-[26px] border border-[#5d4d29] bg-[linear-gradient(180deg,rgba(16,33,24,0.88),rgba(8,20,15,0.86))] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.18)] transition-all duration-300 md:min-h-[190px]"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(217,181,106,0.16),rgba(31,122,81,0.22))]">
                    <item.icon className="h-5 w-5 text-[#d9b56a]" />
                  </div>
                  <p className="text-sm uppercase tracking-[0.22em] text-[#9bb4a6]">{item.label}</p>
                  <p className="mt-2 text-xl leading-snug font-semibold text-[#f4efe4]">{item.value}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <motion.a
                href="https://rajalakshmi.org/victo-ryla/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#c79a44,#a9781f)] px-7 py-4 text-base font-semibold text-[#102217] shadow-[0_20px_40px_rgba(167,124,39,0.26)] transition-colors duration-300 hover:brightness-105"
              >
                Register Now
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-[36px] bg-[linear-gradient(155deg,#4f3d1f,#103724,#1d7a43,#9b742f)] p-[1px] shadow-[0_30px_90px_rgba(0,0,0,0.28)]"
          >
            <div className="h-full rounded-[35px] bg-[linear-gradient(180deg,rgba(8,22,16,0.98),rgba(16,54,36,0.94))] p-7 text-white md:p-9">
              <p className="text-sm uppercase tracking-[0.26em] text-[#dcc795]/70">Inside RYLA</p>
              <h3 className="font-display mt-4 text-3xl leading-tight">What participants will experience at RYLA.</h3>

              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: Users,
                    title: "Interactive workshops",
                    text: "Live sessions and activities that build leadership, teamwork, and problem-solving skills.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Guest speakers",
                    text: "Inspiring speakers and mentors share practical insights, stories, and real-world guidance.",
                  },
                  {
                    icon: MapPin,
                    title: "Recognition and awards",
                    text: "Outstanding participants are recognised for their involvement, performance, and leadership potential.",
                  },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    whileHover={{ x: 5 }}
                    className="rounded-[24px] border border-white/12 bg-white/10 p-5 backdrop-blur-md transition-all duration-300"
                  >
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/12">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <h4 className="text-xl font-semibold">{item.title}</h4>
                    <p className="mt-2 text-sm leading-7 text-white/75">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
