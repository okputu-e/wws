import Logo from "./Logo";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-secondary text-bg pt-10 mt-5">
      <section className="px-6 pt-4 pb-10 flex md:flex-row-reverse flex-col-reverse justify-around items-start">
        <section className="rounded-2xl py-2 pl-2 bg-bg">
          <Logo />
        </section>

        <ul className="my-5 md:my-0 gap-2.5">
          <h3 className="text-xl text-primary">Usefull Links</h3>
          <li className="text-sm uppercase cursor-pointer my-2 hover:text-primary">
            <Link href={"/about"}> About</Link>
          </li>
          <li className="text-sm uppercase cursor-pointer my-2 hover:text-primary">
            <Link href={"/services"}>Services</Link>
          </li>
          <li className="text-sm uppercase cursor-pointer my-2 hover:text-primary">
            <Link href={"/contact"}>Contact</Link>
          </li>
        </ul>
        <section className="my-5 md:my-0 gap-2.5">
          <h3 className="text-xl text-primary">Contact Us</h3>
          <address>
            <Link href="mailto:emmanuel@whiteworksservices.com">
              emmanuel@whiteworksservices.com
            </Link>
            <br />
            <Link href="tel:+2348024223106">+2348 0242 23106 </Link>
            <br />
            You may also want to visit us:
            <br />
            Behind ECN BLOCK
            <br />
            Town Campus
            <br />
            University of Uyo, Uyo.
            <br />
            Akwa Ibom State
          </address>
        </section>
      </section>

      <section className="text-center py-4 border-t border-neutral-400 text-sm text-neutral-400">
        © {new Date().getFullYear()} Whiteworks Services. All rights reserved.
      </section>
    </footer>
  );
}
