import { useState } from "react";
import { GenerateEthKeyPair, GenerateSolanaKeyPair } from "../utils/KeyPairs";
import { Button } from "./Button";
import WalletCard from "./WalletCard";

export default function CreateWallet({
  formData,
}: {
  formData: { network: string; mnemonic: string; wallet: null };
}) {
  const [wallets, setWallets] = useState<
    { publicKey: string; privateKey: string }[]
  >([]);

  async function handleCreateWallet() {
    const index = wallets.length;

    if (formData.network === "solana") {
      // const solWallet =  GenerateSolanaKeyPair(formData.mnemonic, index);
      // setWallets((prev) => [...prev, solWallet]);
    } else if (formData.network === "ethereum") {
      const ethWallet = await GenerateEthKeyPair(formData.mnemonic, index);
      setWallets((prev) => [...prev, ethWallet]);
    }
  }

  return (
    <div className="bg-layout min-h-screen w-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pr-25 mb-8 lg:mb-12">
          <div className="flex-1">
            <h1 className="text-text-light font-bold text-3xl sm:text-4xl lg:text-5xl capitalize leading-tight">
              {formData.network} Wallet
            </h1>
            <p className="text-text-light/70 text-sm sm:text-base mt-2">
              Manage your {formData.network} wallets securely
            </p>
          </div>

          <div className="flex-shrink-0">
            <Button
              className="rounded-lg px-6 py-3 text-sm font-medium shadow-lg hover:shadow-xl transition-all duration-200"
              onClick={handleCreateWallet}
            >
              Generate New Wallet
            </Button>
          </div>
        </div>

        
        <div className="space-y-6">
          {wallets.length > 0 ? (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-text-light font-semibold text-xl lg:text-2xl">
                  Your Wallets ({wallets.length})
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 lg:gap-6">
                {wallets.map((w, i) => (
                  <div
                    key={i}
                    className="transform transition-all duration-200 hover:scale-[1.02]"
                  >
                    <WalletCard
                      walletNumber={i + 1}
                      publicKey={w.publicKey}
                      privateKey={w.privateKey}
                      cryptoSymbol={formData.network}
                    />
                  </div>
                ))}
              </div>
            </>
          ) : (
            
            <div className="text-center py-16 lg:py-24">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 mx-auto mb-6 bg-text-light/10 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-text-light/50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                </div>
                <h3 className="text-text-light font-semibold text-xl mb-2">
                  No Wallets Yet
                </h3>
                <p className="text-text-light/70 mb-6">
                  Generate your first {formData.network} wallet to get started
                </p>
                <Button
                  className="rounded-lg px-8 py-3 font-medium"
                  onClick={handleCreateWallet}
                >
                  Create First Wallet
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
