import {
  SignInButton,
  SignOutButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import React from "react";

const Header = () => {
  // console.log();
  return (
    <header className="flex items-center justify-between px-4 py-2 bg-black shadow">
      {/* Logo on left */}
      <div className="text-xl font-bold">MyLogo</div>

      {/* Empty space on right */}
      <div className="w-60 flex gap-7">
        <SignedOut>
          <SignInButton mode="modal" />
        </SignedOut>
        <SignedIn>
          <SignOutButton />
          <UserButton />
        </SignedIn>
      </div>
    </header>
  );
};

export default Header;
