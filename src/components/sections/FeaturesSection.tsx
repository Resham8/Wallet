import FeaturesGrid from "../FeaturesGrid";

export default function FeaturesSection() {
  return (
    <div className="w-full h-full bg-white px-6 py-10 lg:px-10 lg:py-24">
      <div className="text-text-dark font-bold text-2xl lg:text-5xl px-10 lg:px-20">
        Build for Web3,
        <span className="block">Rebuilt for Simplicity</span>
      </div>
      <div>
        <FeaturesGrid/>
      </div>
    </div>
  );
}
