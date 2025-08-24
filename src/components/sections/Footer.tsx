import { Github } from "lucide-react";
import Logo from "../icons/Logo";
import { Link } from "react-router";

export default function Footer() {
  return (
    <div className="bg-layout w-full h-80 text-text-light">
      <div className="flex justify-center gap-3 pt-20">
        <Logo size={40} color="white" />
        <h2 className="text-3xl font-bold text-shadow-text-light">RAYNE</h2>
      </div>
      <div className="flex justify-center py-12">
        <Link
          to="https://github.com/Resham8/Wallet"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-gray-800 border border-gray-300 rounded-xl font-medium shadow-sm hover:bg-gray-50 transition"
        >
          <Github className="w-5 h-5" />
          Star on GitHub
        </Link>
      </div>
    </div>
  );
}
