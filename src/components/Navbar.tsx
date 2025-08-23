import { useNavigate } from "react-router";
import { Button } from "./Button";
import Logo from "./icons/Logo";

export default function Navbar() {
  const navigate = useNavigate();
  return (
    <div className="flex justify-center items-center">
      <div className="bg-nav flex h-20 justify-between z-1 items-center w-3xl rounded-full border border-outline mt-10">
        <div className="ml-6">
          <Logo size={50} color="#fdfdfd" />
        </div>
        <div className="text-text-light flex gap-3 font-medium text-lg">
          <div className="hover:text-slate-200 cursor-pointer">Explore</div>
          <div className="hover:text-slate-200 cursor-pointer">Careers</div>
          <div className="hover:text-slate-200 cursor-pointer">Blog</div>
        </div>
        <div className="mr-6">
          <Button onClick={() => navigate("/onboarding")}>Generate Wallet</Button>
        </div>
      </div>
    </div>
  );
}
