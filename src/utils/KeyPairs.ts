import nacl from "tweetnacl";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";
import { HDNodeWallet } from "ethers";
import { mnemonicToSeed } from "@scure/bip39";
import { Buffer } from "buffer";

interface SolanaWallet {
  publicKey: string;
  privateKey: string;
  path: string;
}

interface EthWallet {
  publicKey: string;
  privateKey: string;
  address: string;
  path: string;
}


export async function GenerateSolanaKeyPair(
  mnemonic: string,
  index = 0
): Promise<SolanaWallet> {
  const seed = await mnemonicToSeed(mnemonic);
  const path = `m/44'/501'/${index}'/0'`;

  const derivedSeed = derivePath(path, Buffer.from(seed)).key;
  const keypair = nacl.sign.keyPair.fromSeed(derivedSeed);

  return {
    publicKey: Keypair.fromSecretKey(keypair.secretKey).publicKey.toBase58(),
    privateKey: Buffer.from(keypair.secretKey).toString("hex"),
    path
  };
}

export async function GenerateEthKeyPair(
  mnemonic: string,
  index = 0
): Promise<EthWallet> {
  const seed = await mnemonicToSeed(mnemonic);
  const root = HDNodeWallet.fromSeed(seed);

  const path = `m/44'/60'/0'/0/${index}`;
  const wallet = root.derivePath(path);

  return {
    publicKey: wallet.publicKey,
    privateKey: wallet.privateKey,
    address: wallet.address,
    path
  };
}
