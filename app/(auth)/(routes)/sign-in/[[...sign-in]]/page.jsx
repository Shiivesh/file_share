'use client';

import { SignIn } from '@clerk/nextjs';

export default function Page() {
  return (
    <main className="flex h-screen w-full">
      {/* Left side - Welcome Section */}
      <div
        className="hidden lg:flex w-1/2 items-center justify-center bg-cover bg-center p-10 text-white"
        style={{
          backgroundImage:
            "url('https://www.varonis.com/hubfs/Imported_Blog_Media/secure-files-hero-3.png?w=1575&q=80&auto=format&fit=crop')",
        }}
      >
        <div className="max-w-md">
          <h1 className="text-4xl font-bold mb-4">Welcome to File Sharing App 🐙</h1>
          <p className="text-lg">
            Securely upload, store, and share your files anytime, anywhere.
          </p>
        </div>
      </div>

      {/* Right side - Clerk Sign In */}
      <div className="flex w-full lg:w-1/2 items-center justify-center bg-white">
        <div className="w-full max-w-md px-4">
          <SignIn path="/sign-in" routing="path" signUpUrl="/sign-up" />
        </div>
      </div>
    </main>
  );
}
