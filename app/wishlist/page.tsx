'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { Heart, Trash2, ShoppingCart } from 'lucide-react';

interface WishlistItem {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  customSuit: string;
}

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([
    {
      id: '1',
      name: 'Meet Kelsey Ahrenson',
      category: 'Creating healthy lifestyle',
      price: 99,
      rating: 5,
      reviews: 99,
      image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=500&fit=crop',
      customSuit: 'Custom Pink Figure Suit',
    },
    {
      id: '2',
      name: 'Meet Gissele Quezadq',
      category: 'Became a coach',
      price: 99,
      rating: 5,
      reviews: 99,
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop',
      customSuit: 'Custom Pink Bikini Suit',
    },
    {
      id: '3',
      name: 'Meet Sarah',
      category: 'Passion Driven',
      price: 99,
      rating: 5,
      reviews: 99,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
      customSuit: 'Custom Green Wellness Suit',
    },
  ]);

  const [cart, setCart] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<WishlistItem | null>(null);

  const removeFromWishlist = (id: string) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id));
  };

  const addToCart = (item: WishlistItem) => {
    setCart([...cart, item]);
    alert(`${item.name} added to cart!`);
  };

  const openProductModal = (item: WishlistItem) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  return (
    <>
      <Navbar cartCount={cart.length} wishlistCount={wishlistItems.length} />

      <main className="min-h-screen bg-background py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">My Wishlist</h1>
            <p className="text-muted-foreground">
              {wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''} saved
            </p>
          </div>

          {wishlistItems.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-lg text-muted-foreground mb-6">Your wishlist is empty</p>
              <Link
                href="/"
                className="px-6 py-3 bg-primary text-white hover:bg-primary/90 font-semibold transition-colors inline-block"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow group"
                >
                  {/* Product Image */}
                  <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden group">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors"
                    >
                      <Heart className="w-5 h-5 fill-white" />
                    </button>
                    <button
                      onClick={() => addToCart(item)}
                      className="absolute bottom-4 right-4 p-2 rounded-full bg-white text-foreground hover:bg-primary hover:text-white transition-all"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="font-bold text-foreground mb-2 text-lg">{item.name}</h3>

                    <p className="text-sm text-gray-500 mb-1 flex items-center gap-1">
                      📍 {item.category}
                    </p>

                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex">
                        {[...Array(item.rating)].map((_, i) => (
                          <span key={i} className="text-yellow-500">
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="text-xs text-gray-600">({item.reviews})</span>
                    </div>

                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{item.customSuit}</p>

                    <p className="text-xl font-bold text-primary mb-4">${item.price}</p>

                    <div className="space-y-2">
                      <button
                        onClick={() => openProductModal(item)}
                        className="w-full py-2 border border-primary text-primary hover:bg-primary hover:text-white font-medium transition-colors rounded-lg"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => addToCart(item)}
                        className="w-full py-2 bg-primary text-white hover:bg-primary/90 font-medium transition-colors rounded-lg"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="w-full py-2 border border-red-300 text-red-600 hover:bg-red-50 font-medium transition-colors rounded-lg flex items-center justify-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Product Modal */}
      {showModal && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="flex gap-6 p-6">
              <div className="flex-1 relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden">
                <Image
                  src={selectedItem.image || "/placeholder.svg"}
                  alt={selectedItem.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 flex flex-col">
                <h2 className="text-2xl font-bold text-foreground mb-2">{selectedItem.name}</h2>
                <p className="text-gray-600 mb-4">{selectedItem.category}</p>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(selectedItem.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-500">
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({selectedItem.reviews} reviews)</span>
                </div>

                <p className="text-lg font-bold text-primary mb-4">${selectedItem.price}</p>

                <p className="text-sm text-gray-600 mb-6">{selectedItem.customSuit}</p>

                <div className="flex gap-3 mb-4">
                  <button
                    onClick={() => removeFromWishlist(selectedItem.id)}
                    className="flex-1 py-2 border border-red-300 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    <Heart className="w-4 h-4 fill-current" />
                    Remove
                  </button>
                  <button
                    onClick={() => {
                      addToCart(selectedItem);
                      setShowModal(false);
                    }}
                    className="flex-1 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
                  >
                    Add to Cart
                  </button>
                </div>

                <button
                  onClick={() => setShowModal(false)}
                  className="w-full py-2 border border-gray-300 text-foreground rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
