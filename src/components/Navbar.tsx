import { useNavigate } from "react-router";
import { useState } from "react";
import { Button } from "./Button";
import Logo from "./icons/Logo";

export default function Navbar() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex justify-center items-center px-4">
      <div className="bg-nav flex h-20 justify-between z-40 items-center w-full max-w-3xl rounded-full border border-outline mt-10 relative">
        <div className="ml-4 sm:ml-6">
          <Logo size={50} color="#fdfdfd" />
        </div>

        <div className="text-text-light hidden md:flex gap-3 font-medium text-lg">
          <div className="hover:text-slate-200 cursor-pointer">Explore</div>
          <div className="hover:text-slate-200 cursor-pointer">Careers</div>
          <div className="hover:text-slate-200 cursor-pointer">Blog</div>
        </div>

        <div className="hidden md:block mr-6">
          <Button onClick={() => navigate("/onboarding")}>
            Generate Wallet
          </Button>
        </div>

        <div className="md:hidden mr-4 sm:mr-6 bg-text-light p-2 rounded-full flex items-center">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-text-dark hover:text-slate-700 focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-nav border border-outline rounded-2xl md:hidden z-50 mx-4">
            <div className="flex flex-col p-6 space-y-4">
              <div className="text-text-light font-medium text-lg hover:text-slate-200 cursor-pointer">
                Explore
              </div>
              <div className="text-text-light font-medium text-lg hover:text-slate-200 cursor-pointer">
                Careers
              </div>
              <div className="text-text-light font-medium text-lg hover:text-slate-200 cursor-pointer">
                Blog
              </div>
              <div className="pt-2">
                <Button onClick={() => navigate("/onboarding")}>
                  Generate Wallet
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
