"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const links = [
    { href: "/", label: "Home" },
    { href: "/donate", label: "Donate" },
    { href: "/missing", label: "Missing" },
    { href: "/admin", label: "Admin" },
    { href: "/sos", label: "SOS" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md shadow-lg border-b border-white/10 z-50">      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
      {/* Logo and Brand */}
      <div className="flex items-center gap-3">
        <Image
          src="/image/Logo.svg"
          alt="ResQlink Logo"
          width={40}
          height={40}
          priority
        />

        <Link
          href="/"
          className="text-2xl font-bold text-white tracking-wide hover:text-gray-200 transition-all"
        >
          DResQ
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="flex gap-8 items-center">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`relative text-white/80 hover:text-white transition-all duration-200 ${pathname === link.href ? "text-white font-semibold" : ""
              }`}
          >
            {link.label}
            {pathname === link.href && (
              <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-white shadow-[0_0_6px_#fff] rounded-full"></span>
            )}
          </Link>
        ))}

        {/* Logout Button */}
        {session && (
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="ml-4 px-4 py-1.5 bg-white text-black font-medium rounded-md shadow-[0_0_8px_#fff] hover:bg-gray-200 hover:shadow-[0_0_12px_#fff] transition-all duration-200"
          >
            Logout
          </button>
        )}
      </div>
    </div>
    </nav>
  );
}
