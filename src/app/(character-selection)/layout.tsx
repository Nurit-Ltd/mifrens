"use client";

import { characterNavData } from "@/app/data/characterNavData";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CharacterSelectNav from "../components/shared/Navbar/CharacterSelectNav";

export default function CharacterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  // Utility function to determine if a link is active
  const isActive = (path: string) => pathname === path;

  return (
    <html lang="en">
      <body className="flex flex-col items-center justify-center min-h-screen">
        <div className="w-[812px] h-[375px] bg-[url('/bg-character-select.svg')] bg-[#081626] text-white relative">
          <CharacterSelectNav />
          <div className="w-full h-[335px] flex gap-2 overflow-hidden">
            <div className="absolute  left-[24px] top-[77px] flex flex-col gap-2">
              {characterNavData.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`w-[71px] h-[29px] flex items-center justify-center gap-1 font-medium text-sm uppercase cursor-pointer rounded-sm ${
                    isActive(link.path)
                      ? "active-bg-tab gradient-active-tab text-[#C9D15E]"
                      : "bg-[#293557]/[20%] border-gradient-custom text-white"
                  }`}
                >
                  <Image src={link.icon} alt={`${link.label} Icon`} />{" "}
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="w-full flex items-center justify-center">
              <main>{children}</main>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
