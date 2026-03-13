import Link from "next/link";

const Header = () => {
  return (
    <header className="w-100% h-20 bg-cyan-800 mb-4 grid grid-cols-4 ">
      <Link href={"/"}>Home</Link>
      <Link href={"/bundles"}>bundles</Link>
      <Link href={"/bubbles"}>bubbles</Link>
      <Link href={"/cart"}>cart</Link>
    </header>
  );
};

export default Header;
