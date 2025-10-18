import Link from "next/link";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="w-full">
      <nav className="flex flex-col md:flex-row items-center justify-between px-6 py-4 ">
        <Logo />
        <ul className="flex items-center gap-2.5 mt-5 md:mt-0 md:gap-6">
          <li className="font-bold text-sm uppercase cursor-pointer">
            <Link href={"/about"}> About</Link>
          </li>
          <li className="font-bold text-sm uppercase cursor-pointer">
            <Link href={"/services"}>Services</Link>
          </li>
          <li className="font-bold text-sm uppercase cursor-pointer">
            <Link href={"/contact"}>Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
