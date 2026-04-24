import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import RotaractLogo from "./assets/clubLogo1.png"
import VictoLogo from "./assets/VictoLogo.png"

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const nextProgress = prev + 10
        if (nextProgress >= 100) {
          clearInterval(interval)
          if (onComplete) onComplete()
        }
        return Math.min(nextProgress, 100)
      })
    }, 250)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[radial-gradient(circle_at_top,rgba(50,108,74,0.42),rgba(7,21,15,1)_58%)]"
      initial={{ opacity: 1 }}
      animate={{ opacity: progress === 100 ? 0 : 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="glass-panel relative flex w-full max-w-[340px] flex-col items-center space-y-4 rounded-[32px] px-6 py-8">
        <motion.div
          className="flex items-center space-x-2"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{
            scale: 1,
            opacity: 1,
            transition: {
              type: "spring",
              stiffness: 120,
              damping: 15,
              delay: 0.2,
            },
          }}
        >
          <motion.img
            src={VictoLogo}
            alt="Victo Logo"
            className="h-24 opacity-95 sm:-mx-3"
            animate={{ rotate: [0, 2, -2, 0], y: [0, -4, 4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.img
            src={RotaractLogo}
            alt="Rotaract Logo"
            className="h-20 opacity-95"
            animate={{ rotate: [0, -2, 2, 0], y: [0, 4, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          />
        </motion.div>

        <div className="w-full space-y-3">
          <motion.div
            className="flex items-center justify-center gap-1 text-[#f4efe4]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.4 } }}
            style={{ fontWeight: 700 }}
          >
            <span className="text-base tracking-[0.3em]">LOADING</span>
            <motion.span
              className="text-base"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ...
            </motion.span>
          </motion.div>

          <div className="relative h-[4px] overflow-hidden rounded-full bg-[#21382b]">
            <motion.div
              className="absolute left-0 h-full rounded-full bg-gradient-to-r from-[#d9b56a] to-[#1f7a51]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: "linear" }}
            />
          </div>

          <motion.div
            className="text-center text-sm font-medium text-[#b6c8bf]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {Math.round(progress)}%
          </motion.div>
        </div>

        <motion.div
          className="pointer-events-none absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2, transition: { duration: 1 } }}
        >
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-[#d9b56a]"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{ scale: [0, 1.2, 0], opacity: [0, 0.6, 0] }}
              transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}
