import type React from "react"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Mail, Menu, Phone, User, X } from "lucide-react"
import RotaractLogo from "../../assets/clubLogo1.png"
import VictoLogo from "../../assets/VictoLogo.png"

const navItems = [
  { name: "Overview", href: "#about" },
  { name: "Experience", href: "#register" },
  { name: "Register", href: "https://rajalakshmi.org/victo-ryla/" },
]

const contactInfo = {
  people: [
    {
      name: "Sanjit M",
      role: "President - Rotaract Club of REC",
      phone: "+91 91761 63275",
    },
    {
      name: "RTR. Nikhilesh . A",
      role: "VICTO-RYLA Secretary",
      phone: "+91 93445 26472",
    },
  ],
  email: "rotaractrec@rajalakshmi.edu.in",
}

function Tab({
  children,
  setActiveTab,
  href,
  isScrolled,
  index,
  activeIndex,
}: {
  children: React.ReactNode
  setActiveTab: (index: number) => void
  href: string
  isScrolled: boolean
  index: number
  activeIndex: number | null
}) {
  return (
    <li
      onMouseEnter={() => setActiveTab(index)}
      className="relative px-4 py-2 text-base font-medium transition-colors"
    >
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={`relative z-10 transition-colors ${isScrolled ? "text-[#edf5ef] hover:text-[#d9b56a]" : "text-white hover:text-[#f0ddb5]"
          }`}
      >
        {children}
        {activeIndex === index && (
          <motion.span
            layoutId="nav-underline"
            className={`absolute left-0 -bottom-1 h-0.5 w-full ${isScrolled ? "bg-[#d9b56a]" : "bg-[#f0ddb5]"}`}
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
          />
        )}
      </a>
    </li>
  )
}

function ContactDropdown({
  isOpen,
  isScrolled,
  isMobile = false,
}: {
  isOpen: boolean
  isScrolled: boolean
  isMobile?: boolean
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, rotateX: -90 }}
          animate={{ opacity: 1, rotateX: 0 }}
          exit={{ opacity: 0, rotateX: -90 }}
          transition={{ duration: 0.3 }}
          className={`${isMobile ? "relative mt-6" : "absolute right-0 top-full mt-6"} w-80 rounded-[28px] p-5 ${isScrolled ? "glass-panel text-[#edf5ef]" : "border border-[#c99f50]/20 bg-[#102118]/85 text-[#edf5ef] backdrop-blur-xl"
            }`}
        >
          <div className="space-y-4">
            {contactInfo.people.map((person) => (
              <div key={person.name} className="flex items-center space-x-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e4f5e8]">
                  <User className="h-5 w-5 text-[#1d7a43]" />
                </div>
                <div>
                  <p className="text-base font-bold">{person.name}</p>
                  <div className="text-sm text-[#b6c8bf]">
                    <p>{person.role}</p>
                    <a href={`tel:${person.phone.replace(/\s/g, "")}`} className="hover:underline">
                      {person.phone}
                    </a>
                  </div>
                </div>
              </div>
            ))}

            <div className="mt-4 flex items-center space-x-4 border-t pt-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e4f5e8]">
                <Mail className="h-5 w-5 text-[#1d7a43]" />
              </div>
              <a href={`mailto:${contactInfo.email}`} className="text-sm text-[#b6c8bf] hover:underline">
                {contactInfo.email}
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [isContactDropdownOpen, setIsContactDropdownOpen] = useState(false)
  const contactButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36)
    const handleClickOutside = (event: MouseEvent) => {
      if (contactButtonRef.current && !contactButtonRef.current.contains(event.target as Node)) {
        setIsContactDropdownOpen(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  const toggleContactDropdown = () => {
    setIsContactDropdownOpen(!isContactDropdownOpen)
    setIsMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        className="fixed left-0 top-0 z-50 w-full px-4"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div
          className={`mx-auto mt-4 flex max-w-7xl items-center justify-between rounded-full px-5 md:px-6 ${isScrolled
            ? "glass-panel text-[#edf5ef]"
            : "border border-[#d9b56a]/20 bg-[#0d1c15]/58 text-white shadow-[0_20px_60px_rgba(0,0,0,0.24)]"
            } relative backdrop-blur-xl transition-all duration-300`}
        >
          <div className="flex items-center">
            <a href="#" className="flex items-center gap-3 py-2">
              <img src={VictoLogo} alt="Victo Logo" className="h-12 w-auto md:h-14" />
              <div className="hidden sm:block">
                <p className="font-display text-xl font-semibold">VICTO-RYLA</p>
              </div>
            </a>
          </div>

          <div className="mx-4 hidden flex-grow items-center justify-center md:flex">
            <ul className="relative flex items-center justify-center space-x-2" onMouseLeave={() => setActiveIndex(null)}>
              {navItems.map((item, index) => (
                <Tab
                  key={item.name}
                  setActiveTab={setActiveIndex}
                  href={item.href}
                  isScrolled={isScrolled}
                  index={index}
                  activeIndex={activeIndex}
                >
                  {item.name}
                </Tab>
              ))}
              <motion.li
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <button
                  ref={contactButtonRef}
                  onClick={toggleContactDropdown}
                  className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors ${isScrolled
                    ? "bg-[linear-gradient(135deg,#c79a44,#a9781f)] text-[#102217] shadow-[0_16px_30px_rgba(167,124,39,0.26)]"
                    : "border border-[#d9b56a]/20 bg-[#1a3125]/70 text-[#f4efe4] backdrop-blur-sm"
                    }`}
                >
                  Contact
                </button>
                <ContactDropdown isOpen={isContactDropdownOpen} isScrolled={isScrolled} />
              </motion.li>
            </ul>
          </div>

          <div className="flex items-center gap-3">
            <a href="#" className="hidden items-center gap-2 md:flex">
              <img src={RotaractLogo} alt="Rotaract Logo" className="h-12 w-auto" />
            </a>

            <button onClick={toggleMenu} className="flex h-10 w-10 items-center justify-center md:hidden" aria-label="Toggle menu">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-panel fixed left-4 right-4 top-22 z-40 rounded-[32px] text-[#edf5ef] md:hidden"
          >
            <ul className="py-4">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="block px-6 py-3 text-lg font-medium hover:bg-[#163122]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
              <li className="px-6 pb-4 pt-2">
                {isContactDropdownOpen ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative space-y-4 rounded-[24px] bg-[#102118] p-4">
                    <button
                      onClick={() => setIsContactDropdownOpen(false)}
                      className="absolute right-2 top-2 rounded-full p-2 transition-colors hover:bg-neutral-100"
                      aria-label="Close contact details"
                    >
                      <X className="h-6 w-6 text-[#b5c7be] hover:text-white" />
                    </button>

                    {contactInfo.people.map((person) => (
                      <div key={person.name} className="flex items-center space-x-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e4f5e8]">
                          <Phone className="h-5 w-5 text-[#1d7a43]" />
                        </div>
                        <div>
                          <p className="text-base font-bold">{person.name}</p>
                          <div className="text-sm text-[#b5c7be]">
                            <p>{person.role}</p>
                            <a
                              href={`tel:${person.phone.replace(/\s/g, "")}`}
                              className="hover:underline"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {person.phone}
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}

                    <div className="mt-4 flex items-center space-x-4 border-t px-4 pt-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e4f5e8]">
                        <Mail className="h-5 w-5 text-[#1d7a43]" />
                      </div>
                      <a
                        href={`mailto:${contactInfo.email}`}
                        className="text-sm text-[#b5c7be] hover:underline"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {contactInfo.email}
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <button
                    onClick={() => setIsContactDropdownOpen(true)}
                    className="w-full rounded-full bg-[linear-gradient(135deg,#c79a44,#a9781f)] px-4 py-3 text-center text-lg font-medium text-[#102217] shadow-[0_16px_30px_rgba(167,124,39,0.26)]"
                  >
                    Contact
                  </button>
                )}
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
