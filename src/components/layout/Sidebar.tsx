import Link from 'next/link';

const Sidebar = () => {
  return (
    <aside className="w-64 p-4 border-r">
      <nav className="flex flex-col">
        <Link href="/app/dashboard" className="mb-2">Dashboard</Link>
        <Link href="/app/audit" className="mb-2">Audit</Link>
        <Link href="/app/architecture">Architecture</Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
