"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import bscIcon from "../../assets/character-select/bsc.svg";
import ethIcon from "../../assets/character-select/eth.svg";
import solIcon from "../../assets/character-select/sol.svg";
import tonIcon from "../../assets/character-select/ton.svg";
import CharacterSelectNav from "../components/shared/Navbar/CharacterSelectNav";

export default function CharacterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname(); // Get the current pathname from Next.js

  // Utility function to determine if a link is active
  const isActive = (path: string) => pathname === path;

  return (
    <html lang="en">
      <body className="flex flex-col items-center justify-center min-h-screen">
        <div className="w-[812px] h-[375px] bg-[url('/bg-character-select.svg')] bg-[#081626] text-white">
          <CharacterSelectNav />
          <div className="flex gap-2">
            <div className="pt-9 pl-6 flex flex-col gap-2">
              <Link
                href="/ton"
                className={`w-[71px] h-[29px] flex items-center justify-center gap-1 font-medium text-sm uppercase ${
                  isActive("/ton")
                    ? "active-bg-tab gradient-active-tab text-[#C9D15E]"
                    : "bg-[#293557]/[20%] border-gradient-custom text-white"
                }`}
              >
                <Image src={tonIcon} alt="tonIcon" /> Ton
              </Link>
              <Link
                href="/sol"
                className={`w-[71px] h-[29px] flex items-center justify-center gap-1 font-medium text-sm uppercase ${
                  isActive("/sol")
                    ? "active-bg-tab gradient-active-tab"
                    : "bg-[#293557]/[20%] border-gradient-custom"
                }`}
              >
                <Image src={solIcon} alt="solIcon" /> Sol
              </Link>
              <Link
                href="/eth"
                className={`w-[71px] h-[29px] flex items-center justify-center gap-1 font-medium text-sm uppercase ${
                  isActive("/eth")
                    ? "active-bg-tab gradient-active-tab"
                    : "bg-[#293557]/[20%] border-gradient-custom"
                }`}
              >
                <Image src={ethIcon} alt="ethIcon" /> Eth
              </Link>
              <Link
                href="/eth"
                className={`w-[71px] h-[29px] flex items-center justify-center gap-1 font-medium text-sm uppercase ${
                  isActive("/bsc")
                    ? "active-bg-tab gradient-active-tab"
                    : "bg-[#293557]/[20%] border-gradient-custom"
                }`}
              >
                <Image src={bscIcon} alt="bscIcon" /> Bsc
              </Link>
            </div>
            <div className="w-full border flex items-center justify-center">
              <main>{children}</main>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
