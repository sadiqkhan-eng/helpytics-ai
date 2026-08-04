import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Create your account</h1>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">Join the Helplytics AI community</p>
        </div>
        <SignUp
          appearance={{
            elements: {
              formButtonPrimary: "bg-accent hover:bg-accent-dark",
              card: "shadow-none border border-neutral-200 dark:border-neutral-800",
            },
          }}
          routing="path"
          path="/sign-up"
          signInUrl="/sign-in"
          fallbackRedirectUrl="/onboarding"
        />
      </div>
    </div>
  );
}
