import { motion, type Variants } from "framer-motion"
import { useEffect, useState } from "react"
import { Calendar, Clock, MapPin, IndianRupee } from "lucide-react"
import ThreeBackground from "../ui/ThreeBackground"
import VictoLogo from "../../assets/VictoLogo.png"

export default function Hero({ animationComplete = false }: { animationComplete?: boolean }) {
  const [contentVisible, setContentVisible] = useState(false)

  useEffect(() => {
    if (animationComplete) {
      const timer = setTimeout(() => setContentVisible(true), 250)
      return () => clearTimeout(timer)
    }
  }, [animationComplete])

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  const highlightCards = [
    {
      icon: Clock,
      title: "8:00 AM - 3:00 PM",
      text: "A powerful single-day agenda packed with interactive learning and inspiration.",
    },
    {
      icon: IndianRupee,
      title: "₹99 + Fees",
      text: "Affordable access to a premium experience. Register early to secure your spot.",
    },
    {
      icon: Calendar,
      title: "April 29, 2026",
      text: "A focused one-day format that balances workshops, speakers, and networking.",
    },
    {
      icon: MapPin,
      title: "REC Chennai",
      text: "Hosted at the indoor auditorium with a campus-ready, premium experience.",
    },
  ]

  return (
    <section className="relative overflow-hidden pb-18 pt-28 md:pb-28 md:pt-34">
      <ThreeBackground />
      <div className="eco-grid absolute inset-0 opacity-20" />
      <div className="absolute left-[-6rem] top-24 h-72 w-72 rounded-full bg-[#1c5a3b]/30 blur-3xl" />
      <div className="absolute right-[-5rem] top-16 h-[26rem] w-[26rem] rounded-full bg-[#b98b32]/10 blur-3xl" />
      <div className="absolute inset-x-0 top-20 mx-auto h-px w-[min(100%,1100px)] bg-gradient-to-r from-transparent via-[#d9b56a]/20 to-transparent" />

      <div className="section-shell relative z-10">
        <motion.div
          className="grid items-center"
          variants={containerVariants}
          initial="hidden"
          animate={contentVisible ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="relative w-full text-white pt-10 pb-8">
            <div className="relative mb-16 text-center flex flex-col items-center justify-center">
              <motion.img 
                src={VictoLogo} 
                alt="VICTO RYLA"
                className="h-auto w-full max-w-[20rem] md:max-w-[28rem] lg:max-w-[34rem] drop-shadow-[0_0_20px_rgba(231,211,166,0.3)] filter brightness-110"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
              <p className="mx-auto mt-6 max-w-3xl text-xl tracking-[0.34em] text-[#e7d3a6] md:text-3xl drop-shadow-md font-display font-bold">
                2026
              </p>
            </div>

            <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4 xl:gap-6 max-w-[1300px] mx-auto px-4 md:px-0 z-10 pointer-events-auto">
              {highlightCards.map((card) => (
                <motion.div
                  key={card.title}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="min-h-[250px] rounded-[32px] border border-[#d9b56a]/15 bg-[linear-gradient(155deg,rgba(7,22,16,0.4),rgba(19,70,46,0.3))] p-8 backdrop-blur-xl transition-all duration-300 lg:min-h-[280px] shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[24px] bg-[#d9b56a]/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] border border-[#d9b56a]/20">
                    <card.icon className="h-7 w-7 text-[#d9b56a]" />
                  </div>
                  <h3 className="text-[1.6rem] font-bold leading-tight xl:text-[1.8rem] text-white">{card.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#edf5ef]/80 xl:text-base">{card.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
