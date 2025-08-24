import { generateMnemonic } from "@scure/bip39";
import { wordlist } from "@scure/bip39/wordlists/english";

export function GenerateSeedPhase() {
  const mnemonic = generateMnemonic(wordlist);
  // const seed = mnemonicToSeedSync(mnemonic);
  return {mnemonic};
}


