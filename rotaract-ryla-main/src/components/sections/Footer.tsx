import RotaractLogo from "../../assets/clubLogo1.png"
import VictoLogo from "../../assets/VictoLogo.png"

export default function Footer() {
  return (
    <footer className="relative overflow-hidden px-4 pb-8 pt-6">
      <div className="section-shell glass-panel rounded-[36px] px-6 py-8 md:px-8 md:py-10">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3">
              <img src={VictoLogo} alt="Victo Logo" className="h-20 w-auto" />
              <img src={RotaractLogo} alt="Rotaract Logo" className="h-16 w-auto" />
            </div>
            <p className="mt-4 text-sm leading-7 text-[#aac0b1]">
              A premium eco-inspired identity for a youth leadership event that deserves stronger design confidence.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/company/rotaract-rec"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#102118] text-[#d9b56a] transition-colors hover:bg-[#163122]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M8 11v5" />
                  <path d="M8 8v.01" />
                  <path d="M12 16v-5" />
                  <path d="M16 16v-3a2 2 0 1 0 -4 0" />
                  <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/rotaractrec/"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#102118] p-0.5 text-[#d9b56a] transition-colors hover:bg-[#163122]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" />
                  <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                  <path d="M16.5 7.5v.01" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-[#f4efe4]">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-[#aac0b1] transition-colors hover:text-[#d9b56a]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-[#aac0b1] transition-colors hover:text-[#d9b56a]">
                  About RYLA
                </a>
              </li>
              <li>
                <a href="#register" className="text-[#aac0b1] transition-colors hover:text-[#d9b56a]">
                  Register
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-[#f4efe4]">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 mt-1 text-[#d9b56a]">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span className="text-[#aac0b1]">+91 94885 05516</span>
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 mt-1 text-[#d9b56a]">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span className="text-[#aac0b1]">rotaractrec@rajalakshmi.edu.in</span>
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 mt-1 text-[#d9b56a]">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-[#aac0b1]">
                  Rajalakshmi Engineering College,
                  <br />
                  Rajalakshmi Nagar, Thandalam,
                  <br />
                  Chennai - 602105
                </span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-1">
            <p className="mb-4 mt-1 leading-7 text-[#aac0b1]">
              The Rotaract Club of Rajalakshmi Engineering College proudly marks over a decade of impactful service as
              it enters its 16th year.
            </p>
            <a
              href="https://rotaract-rec.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#d9b56a] hover:underline"
            >
              Visit our website
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-[#3a4e42] pt-6 text-center">
          <p className="text-sm text-[#90a79a]">
            &copy; {new Date().getFullYear()} VICTO-RYLA 2026 | Rotaract Club of Rajalakshmi Engineering College. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
