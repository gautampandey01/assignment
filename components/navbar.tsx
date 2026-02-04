'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ShoppingCart,
  User,
  Search,
  ChevronDown,
  Menu,
  X,
  Heart,
} from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  cartCount?: number;
  wishlistCount?: number;
}

export default function Navbar({
  cartCount = 0,
  wishlistCount = 0,
}: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="w-full sticky top-0 z-50 bg-white">
      {/* Top Banner – desktop only */}
      <div className="hidden lg:block w-full bg-pink-100 px-4 py-2.5 text-center">
        <p className="text-sm text-black">
          Reach us on Instagram @competitionsuitshop, and our seasoned experts
          will personally guide you
        </p>
      </div>

      {/* HEADER */}
      <div className="w-full border-b border-gray-200 bg-white px-4 py-4">
        <div className="flex w-full items-center justify-between lg:justify-normal">

          {/* MOBILE HAMBURGER */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden"
          >
            <Menu className="h-6 w-6 text-gray-700" />
          </button>

          {/* DESKTOP PHONE */}
          <div className="hidden lg:flex items-center gap-2 min-w-fit ml-8">
            <a
              href="tel:+16467559535"
              className="text-sm font-medium text-gray-700 underline"
            >
              +1 646 755 9535
            </a>
          </div>

          {/* LOGO */}
          <div className="flex-1 flex justify-center">
            <Image
              src="/logo.svg"
              alt="CompetitionSuitShop"
              width={200}
              height={35}
              priority
            />
          </div>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-6 mr-2 lg:mr-8">

            {/* PROFILE */}
            <User className="h-5 w-5 text-gray-700 cursor-pointer" />

            {/* WISHLIST – DESKTOP ONLY */}
            <Link
              href="/wishlist"
              className="relative hidden lg:block text-gray-700 hover:text-pink-600 transition"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-2 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* CART */}
            <Link href="/cart" className="relative">
              <ShoppingCart className="h-5 w-5 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* DESKTOP NAV */}
      <nav className="hidden lg:block w-full border-b border-gray-200 bg-white px-4 py-3">
        <div className="flex w-full items-center gap-4">
          <div className="flex items-center gap-20 ml-8">
            <Link href="#" className="flex items-center gap-1 text-sm font-medium">
              Competition Suit <ChevronDown className="h-4 w-4" />
            </Link>
            <Link href="#" className="flex items-center gap-1 text-sm font-medium">
              Style & Measurement Guide <ChevronDown className="h-4 w-4" />
            </Link>
            <Link href="#" className="text-sm font-medium">
              Buy now, Design later
            </Link>
            <Link href="#" className="text-sm font-medium">
              Schedule a Consult
            </Link>
            <Link href="/blog" className="text-sm font-medium">
              Blog
            </Link>
          </div>

          <div className="relative ml-auto mr-8 w-[320px]">
            <input
              type="text"
              placeholder="Search your Competition Suit"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 rounded-lg border pl-4 pr-10 text-sm"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white">
          <div className="flex items-center justify-between px-4 py-4 border-b">
            <span className="font-semibold">Menu</span>
            <button onClick={() => setMobileMenuOpen(false)}>
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex flex-col gap-6 px-6 py-8 text-[16px] font-medium">
            <Link href="#">Competition Suit</Link>
            <Link href="#">Style & Measurement Guide</Link>
            <Link href="#">Buy now, Design later</Link>
            <Link href="#">Schedule a Consult</Link>
            <Link href="/blog">Blog</Link>
          </div>
        </div>
      )}
    </div>
  );
}
