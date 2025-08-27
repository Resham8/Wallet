import { useEffect, useState } from "react";
import { GenerateSeedPhase } from "../utils/SeedPhrase";
import { Button } from "./Button";

export default function SeedPhrase({onNext}:{onNext:(mnemonic:string)=>void}) {
  const [mnemonic, setMnemonic] = useState("");  
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const { mnemonic } = GenerateSeedPhase();
    setMnemonic(mnemonic);
    
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(mnemonic);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{backgroundColor: 'var(--color-layout)'}}>
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold mb-3" style={{color: 'var(--color-text-light)'}}>
            Secret Recovery Phrase
          </h1>
          <p className="text-lg opacity-70" style={{color: 'var(--color-text-light)'}}>
            Save these words in a safe place
          </p>
        </div>

        <div 
          className="rounded-2xl p-8 mb-8 border cursor-pointer transition-all duration-300 hover:border-opacity-60"
          style={{
            backgroundColor: 'var(--color-gray-500)',
            borderColor: 'var(--color-outline)',
            borderWidth: '1px'
          }}
          onClick={handleCopy}
        >
          <div className="grid grid-cols-3 gap-4 mb-6">
            {mnemonic.split(" ").map((word, i) => (
              <div 
                key={i} 
                className="relative p-4 rounded-xl border-1 transition-all duration-200 hover:border-opacity-80 bg-gray-400 flex items-center gap-5 border-outline"                
              >
                <span 
                  className="text-sm opacity-60 block mb-1 text-text-light"                  
                >
                  {i + 1}
                </span>
                <span 
                  className="font-medium text-base text-text-light"                  
                >
                  {word}
                </span>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200"
              style={{
                backgroundColor: copied ? 'var(--color-gray-300)' : 'transparent',
                color: 'var(--color-text-light)',
                opacity: copied ? '1' : '0.6'
              }}
            >
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform duration-200"
              >
                {copied ? (
                  <path 
                    d="M20 6L9 17l-5-5" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                ) : (
                  <path 
                    d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2m8 0V2a2 2 0 0 0-2-2H10a2 2 0 0 0-2 2v2m8 0H8" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                )}
              </svg>
              <span className="text-sm font-medium">
                {copied ? 'Copied!' : 'Click anywhere to copy'}
              </span>
            </div>
          </div>    
        </div>

        <div className="text-center">
          <Button className="rounded-xl px-8 py-4 text-lg font-medium" onClick={() => onNext(mnemonic)}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}