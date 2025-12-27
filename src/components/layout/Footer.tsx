const Footer = () => {
  return (
    <footer className="p-4 border-t mt-8">
      <div className="container mx-auto text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Kasparro. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
