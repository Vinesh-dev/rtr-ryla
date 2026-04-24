import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { SpeedInsights } from "@vercel/speed-insights/react"
import Hero from "./components/sections/Hero"
import Navbar from "./components/ui/Navbar"
import AboutSection from "./components/sections/About"
import GallerySection from "./components/sections/Gallery"
import RegisterSection from "./components/sections/Register"
import Footer from "./components/sections/Footer"
import Preloader from "./preloader"

export default function App() {
  const [loading, setLoading] = useState(true)
  const [animationComplete, setAnimationComplete] = useState(false)

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "auto"
  }, [loading])

  const handlePreloaderComplete = () => {
    setLoading(false)
    setTimeout(() => {
      setAnimationComplete(true)
    }, 250)
  }

  return (
    <motion.div
      className="relative min-h-screen overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-10%] top-[-5%] h-96 w-96 rounded-full bg-[#1d5d3e]/35 blur-3xl" />
        <div className="absolute right-[-8%] top-[12%] h-[30rem] w-[30rem] rounded-full bg-[#8f6a25]/18 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-[#e3b75d]/8 blur-3xl" />
      </div>

      <AnimatePresence>{loading && <Preloader onComplete={handlePreloaderComplete} />}</AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Navbar />
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: animationComplete ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className={loading ? "invisible" : "visible"}
      >
        <Hero animationComplete={!loading && animationComplete} />
        <AboutSection />
        <GallerySection />
        <RegisterSection />
        <Footer />
      </motion.div>

      <SpeedInsights />
    </motion.div>
  )
}
