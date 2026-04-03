import "./globals.css";
import Providers from "../components/Providers";
import Navbar from "../components/Navbar";
import AssistantButton from "@/components/FirstAidAssistant";
import Link from "next/link";

export const metadata = {
  title: "Disaster Management System",
  description: "A robust real-time disaster response platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="pt-10 sm:pt-15 bg-neutral-100 text-neutral-900">
        {/* 👆 Added padding-top equal to navbar height (prevents overlap) */}

        <Providers>
          {/* 🌐 Global Navbar */}
          <Navbar />

          {/* 🧭 Page Content */}
          <main>{children}</main>

          {/* ----------------------------
              GLOBAL Floating Buttons (Assistant + SOS)
             ---------------------------- */}

          {/* Assistant Button - Left Side */}
          <div className="fixed z-40 left-4 bottom-20 sm:left-8 sm:bottom-8">
            <AssistantButton />
          </div>

          {/* SOS Button - Right Side */}
          <div className="fixed z-[1000] right-4 bottom-8 sm:right-8 sm:bottom-8">
            <Link href="/sos" className="group">
              <div className="relative w-16 h-16 flex items-center justify-center rounded-full 
                              bg-gradient-to-r from-red-600 to-pink-700 text-white font-bold text-lg 
                              shadow-[0_0_25px_rgba(255,0,0,0.7)] group-hover:shadow-[0_0_40px_rgba(255,0,0,1)] 
                              transition-all duration-300 hover:scale-110">
                SOS
                <span className="absolute inset-0 rounded-full border-2 border-red-400 animate-ping opacity-60"></span>
              </div>
            </Link>
          </div>
        </Providers>
      </body>
    </html>
  );
}
