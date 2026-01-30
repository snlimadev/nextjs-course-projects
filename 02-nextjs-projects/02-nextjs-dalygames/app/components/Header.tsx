import Link from "next/link";
import Image from "next/image";
import { LiaGamepadSolid } from "react-icons/lia";
import logoImg from "@/public/logo.svg";

export function Header() {
  return (
    <header className="w-full h-28 bg-slate-100 text-black">
      <div
        className="max-w-7xl mx-auto flex justify-center items-center h-full
          sm:justify-between px-3"
      >
        <nav className="flex justify-center items-center gap-4">
          <Link href="/">
            <Image
              src={logoImg}
              alt="Logo do site dalygames"
              preload
              quality={100}
              className="w-full"
            />
          </Link>

          <Link href="/">
            Games
          </Link>

          <Link href="/profile">
            Profile
          </Link>
        </nav>

        <div className="hidden sm:flex justify-center items-center">
          <Link href="/profile">
            <LiaGamepadSolid size={34} color="#475569" />
          </Link>
        </div>
      </div>
    </header>
  )
}