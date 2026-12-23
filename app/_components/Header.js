import Navigation from "@/app/_components/Navigation";
import Logo from "@/app/_components/Logo";

function Header() {
  return (
    <header className="border-b border-primary-900 px-4 py-4 sm:px-8 sm:py-5">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 max-w-7xl mx-auto">
        <Logo />
        <Navigation />
      </div>
    </header>
  );
}

export default Header;
