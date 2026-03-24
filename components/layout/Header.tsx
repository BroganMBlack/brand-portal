import Link from "next/link";

interface HeaderProps {
  siteName: string;
}

export default function Header({ siteName }: HeaderProps) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors"
        >
          {siteName}
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link href="/?category=logos" className="hover:text-blue-600 transition-colors">
            Logos
          </Link>
          <Link href="/?category=colors" className="hover:text-blue-600 transition-colors">
            Colors
          </Link>
          <Link href="/?category=typography" className="hover:text-blue-600 transition-colors">
            Typography
          </Link>
          <Link href="/?category=icons" className="hover:text-blue-600 transition-colors">
            Icons
          </Link>
        </nav>
      </div>
    </header>
  );
}
