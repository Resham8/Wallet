const FeaturesGrid = () => {
  return (
    <div className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-1 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
          <div className="bg-gray-100 rounded-3xl p-8 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden h-64">
            <div className="absolute inset-0">
              <img
                src="./key-icon.png"
                className="w-full h-full object-cover transform rotate-12 scale-125"                
              />
            </div>

            <div className="relative z-10 flex flex-col justify-between h-full">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 mt-auto">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Instant Keypair Creation
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Generate multiple wallet addresses instantly from your seed.
                  Fresh keypairs in milliseconds.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-t from-gray-300 to-gray-200 rounded-3xl p-8 md:row-span-2 flex flex-col items-center justify-center text-center text-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <div>
              <h3 className="text-3xl font-bold mb-8 leading-tight">
                ONE WALLET,
                <br />
                EVERY CHAIN.
              </h3>
            </div>
            <div className="mt-8">
              <div className="w-52 h-52 mx-auto mb-8 relative">
                <div className="absolute inset-0 rounded-full flex items-center justify-center">
                  <img src="./3d-chain.png" className="w-full h-full" alt="" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 rounded-3xl p-8 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden h-64">
            <div className="flex items-center justify-end mb-6">
              <div className="bg-blue-50 p-4 rounded-xl absolute inset-0">
                <img src="./chain-icon.png" alt="" />
              </div>
            </div>
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 mt-auto">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Cross-Chain Queries
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Query any blockchain data seamlessly. Check balances,
                  transactions, and account details across networks.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 rounded-3xl p-8 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden h-64">
            <div className="bg-blue-50 p-4 rounded-xl absolute inset-0">
              <img
                src="./webpage-icon.png"
                className="w-full h-full object-contain"
                alt=""
              />
            </div>
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 mt-auto">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Web-Based & Simple
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  No downloads needed. Access your multi-chain wallet from any
                  browser. Clean, fast, and reliable.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 rounded-3xl p-8 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden h-64">
            <div className="p-4 rounded-xl absolute inset-0">
              <img
                src="./shield-icon.png"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 mt-auto">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Build in Trustworthy
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Audited, transparent, and community-verified. You control your
                  keys, always.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesGrid;
