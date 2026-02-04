'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  category: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'How to Choose the Perfect Competition Suit',
    excerpt: 'Learn the key factors to consider when selecting your ideal competition suit that will help you perform at your best.',
    content: 'When choosing a competition suit, consider your body type, the type of competition, and the colors that make you feel confident.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=500&h=300&fit=crop',
    date: '2025-01-15',
    author: 'Sarah Johnson',
    category: 'Styling Guide',
  },
  {
    id: '2',
    title: 'Training Tips from Pro Athletes',
    excerpt: 'Get exclusive training advice from our featured athletes who have competed at the highest levels.',
    content: 'Pro athletes share their training routines, diet tips, and mental preparation strategies that helped them succeed.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=500&h=300&fit=crop',
    date: '2025-01-10',
    author: 'Mike Chen',
    category: 'Training',
  },
  {
    id: '3',
    title: 'Fabric Care and Maintenance Guide',
    excerpt: 'Keep your competition suit looking pristine with our comprehensive care and maintenance guide.',
    content: 'Learn how to properly wash, dry, and store your suit to maintain its quality and longevity for years to come.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=500&h=300&fit=crop',
    date: '2025-01-05',
    author: 'Emily Davis',
    category: 'Care Guide',
  },
  {
    id: '4',
    title: 'Behind the Scenes: Meet Our Designers',
    excerpt: 'Discover the creative minds behind Competition Suit Shop and their design philosophy.',
    content: 'Our designers share their inspiration, design process, and vision for creating suits that empower athletes.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop',
    date: '2024-12-28',
    author: 'Lisa Wong',
    category: 'Behind the Scenes',
  },
  {
    id: '5',
    title: 'Color Psychology in Competition Wear',
    excerpt: 'Explore how colors can impact confidence and performance in the competition arena.',
    content: 'Different colors have different psychological effects. Learn which colors work best for your personality and goals.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&h=300&fit=crop',
    date: '2024-12-20',
    author: 'Alex Rodriguez',
    category: 'Psychology',
  },
  {
    id: '6',
    title: 'Custom Suit Success Stories',
    excerpt: 'Real stories from athletes who transformed their performance with custom competition suits.',
    content: 'Read inspiring testimonials from athletes across different disciplines who achieved their goals with our suits.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop',
    date: '2024-12-15',
    author: 'James Martinez',
    category: 'Success Stories',
  },
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [...new Set(BLOG_POSTS.map((post) => post.category))];

  const filteredPosts = selectedCategory
    ? BLOG_POSTS.filter((post) => post.category === selectedCategory)
    : BLOG_POSTS;

  return (
    <>
      <Navbar cartCount={0} wishlistCount={0} />

      <main className="min-h-screen bg-background py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Competition Suit Blog</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Stay updated with the latest tips, stories, and insights from the world of competition suits and athletic performance.
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-8 flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === null
                  ? 'bg-primary text-white'
                  : 'bg-white border border-border text-foreground hover:border-primary'
              }`}
            >
              All Posts
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-white border border-border text-foreground hover:border-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow group"
              >
                {/* Featured Image */}
                <div className="relative aspect-video bg-gray-100 overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                  <span className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.author}</span>
                  </div>

                  <h2 className="text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-muted-foreground mb-6 line-clamp-3">{post.excerpt}</p>

                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                  >
                    Read More
                    <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Empty State */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-6">No posts found in this category.</p>
              <button
                onClick={() => setSelectedCategory(null)}
                className="px-6 py-3 bg-primary text-white hover:bg-primary/90 font-semibold transition-colors"
              >
                View All Posts
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
