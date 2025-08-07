"use client";

import { useUserStore } from "@/store/userStore";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserIcon } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { logoutUser } from "@/services/auth.service";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
const Navbar = () => {
  const { isLoggedIn, user, logout } = useUserStore();
  const router = useRouter();

  const { mutate } = useMutation({
    mutationFn: logoutUser,
    onSuccess: (data) => {
      toast.success(data.message);
      router.push("/login");
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const handleLogout = () => {
    mutate();
    logout();
  };

  const { cart } = useCartStore();

  return (
    <nav className="bg-emerald-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <div className="bg-white rounded-full p-1 mr-2">
              <div className="bg-emerald-400 rounded-full w-8 h-8 flex items-center justify-center">
                <span className="text-emerald-800 font-bold text-lg">G</span>
              </div>
            </div>
            <span className="text-xl font-bold tracking-wide">GreenBasket</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <a
              href="#"
              className="px-3 py-2 rounded-md text-sm font-medium hover:bg-emerald-700 transition duration-300"
            >
              Home
            </a>
            <a
              href="#"
              className="px-3 py-2 rounded-md text-sm font-medium hover:bg-emerald-700 transition duration-300"
            >
              Categories
            </a>
            <a
              href="#"
              className="px-3 py-2 rounded-md text-sm font-medium hover:bg-emerald-700 transition duration-300"
            >
              Deals
            </a>
            <a
              href="#"
              className="px-3 py-2 rounded-md text-sm font-medium hover:bg-emerald-700 transition duration-300"
            >
              Recipes
            </a>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-6">
            <button className="p-1 rounded-full hover:bg-emerald-700">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                ></path>
              </svg>
            </button>

            {isLoggedIn && (
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <UserIcon className="cursor-pointer" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout}>
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            <div className="relative">
              <button className="p-1 rounded-full hover:bg-emerald-700">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  ></path>
                </svg>
              </button>
              <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cart.length}
              </span>
            </div>

            {!isLoggedIn && (
              <Link href="/register">
                <button className="ml-4 bg-emerald-800 hover:bg-emerald-900 px-4 py-2 rounded-full text-sm font-medium transition duration-300">
                  Sign In
                </button>
              </Link>
            )}

            {isLoggedIn && <h2>{user?.name}</h2>}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
