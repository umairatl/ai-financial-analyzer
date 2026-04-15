const Footer = () => {
  return (
    <div className="w-full text-center py-6 mt-4 border-t border-gray-800">
      <p className="text-[12px] text-gray-500">
        Built with Next.js, Claude API (Anthropic), TypeScript, Tailwind CSS &amp; Recharts
      </p>
      <p className="text-[12px] text-gray-600 mt-1">
        &copy; 2026{" "}
        <a
          href="https://umairatl.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-2"
        >
          umairatl.dev
        </a>{" "}
        · All rights reserved
      </p>
    </div>
  );
};

export default Footer;
