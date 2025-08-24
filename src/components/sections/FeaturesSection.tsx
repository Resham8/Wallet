import FeaturesGrid from "../FeaturesGrid";

export default function FeaturesSection() {
  return (
    <div className="w-full h-full bg-white px-10 py-24">
      <div className="text-text-dark font-bold text-5xl px-20">
        Build for Web3,
        <span className="block">Rebuilt for Simplicity</span>
      </div>
      <div>
        <FeaturesGrid/>
      </div>
    </div>
  );
}
