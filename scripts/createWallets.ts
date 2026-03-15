import { Keypair } from "@solana/web3.js";
import fs from "fs";

function saveWallet(name: string, keypair: Keypair) {
  const secret = JSON.stringify(Array.from(keypair.secretKey));
  fs.writeFileSync(`wallets/${name}.json`, secret);
}

const wallet1 = Keypair.generate();
const wallet2 = Keypair.generate();

saveWallet("wallet1", wallet1);
saveWallet("wallet2", wallet2);

console.log("Wallet1:", wallet1.publicKey.toBase58());
console.log("Wallet2:", wallet2.publicKey.toBase58());
