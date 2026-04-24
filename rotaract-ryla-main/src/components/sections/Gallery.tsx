import { motion } from "framer-motion"
import Photo6244 from "../../assets/ryla-6244.jpg"
import Photo6360 from "../../assets/ryla-6360.jpg"
import Photo6439 from "../../assets/ryla-6439.jpg"
import Photo6401 from "../../assets/ryla-6401.jpg"
import Photo6350 from "../../assets/ryla-6350.jpg"
import Photo6529 from "../../assets/ryla-6529.jpg"
import Photo6235 from "../../assets/ryla-6235.jpg"
import Photo6352 from "../../assets/ryla-6352.jpg"

const collagePhotos = [
  {
    src: Photo6244,
    alt: "Chief guest speaking at VICTO-RYLA",
    className:
      "left-[2%] top-[8%] w-[28%] rotate-[-8deg] md:left-[4%] md:top-[8%] md:w-[24%]",
    hover: { y: -12, rotate: -6, scale: 1.03 },
  },
  {
    src: Photo6360,
    alt: "VICTO-RYLA event banner display",
    className:
      "left-[33%] top-[2%] w-[30%] rotate-[-2deg] md:left-[34%] md:top-[1%] md:w-[24%]",
    hover: { y: -14, rotate: 0, scale: 1.04 },
  },
  {
    src: Photo6439,
    alt: "Audience participating in RYLA session",
    className:
      "left-[6%] top-[39%] w-[33%] rotate-[4deg] md:left-[7%] md:top-[40%] md:w-[27%]",
    hover: { y: -10, rotate: 3, scale: 1.03 },
  },
  {
    src: Photo6401,
    alt: "Session speaker at VICTO-RYLA stage",
    className:
      "right-[7%] top-[13%] w-[26%] rotate-[7deg] md:right-[6%] md:top-[12%] md:w-[22%]",
    hover: { y: -16, rotate: 4, scale: 1.05 },
  },
  {
    src: Photo6350,
    alt: "VICTO-RYLA award trophy",
    className:
      "right-[2%] bottom-[5%] w-[20%] rotate-[-6deg] md:right-[4%] md:bottom-[4%] md:w-[15%]",
    hover: { y: -12, rotate: -3, scale: 1.05 },
  },
  {
    src: Photo6529,
    alt: "Team group photo at VICTO-RYLA",
    className:
      "left-[24%] bottom-[4%] w-[37%] rotate-[-3deg] md:left-[23%] md:bottom-[5%] md:w-[31%]",
    hover: { y: -14, rotate: -1, scale: 1.04 },
  },
  {
    src: Photo6235,
    alt: "Wide audience view of VICTO-RYLA event",
    className:
      "left-[50%] top-[39%] w-[36%] rotate-[2deg] md:left-[48%] md:top-[40%] md:w-[31%]",
    hover: { y: -12, rotate: 1, scale: 1.04 },
  },
  {
    src: Photo6352,
    alt: "Best male Rylarian award trophy",
    className:
      "right-[16%] bottom-[17%] w-[17%] rotate-[8deg] md:right-[17%] md:bottom-[15%] md:w-[13%]",
    hover: { y: -12, rotate: 4, scale: 1.05 },
  },
]

export default function GallerySection() {
  return (
    <section id="gallery" className="relative overflow-hidden py-16 md:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,181,106,0.08),transparent_45%)]" />

      <div className="section-shell relative z-10">
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            RYLA Through the Years
          </h2>
        </div>

        <div className="glass-panel overflow-hidden rounded-[36px] p-4 md:p-6">
          <div className="relative min-h-[640px] rounded-[32px] bg-[radial-gradient(circle_at_top,rgba(217,181,106,0.08),transparent_32%),linear-gradient(180deg,rgba(7,24,17,0.98),rgba(12,36,25,0.94))] md:min-h-[820px]">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-[6%] top-[12%] h-28 w-28 rounded-full border border-white/8" />
              <div className="absolute right-[8%] top-[10%] h-32 w-32 rounded-full bg-[#d9b56a]/10 blur-3xl" />
              <div className="absolute bottom-[8%] left-1/2 h-24 w-[24rem] -translate-x-1/2 rounded-full bg-[#1f7a51]/14 blur-3xl" />
            </div>

            {collagePhotos.map((photo) => (
              <motion.div
                key={photo.alt}
                whileHover={photo.hover}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className={`absolute ${photo.className}`}
              >
                <div className="overflow-hidden rounded-[26px] border border-[#d9b56a]/18 bg-[#091a12] p-2 shadow-[0_26px_60px_rgba(0,0,0,0.34)]">
                  <div className="overflow-hidden rounded-[20px]">
                    <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
