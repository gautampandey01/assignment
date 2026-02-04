'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Youtube, Mail, Phone } from 'lucide-react';
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

export default function Footer() {
  return (
    <footer className={`w-full bg-white border-t ${montserrat.className}`}>
<div className="max-w-7xl mx-auto lg:mx-50 px-4 md:px-6 py-8 md:py-16 flex flex-col gap-8 md:gap-12">

        {/* TOP SECTION */}
        <div className="flex flex-col lg:flex-row gap-8 md:gap-16">

          {/* BRAND */}
          <div className="flex flex-col gap-4 md:gap-6 w-full lg:w-1/4 md:pl-1 min-w-0 md:min-w-[260px]">
            <h2 className="text-pink-500 font-semibold text-lg md:text-xl">
              CompetitionSuitShop
            </h2>

            <div className="flex flex-col gap-2 md:gap-3 text-sm md:text-[15px] text-gray-600">
              <div className="flex items-center gap-2">
                <Instagram size={16} className="flex-shrink-0" />
                <span>@competitionsuitshop</span>
              </div>

              <div className="flex items-center gap-2">
                <Youtube size={16} className="flex-shrink-0" />
                <span>Competition Suit Shop</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail size={16} className="flex-shrink-0" />
                <span className="break-all">info@competitionsuitshop.com</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0" />
                <span>+1-646-755-9535</span>
              </div>
            </div>
          </div>

          {/* RHS */}
          <div className="flex flex-col gap-8 md:gap-14 w-full lg:w-3/4">

            {/* COMPANY + RESOURCES */}
            <div className="flex flex-col gap-8 md:flex-row md:gap-24">

              {/* COMPANY */}
              <div className="flex flex-col gap-4 md:gap-5">
                <h3 className="font-semibold text-sm md:text-[15px]">Company</h3>

                {/* Mobile: Single Column */}
                <div className="flex flex-col gap-2 text-sm text-gray-600 md:hidden">
                  {[
                    'Home',
                    'Reviews',
                    'Blogs',
                    'About Us',
                    'Best Time to Order',
                    'Bikini Top Style',
                    'Bikini Bottom Style',
                    'Figuresuit Top Style',
                    'Figuresuit Bottom Style',
                  ].map((i) => (
                    <Link key={i} href="#" className="hover:text-pink-600 transition">
                      {i}
                    </Link>
                  ))}
                </div>

                {/* Desktop: Two Columns */}
                <div className="hidden md:flex gap-16 text-[15px] text-gray-600">
                  <div className="flex flex-col gap-2.5 min-w-[240px]">
                    {[
                      'Home',
                      'Reviews',
                      'Blogs',
                      'About Us',
                      'Best Time to Order',
                    ].map((i) => (
                      <Link key={i} href="#" className="whitespace-nowrap hover:text-pink-600 transition">
                        {i}
                      </Link>
                    ))}
                  </div>

                  <div className="flex flex-col gap-2.5 min-w-[280px]">
                    {[
                      'Bikini Top Style',
                      'Bikini Bottom Style',
                      'Figuresuit Top Style',
                      'Figuresuit Bottom Style',
                    ].map((i) => (
                      <Link key={i} href="#" className="whitespace-nowrap hover:text-pink-600 transition">
                        {i}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* RESOURCES */}
              <div className="flex flex-col gap-4 md:gap-5">
                <h3 className="font-semibold text-sm md:text-[15px]">Resources</h3>

                {/* Mobile: Single Column */}
                <div className="flex flex-col gap-2 text-sm text-gray-600 md:hidden">
                  {[
                    'My Account',
                    'Custom Competition Suit',
                    'NPC Bikini Competition Suits',
                    'Gift Cards',
                    'Measurement Guide',
                    'Payment Plan',
                    'Why choose us',
                  ].map((i) => (
                    <Link key={i} href="#" className="hover:text-pink-600 transition">
                      {i}
                    </Link>
                  ))}
                </div>

                {/* Desktop: Two Columns */}
                <div className="hidden md:flex gap-16 text-[15px] text-gray-600">
                  <div className="flex flex-col gap-2.5 min-w-[300px]">
                    {[
                      'My Account',
                      'Custom Competition Suit',
                      'NPC Bikini Competition Suits',
                      'Gift Cards',
                    ].map((i) => (
                      <Link key={i} href="#" className="whitespace-nowrap hover:text-pink-600 transition">
                        {i}
                      </Link>
                    ))}
                  </div>

                  <div className="flex flex-col gap-2.5 min-w-[240px]">
                    {[
                      'Measurement Guide',
                      'Payment Plan',
                      'Why choose us',
                    ].map((i) => (
                      <Link key={i} href="#" className="whitespace-nowrap hover:text-pink-600 transition">
                        {i}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* HELP CENTER */}
            <div className="flex flex-col gap-4 md:gap-6">
              <h3 className="font-semibold text-sm md:text-[15px]">Help Center</h3>

              <div className="flex flex-col md:grid md:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-6 text-sm md:text-[15px] text-gray-600">
                {[
                  'Contact Us',
                  'FAQs',
                  'Schedule a Consult',
                  'Returns and Remake',
                  'Cancellation Policy',
                  'Refund Policy',
                  'Privacy Policy',
                  'Payment & Delivery',
                  'Coronavirus Update',
                  'Terms & Conditions',
                ].map((i) => (
                  <Link key={i} href="#" className="hover:text-pink-600 transition">
                    {i}
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs md:text-[14px] text-gray-500 text-center md:text-left">
            © 2023 Competition Suit Shop
          </p>

          <div className="flex items-center gap-3 md:gap-4 flex-wrap justify-center">
            <Image src="/visa.svg" alt="Visa" width={42} height={26} className="w-9 h-auto md:w-[42px]" />
            <Image src="/mastercard.svg" alt="Mastercard" width={42} height={26} className="w-9 h-auto md:w-[42px]" />
            <Image src="/americanexpress.svg" alt="Amex" width={55} height={26} className="w-12 h-auto md:w-[55px]" />
            <Image src="/googlewallet.svg" alt="Google Pay" width={42} height={26} className="w-9 h-auto md:w-[42px]" />
            <Image src="/paypal.svg" alt="PayPal" width={42} height={26} className="w-9 h-auto md:w-[42px]" />
          </div>
        </div>
      </div>
    </footer>
  );
}