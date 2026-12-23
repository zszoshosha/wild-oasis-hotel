import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";

function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 z-10 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 sm:gap-4"
      aria-label="The Wild Oasis — home"
    >
      <Image
        src={logo}
        height={48}
        width={48}
        quality={90}
        alt=""
        className="h-10 w-10 sm:h-12 sm:w-12"
      />
      <span className="text-lg font-semibold text-primary-100 sm:text-xl">
        The Wild Oasis
      </span>
    </Link>
  );
}

export default Logo;
