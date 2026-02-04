'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { Trash2, Plus, Minus } from 'lucide-react';
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

interface CartItem {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  quantity: number;
  discount: number;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: '1',
      name: 'Orange Pink Wellness Competition Suit (BMI51-29)',
      price: 379,
      originalPrice: 426,
      image: '/bikini1.svg',
      quantity: 1,
      discount: 11,
    },
    {
      id: '2',
      name: 'Orange Purple Wellness Competition Suit (BMI51-29)',
      price: 329,
      originalPrice: 379,
      image: '/bikini2.svg',
      quantity: 1,
      discount: 13,
    },
  ]);

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) return;
    setCartItems(items =>
      items.map(i => (i.id === id ? { ...i, quantity } : i))
    );
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(i => i.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  return (
    <div className={`w-full min-h-screen bg-white ${montserrat.className}`}>
      
    

      <Navbar cartCount={cartItems.length} wishlistCount={0} />

      <main className="max-w-full mx-4 sm:mx-8 lg:mx-35 px-1 py-8 sm:py-12 lg:py-18 mb-20 sm:mb-28 lg:mb-26">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-60">
          
          {/* LEFT SIDE */}
          <div className="lg:col-span-2">
            <h1 className="text-lg sm:text-xl font-semibold mb-4">Shopping Bag</h1>
            <div className="border-t border-gray-300 mb-6 lg:mb-10" />

            {cartItems.length === 0 ? (
              <div className="py-12 sm:py-24 text-center">
                <p className="text-base sm:text-lg text-gray-600 mb-6">
                  Your shopping bag is empty
                </p>
                <Link
                  href="/"
                  className="inline-block px-6 sm:px-8 py-2.5 sm:py-3 bg-pink-600 text-white rounded-full font-semibold text-sm sm:text-base"
                >
                  Add items
                </Link>
              </div>
            ) : (
              <div className="space-y-6 sm:space-y-8 lg:space-y-12">
                {cartItems.map((item, index) => (
                  <div key={item.id}>
                    <div className="flex gap-3 sm:gap-6 lg:gap-8">
                      <div className="w-20 h-24 sm:w-24 sm:h-28 lg:w-28 lg:h-32 relative flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm text-gray-800 mb-2 sm:mb-3">
                          {item.name}
                        </p>

                        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                          <span className="text-xs bg-green-600 text-white px-1.5 sm:px-2 py-0.5 rounded-full">
                            {item.discount}% OFF
                          </span>
                          <span className="text-xs sm:text-sm text-green-600">
                            Savings on this order
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 sm:gap-2 mt-12">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="w-8 h-8 sm:w-10 sm:h-10 border border-gray-300 rounded flex items-center justify-center text-gray-600"
                          >
                            <Minus size={12} className="sm:w-3.5 sm:h-3.5" />
                          </button>

                          <div className="w-10 h-8 sm:w-12 sm:h-10 border border-gray-300 rounded flex items-center justify-center text-xs sm:text-sm">
                            {item.quantity}
                          </div>

                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="w-8 h-8 sm:w-10 sm:h-10 border border-gray-300 rounded flex items-center justify-center text-gray-600"
                          >
                            <Plus size={12} className="sm:w-3.5 sm:h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between flex-shrink-0">
                        <div className="text-right">
                          <span className="block text-xs sm:text-sm line-through text-gray-400">
                            ${item.originalPrice.toFixed(2)}
                          </span>
                          <span className="block text-sm sm:text-base font-semibold text-gray-900">
                            ${item.price.toFixed(2)}
                          </span>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-red-500 mt-4 sm:mt-12"
                        >
                          <Trash2 size={20} className="sm:w-[23px] sm:h-[23px]" />
                        </button>
                      </div>
                    </div>

                    {index < cartItems.length - 1 && (
                      <div className="border-t border-gray-300 mt-6 sm:mt-8 lg:mt-12" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT SIDE */}
          {cartItems.length > 0 && (
            <div className="lg:pl-0 mt-8 lg:mt-0">
              <h3 className="text-base sm:text-lg font-medium mb-4">Discount</h3>
              <div className="border-t border-gray-300 mb-4 sm:mb-6" />

              <div className="flex gap-2 mb-4 sm:mb-6">
                <input className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 bg-pink-50 border border-pink-300 rounded text-sm sm:text-base" />
                <button className="px-4 sm:px-6 bg-pink-300 rounded font-medium text-sm sm:text-base">
                  Apply
                </button>
              </div>

              <div className="border-t border-gray-300 mb-4 sm:mb-6" />

              <h3 className="text-base sm:text-lg font-medium mb-4">
                Payment Summary
              </h3>
              <div className="border-t border-gray-300 mb-4 sm:mb-6" />

              <div className="space-y-2.5 sm:space-y-3 text-sm mb-4 sm:mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery fee</span>
                  <span className="font-semibold">$0.00</span>
                </div>

                <div className="border-t pt-2.5 sm:pt-3 flex justify-between font-semibold text-sm sm:text-base">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full py-2.5 sm:py-3 bg-pink-600 text-white rounded-full font-semibold text-sm sm:text-base">
                Checkout
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}