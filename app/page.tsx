'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { Heart, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const PRODUCTS = [
  {
    productId: 'BM151-27',
    productName: 'Pink Wellness Competition Suit',
    buttonImage: '/bikini1.svg',
  },
  {
    productId: 'BM151-28',
    productName: 'Purple Wellness Competition Suit',
    buttonImage: '/bikini2.svg',
  },
  {
    productId: 'BM151-29',
    productName: 'Green Wellness Competition Suit',
    buttonImage: '/bikini3.svg',
  },
];

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface ModalProduct {
  id: string;
  name: string;
  role: string;
  description: string;
  viewText: string;
  image: string;
  rating: number;
  reviews: string;

  // 👇 ADD THESE
  productId: string;
  buttonImage: string;
}



const MODAL_PRODUCTS: ModalProduct[] = [
  {
    id: '1',
    name: 'Gissele Quezadq',
    role: 'Became a coach',
    description: 'Placement text, to place everywhere. Please change it later according to the context it is kept around.',
    viewText: 'View suit',
    image: '/grid-2.jpg',
    rating: 5,
    reviews: '99',
  },
  {
    id: '2',
    name: 'Kelsey Ahronson',
    role: 'IFBB 2024, Florida Winner',
    description: 'Placement text, to place everywhere. Please change it later according to the context it is kept around.',
    viewText: 'View suit',
    image: '/testimonial-1.jpg',
    rating: 5,
    reviews: '99',
  },
  {
    id: '3',
    name: 'Sarah Anderson',
    role: 'Pro Coach & Athlete',
    description: 'Placement text, to place everywhere. Please change it later according to the context it is kept around.',
    viewText: 'View suit',
    image: '/grid-1.jpg',
    rating: 5,
    reviews: '99',
  },
];

const GRID_IMAGES = [
  '/grid-1.svg', '/hero-1.svg', '/hero-2.svg', '/grid-4.svg',
  '/hero-4.svg', '/grid-4.svg', '/grid-7.svg', '/grid-4.svg',
  '/hero-2.svg', '/grid-10.svg', '/grid-11.svg', '/grid-4.jpg',
  '/hero-1.svg', '/grid-3.jpg', '/hero-3.svg', '/grid-2.jpg',
];

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [selectedModal, setSelectedModal] = useState<ModalProduct | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: '1',
      name: 'Meet Kelsey Ahronson',
      role: 'IFBB 2024, Florida Winner',
      title: 'Choosing healthy lifestyle',
      description: 'Placement text, to place everywhere. Please change it later according to the context it is kept around.',
      productName: 'Custom Pink Figure Suit',
      productImage: '/bikini1.svg',
      image: '/hero-3.svg',
    },
    {
      id: '2',
      name: 'Meet Gissele Quezadq',
      role: 'IFBB 2024, Florida Winner',
      title: 'Choosing healthy lifestyle',
      description: 'Placement text, to place everywhere. Please change it later according to the context it is kept around.',
      productName: 'Custom Purple Figure Suit',
      productImage: '/bikini2.svg',
      image: '/hero-1.svg',
    },
    {
      id: '3',
      name: 'Meet Sarah Anderson',
      role: 'IFBB 2024, Florida Winner',
      title: 'Choosing healthy lifestyle',
      description: 'Placement text, to place everywhere. Please change it later according to the context it is kept around.',
      productName: 'Custom Green Figure Suit',
      productImage: '/bikini3.svg',
      image: '/hero-2.svg',
    },
  ];

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <Navbar cartCount={cartItems.length} wishlistCount={wishlist.length} />

      {/* Hero Section - 5 Images with Different Heights */}
      <section className="w-full py-8 md:py-16 bg-white">
        <div className="w-full px-4 md:px-8 flex justify-center">
          <div className="flex items-end gap-2 md:gap-4 overflow-x-auto pb-4 relative">
            {/* Image 1 - Shorter */}
            <div className="relative flex-shrink-0 w-40 md:w-64 h-64 md:h-96 rounded-2xl overflow-hidden">
              <Image
                src="/hero-1.svg"
                alt="Competition suit 1"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
            </div>

            {/* Image 2 - Medium Tall */}
            <div className="relative flex-shrink-0 w-40 md:w-64 h-72 md:h-[420px] rounded-2xl overflow-hidden">
              <Image
                src="/hero-2.svg"
                alt="Competition suit 2"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
            </div>

            {/* Image 3 - Tallest (Center) */}
            <div className="relative flex-shrink-0 w-40 md:w-64 h-80 md:h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="/hero-3.svg"
                alt="Competition suit 3"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
            </div>

            {/* Image 4 - Medium Tall */}
            <div className="relative flex-shrink-0 w-40 md:w-64 h-72 md:h-[420px] rounded-2xl overflow-hidden">
              <Image
                src="/hero-4.svg"
                alt="Competition suit 4"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
            </div>

            {/* Image 5 - Shorter */}
            <div className="relative flex-shrink-0 w-40 md:w-64 h-64 md:h-96 rounded-2xl overflow-hidden">
              <Image
                src="/hero-5.svg"
                alt="Competition suit 5"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
            </div>
          </div>

          {/* Blur effect at the end */}
          <div className="absolute right-0 top-12 bottom-12 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
        </div>
      </section>

      {/* Story Section */}
      <section className="w-full px-4 py-8 md:py-16 bg-white">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm md:text-xl font-medium uppercase tracking-widest mb-3 md:mb-4" style={{ color: '#000000A3', fontFamily: 'Montserrat, sans-serif' }}>
            GLIMPSE OF HAPPINESS
          </p>
          <h2 className="text-lg md:text-xl lg:text-3xl font-semibold text-black mb-8 md:mb-12 max-w-3xl mx-auto leading-tight px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Behind every custom suit lies a story of grit, transformation, and unshakable determination
          </h2>

          {/* Features Row */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-16 mb-8 md:mb-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
                <Image src="/worldwide.svg" alt="Worldwide" width={48} height={48} className="w-full h-full" />
              </div>
              <p className="text-sm md:text-base text-gray-900 font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>Worldwide Stories</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
                <Image src="/stunning.svg" alt="Stunning" width={48} height={48} className="w-full h-full" />
              </div>
              <p className="text-sm md:text-base text-gray-900 font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>Stunning Personalities</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
                <Image src="/unique.svg" alt="Unique" width={48} height={48} className="w-full h-full" />
              </div>
              <p className="text-sm md:text-base text-gray-900 font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>Unique Products</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 px-4">
            <button className="w-full sm:w-auto px-6 md:px-8 py-3 border-2 text-sm md:text-base text-black font-medium rounded-md hover:bg-pink-50 transition" style={{ borderColor: '#E10174', fontFamily: 'Montserrat, sans-serif' }}>
              Share your story with us
            </button>
            <Link href="#" className="w-full sm:w-auto px-6 md:px-8 py-3 text-sm md:text-base text-black font-medium underline hover:text-pink-600 transition text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Order your unique suit
            </Link>
          </div>
        </div>
      </section>

     {/* Testimonials Section */}
<section className="w-full px-4 py-8 md:py-16">
  <div className="mx-auto max-w-6xl">
    
    {/* Navigation */}
    <div className="flex justify-between items-center mb-6 md:mb-8">
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-900"></h2>
      <div className="flex gap-2 md:gap-4">
        <button
          onClick={prevTestimonial}
          className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-pink-600 text-white flex items-center justify-center hover:bg-pink-700 transition"
        >
          <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
        </button>
        <button
          onClick={nextTestimonial}
          className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-pink-600 text-white flex items-center justify-center hover:bg-pink-700 transition"
        >
          <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
        </button>
      </div>
    </div>

    {/* Testimonial Card */}
    <div
      className="bg-white rounded-3xl 
      p-4 md:p-6 lg:p-10 
      flex flex-col md:flex-row 
      items-center justify-center 
      gap-6 md:gap-16 
      max-w-7xl mx-auto"
    >
      
      {/* Image - Left */}
      <div
        className="flex-shrink-0 
        w-full md:w-80 lg:w-96 
        h-80 md:h-[500px] lg:h-[640px] 
        relative rounded-2xl overflow-hidden"
      >
        <Image
          src={testimonials[currentTestimonial].image || "/placeholder.svg"}
          alt={testimonials[currentTestimonial].name}
          fill
          className="object-cover"
        />
      </div>

      {/* Content - Right */}
      <div className="flex-1 flex flex-col justify-center w-full">
        
        {/* Name */}
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">
          {testimonials[currentTestimonial].name}
        </h3>

        {/* Medal + Role */}
        <div className="flex items-center gap-2 mb-6 md:mb-8">
          <Image src="/medal.svg" alt="Medal" width={20} height={20} />
          <p className="text-gray-600 text-xs md:text-sm">
            {testimonials[currentTestimonial].role}
          </p>
        </div>

        {/* Quote Box */}
        <div className="border border-black rounded-lg p-4 md:p-8 mb-6 md:mb-8 w-full md:max-w-sm h-auto md:h-48">
          <p className="font-semibold text-gray-900 mb-2 md:mb-3 text-lg md:text-xl">
            {testimonials[currentTestimonial].title}
          </p>
          <p className="text-gray-700 text-sm md:text-md leading-relaxed">
            {testimonials[currentTestimonial].description}
          </p>
        </div>

        {/* Product Section */}
        <div className="flex items-center justify-between gap-4">

          <div className="flex items-center gap-4 md:gap-6">
            
            {/* Product Image */}
            <div className="w-10 h-10 md:w-12 md:h-12 relative flex-shrink-0">
              <Image
                src={testimonials[currentTestimonial].productImage || "/placeholder.svg"}
                alt={testimonials[currentTestimonial].productName}
                width={48}
                height={48}
                className="object-contain"
              />
            </div>

            {/* Product Info */}
            <div>
              <p className="font-semibold text-gray-900 text-xs md:text-sm">
                {testimonials[currentTestimonial].productName}
              </p>
              <Link
                href="#"
                className="text-pink-600 text-xs underline hover:text-pink-700"
              >
                View Product
              </Link>
            </div>
          </div>

          {/* Arrow Button */}
          <button className="flex-shrink-0 w-7 h-7 md:w-8 md:h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition">
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
          </button>
        </div>

      </div>
    </div>
  </div>
</section>


      {/* Image Grid Section */}
      <section className="w-full px-4 py-8 md:py-16 bg-white">
        <div className="mx-auto max-w-7xl">
         

          {/* 4x4 Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 mb-6 md:mb-8">
            {GRID_IMAGES.map((image, idx) => (
              <button
                key={idx}
               onClick={() => {
  const productIndex = idx % PRODUCTS.length;
  const product = PRODUCTS[productIndex];
  const modalBase = MODAL_PRODUCTS[productIndex];

  setSelectedModal({
    id: String(idx),
    name: modalBase.name,
    role: modalBase.role,
    description: modalBase.description,
    viewText: 'View suit',
    image,
    rating: 5,
    reviews: '99',

    // 🔥 IMPORTANT
    productId: product.productId,
    buttonImage: product.buttonImage,
  });
}}

                className="relative w-full aspect-square rounded-xl md:rounded-2xl overflow-hidden group cursor-pointer"
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`Athlete ${idx + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition"></div>
              </button>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center">
            <button className="px-6 md:px-8 py-2 text-sm md:text-base border-[1.5px] border-[#E10174] text-gray-800 rounded-lg bg-white hover:bg-gray-50 transition">
              Load more
            </button>
          </div>
        </div>
      </section>

     {/* Share Your Story Section */}
<section
  className="w-full px-4 py-12 md:py-20 mt-6 md:mt-12 font-[Montserrat]"
  style={{
    background: 'radial-gradient(circle, #FDF2F9 0%, #FFFFFF 70%)',
  }}
>
  <div className="mx-auto max-w-3xl text-center">
    
    <h2 className="text-xl md:text-2xl lg:text-3xl font-medium text-gray-900 mb-6 md:mb-8 px-4">
      We're opening the spotlight to you,<br />
      our incredible athletes.
    </h2>

    <p className="text-lg md:text-xl text-gray-600 mb-4 md:mb-6">Tell us:</p>

    {/* Questions Box */}
    <div className="bg-white rounded-2xl px-4 md:px-6 py-4 md:py-6 mb-4 md:mb-6 shadow-sm w-full md:w-9/12 lg:w-8/12 mx-auto">
      
      <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
        <Image src="/pinkmedal.svg" alt="medal" width={18} height={18} className="flex-shrink-0 w-4 h-4 md:w-[18px] md:h-[18px]" />
        <p className="text-xs md:text-sm text-gray-700 text-left">
          What was going through your mind during prep?
        </p>
      </div>

      <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
        <Image src="/pinkmedal.svg" alt="medal" width={18} height={18} className="flex-shrink-0 w-4 h-4 md:w-[18px] md:h-[18px]" />
        <p className="text-xs md:text-sm text-gray-700 text-left">
          How did stepping on stage in your suit make you feel?
        </p>
      </div>

      <div className="flex items-start gap-2 md:gap-3">
        <Image src="/pinkmedal.svg" alt="medal" width={18} height={18} className="flex-shrink-0 w-4 h-4 md:w-[18px] md:h-[18px]" />
        <p className="text-xs md:text-sm text-gray-700 text-left">
          What's one moment that changed everything?
        </p>
      </div>
    </div>

    {/* CTA Button */}
   <button
  className="w-full md:w-9/12 lg:w-8/12 mx-auto h-12 border-2 border-[#E10174] bg-white
  rounded-xl font-medium mb-4 text-sm md:text-base"
>
  Share your story with Everyone
</button>


    <p className="text-xs md:text-md text-gray-500 max-w-full mx-auto px-4">
      ✨Your story could uplift someone just starting. Motivate someone who almost gave up.
      Show what's possible with heart and hustle.
    </p>
  </div>
</section>

{/* Bingo Section */}
<section
  className="w-full py-8 md:py-16"
  style={{
    background: '#FFFFFF',
    fontFamily: 'Montserrat, sans-serif',
  }}
>
  <div className="mx-auto max-w-7xl px-4 md:px-16 py-8 md:py-20">
    <div
      className="rounded-3xl overflow-hidden relative"
      style={{
        background: '#FDF2F9',
        minHeight: '300px',
        fontFamily: 'Montserrat, sans-serif',
      }}
    >
      <div className="flex flex-col md:flex-row items-start justify-between">

        {/* LEFT CONTENT */}
        <div className="max-w-xl px-6 py-8 md:px-12 md:py-16 z-10 w-full md:w-auto" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-black mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Get Ready for your next Competition
          </h2>

          <p className="text-gray-600 text-xs md:text-sm mb-6 leading-relaxed pr-0 md:pr-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Not sure which style suits you? Chat with our experts on Instagram
            for a quick call! Get FREE design samples and expert advice on
            colors and cuts that meet your federation's requirements.
          </p>

          <button
            className="px-5 md:px-6 py-2.5 md:py-3 rounded-lg font-medium text-white text-sm md:text-base"
            style={{ backgroundColor: '#E10174', fontFamily: 'Montserrat, sans-serif' }}
          >
            Book a Free Consultation
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative md:absolute right-0 bottom-0 w-full md:w-[900px] lg:w-[500px] h-48 md:h-auto mt-4 md:mt-0">
          <Image
            src="/bingo.svg"
            alt="Bingo suit"
            width={600}
            height={400}
            className="object-cover object-bottom md:object-bottom-right w-full h-full"
          />
        </div>

      </div>
    </div>
  </div>
</section>


      {/* Modal for Product Details */}
      {selectedModal && (
       <div
  className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
  onClick={() => setSelectedModal(null)}
>

          <div
  className="bg-[#FDF2F9] rounded-3xl max-w-4xl w-full overflow-hidden max-h-[90vh] overflow-y-auto"
  onClick={(e) => e.stopPropagation()}
>

           <div className="flex flex-col md:flex-row gap-6 md:gap-10 p-4 md:p-8 items-stretch">

              {/* Image */}
<div className="flex-shrink-0 w-full md:w-[350px] flex flex-col justify-between">
  {/* Image */}
  <div className="relative h-[300px] md:h-[460px] rounded-2xl overflow-hidden">
    <Image
      src={selectedModal.image}
      alt={selectedModal.name}
      fill
      className="object-cover"
    />
  </div>

  {/* Arrows */}
  <div className="flex items-center justify-between mt-3 md:mt-4 px-2 md:px-4">
    <button className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-pink-200 flex items-center justify-center">
      <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
    </button>

    {/* Dots */}
    <div className="flex gap-1.5 md:gap-2">
      {[...Array(4)].map((_, i) => (
        <span
          key={i}
          className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${
            i === 0 ? 'bg-pink-600' : 'bg-pink-300'
          }`}
        />
      ))}
    </div>

    <button className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-pink-600 flex items-center justify-center text-white">
      <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
    </button>
  </div>
</div>


              {/* Content */}
<div className="flex-1 flex flex-col justify-between gap-4 md:gap-6">
  
  {/* BOX 1 */}
  <div className="bg-white rounded-2xl p-4 md:p-6">
    
    <h3 className="text-xl md:text-2xl font-semibold mb-2">
      Meet {selectedModal.name}
    </h3>

    <p className="text-xs md:text-sm text-gray-600 mb-4 md:mb-7">
      {selectedModal.role}
    </p>

    <div className="h-px bg-gray-200 mb-3 md:mb-4" />

    <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">
      Became a coach
    </h4>

    <p className="text-gray-600 text-xs md:text-sm mb-4 md:mb-6">
      {selectedModal.description}
    </p>

    {/* Buttons */}
    <div className="flex flex-col md:flex-row gap-3 md:gap-4">
     <button
  className="flex-1 h-11 md:h-12 border-2 border-[#E10174] rounded-xl
  flex items-center justify-center gap-2 font-medium leading-none text-sm md:text-base"
>

        View suit
        <Image
          src={selectedModal.buttonImage}
          alt="Suit"
          width={26}
          height={26}
          className="w-5 h-5 md:w-[26px] md:h-[26px]"
        />
      </button>

      <button
        className="flex-1 h-11 md:h-12 border-2 border-[#E10174] rounded-xl
        flex items-center justify-center gap-2 text-[#E10174] font-medium text-sm md:text-base"
        onClick={() => toggleWishlist(selectedModal.id)}
      >
        <Heart
          className="w-3.5 h-3.5 md:w-4 md:h-4"
          fill={wishlist.includes(selectedModal.id) ? 'currentColor' : 'none'}
        />
        Wishlist suit
      </button>
    </div>
  </div>

            {/* BOX 2 – Review */}
<div className="bg-white rounded-2xl p-4 md:p-6">
  
  <div className="flex items-center justify-between mb-2">
    <span className="text-xs md:text-sm text-gray-500 uppercase tracking-wide">
      Review
    </span>
    <span className="text-base md:text-lg font-semibold">
      {selectedModal.reviews}
    </span>
  </div>

  <div className="flex items-center gap-1 mb-3">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className="w-3.5 h-3.5 md:w-4 md:h-4 fill-yellow-400 text-yellow-400"
      />
    ))}
    <span className="ml-2 text-xs md:text-sm font-medium">
      {selectedModal.rating}
    </span>
  </div>

  <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
    Good words about the company and assisting them to achieve whatever.
  </p>
</div>


               
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}