import Link from "next/link";

function Footer() {
  return (
    <footer className="border-t border-primary-900 px-4 py-8 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-4 text-sm text-primary-300 sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-semibold text-primary-100">The Wild Oasis</span>{" "}
          — luxury cabins in the Italian Dolomites.
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/cabins" className="hover:text-accent-400 transition-colors">
                Cabins
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-accent-400 transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/account" className="hover:text-accent-400 transition-colors">
                Guest area
              </Link>
            </li>
          </ul>
        </nav>
        <p className="text-primary-400">
          Reserve online, pay on arrival. Portfolio demo — The Wild Oasis is a
          fictional hotel and the photography is licensed stock.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
