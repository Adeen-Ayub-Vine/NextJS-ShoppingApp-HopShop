"use client";

import { ClerkLoaded, SignInButton, UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { ListOrdered } from "lucide-react";
//import { getAllCategories, getMyOrders } from "@/sanity/helpers/queries";

export default function AuthButtons({ ordersCount = 0 }) {
  const { isSignedIn } = useUser();
  // const categories = await getAllCategories();
  // let orders = null;
  // if (userId) {
  //   orders = await getMyOrders(userId);
  // }
  return (
    <div className="flex items-center gap-5">
      {isSignedIn ? (
        <>
          <Link href="/orders" className="group relative">
            <ListOrdered className="w-5 h-5 group-hover:text-darkColor hoverEffect" />
            <span className="absolute -top-1 -right-1 bg-darkColor text-white h-3.5 w-3.5 rounded-full text-xs font-semibold flex items-center justify-center">
              {ordersCount} {/* {orders?.length ? orders?.length : 0} */}
            </span>
          </Link>

          <UserButton />
        </>
      ) : (
        <SignInButton mode="modal">
          <button className="text-sm font-semibold hover:text-darkColor hoverEffect">
            Login
          </button>
        </SignInButton>
      )}
    </div>
  );
}
