import Image from "next/image";
import WWSLOGO from "@/public/wws-logo.png";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href={"/"}>
      <div className="cursor-pointer">
        <Image
          src={WWSLOGO}
          alt="White Works Logo"
          className="w-auto h-auto"
          height={80}
          width={80}
        />
      </div>
    </Link>
  );
}
