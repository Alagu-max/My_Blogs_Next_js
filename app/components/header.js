import Link from "next/link";
export default function Header() {
  return (
    <header className="bg-white text-black shadow-lg">
      <div className="container mx-auto px-4 py-6 flex justify-between items-center">

        <Link href="/"><h1 className="text-2xl font-bold text-black">
          Blog
          </h1>
          </Link>
        

        <nav className="flex space-x-4">
          <Link href="/" className="text-blue-500 hover:text-blue-700">
            Home
          </Link>

          <Link href="/about" className="text-blue-500 hover:text-blue-700">
            About
          </Link>

          <Link href="/contact" className="text-blue-500 hover:text-blue-700">
            Contact
          </Link>
        </nav>

      </div>
    </header>
  );
}