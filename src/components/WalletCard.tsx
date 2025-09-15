import { useState } from "react";
import { Eye, EyeOff, Copy } from "lucide-react";

interface WalletCardProps {
  walletNumber: number;
  cryptoSymbol: string;
  publicKey: string;
  privateKey: string;
}


export default function WalletCard({ walletNumber,cryptoSymbol, publicKey, privateKey }:WalletCardProps) {
  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [copiedKey, setCopiedKey] = useState("");

//   const cryptoSymbol = "SOL";
  const balance = "12.345";

  const copyToClipboard = (text:string, keyType: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(keyType);
    setTimeout(() => setCopiedKey(""), 2000);
  };

  const truncateKey = (key:string) => {
    return `${key.slice(0, 30)}...${key.slice(-6)}`;
  };

  return (
    <div className="relative w-96 h-96 rounded-xl border border-gray-500/20 p-6 bg-gray-200">
      <div className="relative z-10 mb-8">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-medium text-text-light">
            Wallet {walletNumber}
          </h3>
        </div>
      </div>

      <div className="relative z-10 mb-8">
        <div className="text-sm mb-2 text-outline">Balance</div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-light text-text-light">{balance}</span>
          <span className="text-lg text-outline">{cryptoSymbol}</span>
        </div>
      </div>

      <div className="relative z-10 space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-outline">PUBLIC KEY</span>
            <button
              onClick={() => copyToClipboard(publicKey, "public")}
              className="p-1 rounded hover:bg-gray-300/20 transition-colors"
            >
              <Copy className="w-3 h-3 text-outline" />
            </button>
          </div>
          <div className="font-mono text-sm p-3 rounded-lg border border-gray-500/10 bg-gray-300 text-text-light">
            {truncateKey(publicKey)}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-outline">
              PRIVATE KEY
            </span>
            <div className="flex gap-1">
              <button
                onClick={() => setShowPrivateKey(!showPrivateKey)}
                className="p-1 rounded hover:bg-gray-300/20 transition-colors"
              >
                {showPrivateKey ? (
                  <EyeOff className="w-3 h-3 text-outline" />
                ) : (
                  <Eye className="w-3 h-3 text-outline" />
                )}
              </button>
              <button
                onClick={() => copyToClipboard(privateKey, "private")}
                className="p-1 rounded hover:bg-gray-300/20 transition-colors"
              >
                <Copy className="w-3 h-3 text-outline" />
              </button>
            </div>
          </div>
          <div className="font-mono text-sm p-3 rounded-lg border border-gray-500/10 bg-gray-300 text-text-light">
            {showPrivateKey ? truncateKey(privateKey) : "•".repeat(35)}
          </div>
        </div>
      </div>

      
      {copiedKey && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded text-xs bg-green-500 text-white">
          Copied to clipboard
        </div>
      )}
    </div>
  );
}
