import Link from 'next/link';

const Header = () => {
  return (
    <header className="p-4 border-b">
      <nav className="container mx-auto flex justify-between">
        <Link href="/" className="font-bold">Kasparro</Link>
        <div>
          <Link href="/platform" className="mr-4">Platform</Link>
          <Link href="/about">About</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
