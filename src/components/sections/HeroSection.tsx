import Navbar from "../Navbar";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen bg-layout">
      <Navbar />

      <div className="absolute inset-0 z-0 flex justify-center items-center overflow-hidden">
        <div className="w-[1000px] h-[1000px] bg-gray-500 rounded-full flex justify-center items-center">
          <div className="w-[800px] h-[800px] bg-gray-400 rounded-full flex justify-center items-center">
            <div className="w-[600px] h-[600px] bg-gray-300 rounded-full flex justify-center items-center">
              <div className="w-[300px] h-[300px] bg-gray-200 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-10 w-full flex flex-col justify-center">
        <div className="mt-12 flex justify-center">
          <img src="/coins.png" alt="Coins" className="max-w-full h-auto" />
        </div>
        <div className="text-center px-4">
            <h1 className="text-[#c3c4c7] uppercase font-bold text-2xl">Rayne</h1>
            <h2 className="font-semibold text-text-light text-4xl md:text-6xl capitalize">Your Gateway to Web3 Starts Here</h2>
        </div>
      </div>
    </section>
  );
}
