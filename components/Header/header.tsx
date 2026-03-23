import Link from "next/link";

const Header = () => {
  return (
    <header className="w-full border-b border-zinc-700 bg-zinc-900">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          className="text-lg font-bold text-white hover:text-blue-400 transition"
        >
          BubbleShop
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link
            href="/about"
            className="text-zinc-300 hover:text-white transition"
          >
            About Us
          </Link>

          <Link
            href="/bundles"
            className="text-zinc-300 hover:text-white transition"
          >
            Bundles
          </Link>

          <Link
            href="/bubbles"
            className="text-zinc-300 hover:text-white transition"
          >
            Bubbles
          </Link>

          <Link
            href="/cart"
            className="relative text-zinc-300 hover:text-white transition"
          >
            Cart
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
