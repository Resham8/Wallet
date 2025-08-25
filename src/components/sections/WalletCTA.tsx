import { Button } from "../Button";

export default function WalletCTA() {
  return (
    <div className="w-full min-h-full bg-white pt-20">
      <div className="text-center space-y-5">
        <h2 className="font-semibold text-xl lg:text-3xl">Ready to Go Glasses?</h2>
        <h3 className="text-slate-700 text-md lg:text-lg">
          Start using Your Wallet today- no native tokens required.
        </h3>
        <div className="my-5">
          <Button variant="dark">Get Started</Button>
        </div>
      </div>
      <div>
        <img src="./footer-coins.png" alt="" className="w-full h-full" />
      </div>
    </div>
  );
}
