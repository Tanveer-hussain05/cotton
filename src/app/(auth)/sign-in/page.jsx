import Link from "next/link";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function SignInPage() {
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
        <h1 className="text-xl font-bold mb-5">Sign in</h1>

        <div className="space-y-4">
          <Input label="Email or mobile phone number" type="email" placeholder="" id="email" />
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <Link href="#" className="text-xs text-blue-600 hover:underline">Forgot your password?</Link>
            </div>
            <Input type="password" id="password" />
          </div>

          <Button className="w-full" size="lg">Continue</Button>
        </div>

        <p className="text-xs text-gray-500 mt-4">By continuing, you agree to CottonBox&apos;s <Link href="#" className="text-blue-600 hover:underline">Terms of Use</Link> and <Link href="#" className="text-blue-600 hover:underline">Privacy Notice</Link>.</p>

        <div className="border-t mt-5 pt-4">
          <Link href="#" className="block text-center text-sm text-blue-600 hover:underline">Keep me signed in. Details</Link>
        </div>
      </div>

      <div className="text-center mt-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 border-t border-gray-300" />
          <span className="text-xs text-gray-500">New to CottonBox?</span>
          <div className="flex-1 border-t border-gray-300" />
        </div>
        <Link href="/create-account">
          <Button variant="outline" className="w-full">Create your CottonBox account</Button>
        </Link>
      </div>
    </div>
  );
}
