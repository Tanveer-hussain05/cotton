import Link from "next/link";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function CreateAccountPage() {
  return (
    <div className="w-full max-w-sm">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1 mb-4">
          <div className="bg-primary-400 text-white font-black text-sm px-1.5 py-0.5 rounded">COTTON</div>
          <span className="font-black text-2xl">BOX</span>
        </div>
        <p className="text-xs text-gray-400">Jordan</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h1 className="text-xl font-bold mb-5">Create account</h1>

        <div className="space-y-4">
          <Input label="Your name" placeholder="First and last name" id="name" />
          <Input label="Email" type="email" placeholder="" id="email" />
          <Input label="Password" type="password" placeholder="At least 6 characters" id="password" />
          <Input label="Re-enter password" type="password" placeholder="" id="confirm-password" />

          <Button className="w-full" size="lg">Verify email</Button>
        </div>

        <p className="text-xs text-gray-500 mt-4">By creating an account, you agree to CottonBox&apos;s <Link href="#" className="text-blue-600 hover:underline">Terms of Use</Link> and <Link href="#" className="text-blue-600 hover:underline">Privacy Notice</Link>.</p>
      </div>

      <p className="text-center text-sm mt-4 text-gray-600">Already have an account? <Link href="/sign-in" className="text-blue-600 hover:underline">Sign in</Link></p>
    </div>
  );
}
