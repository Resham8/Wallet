import { useState } from "react";
import { Button } from "../components/Button";
import Logo from "../components/icons/Logo";
import SelectNetwork from "../components/SelectNetwork";
import SeedPhrase from "../components/SeedPhase";
import CreateWallet from "../components/CreateWallet";

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    network: "",
    mnemonic: "",
    wallet: null,
  });

  const nextStep = () => setStep((s) => s + 1);

  return (
    <div className="bg-layout w-screen h-screen">
      {step === 0 && (
        <div className="min-h-screen bg-[#0b0d0f] flex items-center justify-center">
          <div className="flex flex-col justify-center items-center w-96 gap-8">
            <div className="w-24 h-24 bg-[#2e3137] flex items-center justify-center rounded-full border border-[#949290]/20">
              <Logo size={32} color="#fdfdfd" />
            </div>

            <div className="text-2xl font-medium text-[#fcfcfd] text-center">
              Welcome To RAYNE
            </div>

            <div className="flex flex-col gap-3 w-full">
              <Button
                onClick={() => nextStep()}
                variant="dark"
                className="bg-[#3a3a3a] hover:bg-[#3a3a3a]/80 w-full h-12 text-[#fcfcfd]"
              >
                Generate Wallet
              </Button>

              <Button className="w-full h-12 bg-[#fcfcfd] text-[#181e26] hover:bg-[#fcfcfd]/90">
                I already have a Wallet
              </Button>
            </div>
          </div>
        </div>
      )}
      {step === 1 && (
        <SelectNetwork
          network={formData.network}
          onNext={(network) => {
            setFormData({ ...formData, network });
            nextStep();
          }}
        />
      )}

      {step === 2 && (
        <SeedPhrase
          onNext={(mnemonic) => {
            setFormData({ ...formData, mnemonic });
            nextStep();
          }}
        />
      )}
      {
        step=== 3 && (
          <CreateWallet formData={formData}/>
        )
      }
    </div>
  );
}
