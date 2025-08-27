import EthLogo from "./icons/EthLogo";
import Solana from "./icons/Solana";

export default function SelectNetwork({ network, onNext }: { network: string, onNext: (selectedNetwork: string) => void }) {
  const handleNetworkSelect = (selectedNetwork: string) => {    
    onNext(selectedNetwork);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-400 rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-text-light text-center mb-6">
          Select a Network
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button
            onClick={() => handleNetworkSelect('solana')}
            className={`flex flex-col items-center p-4 rounded-md border-2 transition-all duration-200 opacity-50 cursor-not-allowed ${
              network === 'Solana'
                ? 'border-outline bg-gray-300'
                : 'border-gray-500 bg-gray-400 hover:bg-gray-300'
            }`}
            disabled
          >
            <Solana className="w-12 h-12 mb-2 text-logo" />

            <span className="text-text-light font-medium">Solana (comming soon..)</span>
          </button>
          <button
            onClick={() => handleNetworkSelect('ethereum')}
            className={`flex flex-col items-center p-4 rounded-md border-2 transition-all duration-200 ${
              network === 'Ethereum'
                ? 'border-outline bg-gray-300'
                : 'border-gray-500 bg-gray-400 hover:bg-gray-300'
            }`}
          >
            <EthLogo className="w-12 h-12 mb-2 text-logo" />
            <span className="text-text-light font-medium">Ethereum</span>
          </button>
        </div>
        
      </div>
    </div>
  );
}