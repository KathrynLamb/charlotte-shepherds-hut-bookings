// 'use client'
// import React, { useState } from 'react';
// import { Calendar, MapPin, Star, Coffee, Wifi, Flame, Droplets, Heart, Mountain, Award, ChevronRight, Menu, X } from 'lucide-react';

// export default function ShepherdsHutBooking() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [selectedImage, setSelectedImage] = useState(0);

//   const heroImages = [
//     { url: '/shephards.png', alt: 'Cozy shepherd\'s hut interior' },
//     { url: '/sunset.jpg', alt: 'Yorkshire sunset' },
//     { url: 'https://images.unsplash.com/photo-1571570703598-39eb580a0329?w=1200', alt: 'Luxury glamping exterior' }
//   ];

//   const features = [
//     { icon: Coffee, title: 'Boutique Luxury', desc: 'King bed, rainfall shower, underfloor heating' },
//     { icon: Wifi, title: 'Stay Connected', desc: 'High-speed WiFi & smart entertainment' },
//     { icon: Flame, title: 'Log Burner', desc: 'Cozy wood-burning stove for romantic evenings' },
//     { icon: Droplets, title: 'Private Hot Tub', desc: 'Soak under the stars in your own hot tub' },
//     { icon: Mountain, title: 'Edge of Moorland', desc: 'Direct access to North York Moors trails' },
//     { icon: Heart, title: 'Total Privacy', desc: 'Secluded paddock with panoramic views' }
//   ];

//   const experiences = [
//     {
//       title: 'Morning Ritual',
//       desc: 'Wake to birdsong and rolling countryside. Collect fresh eggs from our hens, brew local coffee, watch the mist lift over the moors from your private deck.'
//     },
//     {
//       title: 'Explore Your Kingdom',
//       desc: 'Ten minutes to Yarm\'s cobbled high street for boutique shopping and riverside dining. Twenty minutes to Captain Cook\'s Monument and Roseberry Topping. The Yorkshire Coast awaits.'
//     },
//     {
//       title: 'Evening Magic',
//       desc: 'Fire pit BBQ as the sun sets. Sink into your hot tub under star-filled skies. Light the log burner and lose yourself in the crackle of flames and complete silence.'
//     }
//   ];

//   const nearby = [
//     { place: 'Yarm High Street', time: '1 mile', desc: 'Award-winning restaurants, wine bars & boutiques' },
//     { place: 'North York Moors', time: '15 mins', desc: 'Heather moorland, ancient woodlands, spectacular walks' },
//     { place: 'Whitby', time: '40 mins', desc: 'Gothic abbey, harbour, legendary fish & chips' },
//     { place: 'Yorkshire Coast', time: '35 mins', desc: 'Robin Hood\'s Bay, Staithes, clifftop adventures' },
//     { place: 'Roseberry Topping', time: '20 mins', desc: 'Yorkshire\'s iconic mini-Matterhorn summit' },
//     { place: 'York', time: '35 mins', desc: 'Roman walls, Gothic minster, medieval charm' }
//   ];

//   return (
//     <div className="min-h-screen bg-stone-50">
//       {/* Navigation */}
//       <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-16">
//             <div className="flex items-center space-x-2">
//               <Mountain className="h-6 w-6 text-emerald-700" />
//               <span className="font-serif text-xl text-stone-800">Trafford Hill Hut</span>
//             </div>
            
//             <div className="hidden md:flex space-x-8">
//               <a href="#experience" className="text-stone-600 hover:text-emerald-700 transition">Experience</a>
//               <a href="#hut" className="text-stone-600 hover:text-emerald-700 transition">The Hut</a>
//               <a href="#location" className="text-stone-600 hover:text-emerald-700 transition">Location</a>
//               <a href="#book" className="bg-emerald-700 text-white px-6 py-2 rounded-full hover:bg-emerald-800 transition">Book Now</a>
//             </div>

//             <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
//               {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>
//           </div>
//         </div>

//         {isMenuOpen && (
//           <div className="md:hidden bg-white border-t">
//             <div className="px-4 py-3 space-y-3">
//               <a href="#experience" className="block text-stone-600 hover:text-emerald-700">Experience</a>
//               <a href="#hut" className="block text-stone-600 hover:text-emerald-700">The Hut</a>
//               <a href="#location" className="block text-stone-600 hover:text-emerald-700">Location</a>
//               <a href="#book" className="block bg-emerald-700 text-white px-6 py-2 rounded-full text-center">Book Now</a>
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* Hero Section */}
//       <div className="relative h-screen mt-16">
//         <div className="absolute inset-0">
//           <img 
//             src={heroImages[selectedImage].url}
//             alt={heroImages[selectedImage].alt}
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
//         </div>
        
//         <div className="relative h-full flex flex-col justify-center items-center text-center px-4">
//           <div className="max-w-4xl">
//             <div className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
//               <Award className="h-4 w-4 text-amber-600" />
//               <span className="text-sm font-medium text-stone-800">Opening March 2026</span>
//             </div>
            
//             <h1 className="font-serif text-5xl sm:text-7xl text-white mb-6 leading-tight">
//               Where Yorkshire<br />Meets Wild
//             </h1>
            
//             <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
//               A luxury shepherd's hut retreat between moorland and market town. 
//               Your private sanctuary in the heart of North Yorkshire.
//             </p>
            
//             <div className="flex flex-wrap justify-center gap-4">
//               <a href="#book" className="bg-emerald-700 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-emerald-800 transition shadow-xl">
//                 Reserve Your Escape
//               </a>
//               <a href="#experience" className="bg-white/90 backdrop-blur-sm text-stone-800 px-8 py-4 rounded-full text-lg font-medium hover:bg-white transition shadow-xl">
//                 Explore More
//               </a>
//             </div>
//           </div>
//         </div>

//         <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
//           {heroImages.map((_, idx) => (
//             <button
//               key={idx}
//               onClick={() => setSelectedImage(idx)}
//               className={`w-2 h-2 rounded-full transition ${
//                 selectedImage === idx ? 'bg-white w-8' : 'bg-white/50'
//               }`}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Why This Place is Special */}
//       <section id="experience" className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="font-serif text-4xl sm:text-5xl text-stone-800 mb-4">
//               The Perfect Balance
//             </h2>
//             <p className="text-xl text-stone-600 max-w-3xl mx-auto">
//               Most glamping makes you choose: wilderness or civilization, adventure or luxury. 
//               At Trafford Hill, you get everything.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8 mb-16">
//             {experiences.map((exp, idx) => (
//               <div key={idx} className="bg-stone-50 p-8 rounded-2xl">
//                 <h3 className="font-serif text-2xl text-stone-800 mb-4">{exp.title}</h3>
//                 <p className="text-stone-600 leading-relaxed">{exp.desc}</p>
//               </div>
//             ))}
//           </div>

//           <div className="bg-gradient-to-br from-emerald-700 to-emerald-900 rounded-3xl p-8 sm:p-12 text-white">
//             <div className="max-w-3xl">
//               <h3 className="font-serif text-3xl sm:text-4xl mb-4">This is What Guests Remember</h3>
//               <p className="text-xl text-emerald-50 mb-6 leading-relaxed">
//                 The silence. The stars. The way time slows down. Mornings when you hear nothing 
//                 but the wind through grass and distant sheep. Evenings when the hot tub steam 
//                 rises into darkness lit only by the Milky Way. Yarm's cobbled streets just when 
//                 you crave them. The moors stretching forever when you don't.
//               </p>
//               <p className="text-lg text-emerald-100">
//                 This is the North Yorkshire nobody tells you about. The version locals keep secret. 
//                 Until March 2026, when we open the gate.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Grid */}
//       <section className="py-20 bg-stone-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h2 className="font-serif text-4xl text-stone-800 text-center mb-12">
//             Luxury Meets Simplicity
//           </h2>
          
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             {features.map((feature, idx) => (
//               <div key={idx} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
//                 <feature.icon className="h-10 w-10 text-emerald-700 mb-4" />
//                 <h3 className="font-semibold text-lg text-stone-800 mb-2">{feature.title}</h3>
//                 <p className="text-stone-600">{feature.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* The Hut Details */}
//       <section id="hut" className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div>
//               <h2 className="font-serif text-4xl text-stone-800 mb-6">
//                 Crafted for Comfort
//               </h2>
//               <div className="space-y-4 text-stone-600 leading-relaxed">
//                 <p className="text-lg">
//                   Every detail has been considered. The king-size bed with Egyptian cotton linens. 
//                   The rainfall shower that makes you linger. The fully equipped kitchenette for 
//                   slow morning coffees. The log burner for cozy nights in.
//                 </p>
//                 <p className="text-lg">
//                   But it's what's outside that makes this special: your own private paddock with 
//                   uninterrupted views across the Aislaby countryside. A hot tub for star-gazing. 
//                   A fire pit for stories. A deck for doing absolutely nothing.
//                 </p>
//                 <div className="pt-4 border-t border-stone-200">
//                   <h3 className="font-semibold text-stone-800 mb-3">Includes:</h3>
//                   <ul className="space-y-2">
//                     <li className="flex items-start">
//                       <ChevronRight className="h-5 w-5 text-emerald-700 mr-2 flex-shrink-0 mt-0.5" />
//                       <span>Welcome hamper with local Yorkshire produce</span>
//                     </li>
//                     <li className="flex items-start">
//                       <ChevronRight className="h-5 w-5 text-emerald-700 mr-2 flex-shrink-0 mt-0.5" />
//                       <span>Complimentary logs for the burner and fire pit</span>
//                     </li>
//                     <li className="flex items-start">
//                       <ChevronRight className="h-5 w-5 text-emerald-700 mr-2 flex-shrink-0 mt-0.5" />
//                       <span>Luxury toiletries and fluffy towels</span>
//                     </li>
//                     <li className="flex items-start">
//                       <ChevronRight className="h-5 w-5 text-emerald-700 mr-2 flex-shrink-0 mt-0.5" />
//                       <span>Curated guide to the best local walks, pubs & restaurants</span>
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
            
//             <div className="relative h-96 md:h-full rounded-2xl overflow-hidden shadow-xl">
//               <img 
//                 src="https://images.unsplash.com/photo-1621972750827-4dbb10b4e2d3?w=800"
//                 alt="Luxury shepherd's hut interior"
//                 className="w-full h-full object-cover"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Location */}
//       <section id="location" className="py-20 bg-stone-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <div className="inline-flex items-center space-x-2 text-emerald-700 mb-4">
//               <MapPin className="h-5 w-5" />
//               <span className="font-medium">Aislaby, North Yorkshire TS16 0QT</span>
//             </div>
//             <h2 className="font-serif text-4xl text-stone-800 mb-4">
//               Perfectly Positioned
//             </h2>
//             <p className="text-xl text-stone-600 max-w-3xl mx-auto">
//               Between the moorland and the market. Between adventure and indulgence. 
//               Everything Yorkshire has to offer, all within reach.
//             </p>
//           </div>

//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             {nearby.map((location, idx) => (
//               <div key={idx} className="bg-white p-6 rounded-xl shadow-sm">
//                 <div className="flex justify-between items-start mb-3">
//                   <h3 className="font-semibold text-lg text-stone-800">{location.place}</h3>
//                   <span className="text-sm text-emerald-700 font-medium whitespace-nowrap ml-2">
//                     {location.time}
//                   </span>
//                 </div>
//                 <p className="text-stone-600">{location.desc}</p>
//               </div>
//             ))}
//           </div>

//           <div className="mt-12 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-200">
//             <h3 className="font-serif text-2xl text-stone-800 mb-4">The Yarm Advantage</h3>
//             <p className="text-stone-600 leading-relaxed mb-4">
//               Yarm isn't just convenient—it's one of England's most charming market towns. 
//               That cobbled high street? Winner of the 2020 Rising Star award. Those restaurants? 
//               Michelin-quality without the pretension. Those independent shops? You'll find gifts 
//               you won't see anywhere else.
//             </p>
//             <p className="text-stone-600 leading-relaxed">
//               Walk down for Sunday roast at The Keys with views of the Victorian viaduct. 
//               Browse boutiques. Grab artisan coffee and Portuguese pastries at Café Nossa. 
//               Stock up on Yorkshire produce at Hutchinson Hobbs farm shop. Then retreat 
//               back to your private moorland sanctuary.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Booking CTA */}
//       <section id="book" className="py-20 bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-900">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <Calendar className="h-16 w-16 text-emerald-200 mx-auto mb-6" />
//           <h2 className="font-serif text-4xl sm:text-5xl text-white mb-6">
//             Opening March 2026
//           </h2>
//           <p className="text-xl text-emerald-50 mb-8 leading-relaxed max-w-2xl mx-auto">
//             Be among the first to experience Trafford Hill. Early bookings now open. 
//             Limited availability—this is a single hut, and Yorkshire breaks book fast.
//           </p>
          
//           <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 max-w-2xl mx-auto">
//             <div className="flex items-center justify-center space-x-4 mb-4">
//               <Star className="h-6 w-6 text-amber-400 fill-amber-400" />
//               <span className="text-2xl font-serif text-white">From £175 per night</span>
//               <Star className="h-6 w-6 text-amber-400 fill-amber-400" />
//             </div>
//             <p className="text-emerald-100 text-sm">
//               Minimum 2-night stay | Includes welcome hamper, logs, luxury amenities
//             </p>
//           </div>

//           <div className="flex flex-wrap justify-center gap-4">
//             <a 
//               href="mailto:bookings@traffordhill.co.uk?subject=Booking Enquiry"
//               className="bg-white text-emerald-800 px-8 py-4 rounded-full text-lg font-medium hover:bg-emerald-50 transition shadow-xl"
//             >
//               Email to Book
//             </a>
//             <a 
//               href="tel:+441234567890"
//               className="bg-emerald-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-emerald-500 transition shadow-xl"
//             >
//               Call Us
//             </a>
//           </div>

//           <p className="text-emerald-200 mt-8 text-sm">
//             Questions? We're here to help plan your perfect Yorkshire escape
//           </p>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-stone-900 text-white py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid md:grid-cols-3 gap-8 mb-8">
//             <div>
//               <div className="flex items-center space-x-2 mb-4">
//                 <Mountain className="h-6 w-6 text-emerald-500" />
//                 <span className="font-serif text-xl">Trafford Hill Hut</span>
//               </div>
//               <p className="text-stone-400">
//                 Luxury shepherd's hut glamping in the heart of North Yorkshire
//               </p>
//             </div>
            
//             <div>
//               <h3 className="font-semibold mb-4">Contact</h3>
//               <div className="space-y-2 text-stone-400">
//                 <p>Trafford Hill, Aislaby Road</p>
//                 <p>Aislaby, TS16 0QT</p>
//                 <p className="mt-4">bookings@traffordhill.co.uk</p>
//                 <p>+44 (0) 1234 567 890</p>
//               </div>
//             </div>
            
//             <div>
//               <h3 className="font-semibold mb-4">Experience</h3>
//               <div className="space-y-2 text-stone-400">
//                 <p>Opening March 2026</p>
//                 <p>Adults only (18+)</p>
//                 <p>Dog friendly</p>
//                 <p>Off-street parking</p>
//               </div>
//             </div>
//           </div>
          
//           <div className="border-t border-stone-800 pt-8 text-center text-stone-400 text-sm">
//             <p>&copy; 2026 Trafford Hill Shepherd's Hut. All rights reserved.</p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }
'use client'

import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Star, Coffee, Wifi, Flame, Droplets, Heart, Mountain, Sparkles, ChevronRight, Menu, X, Moon, Sun, Cloud, Flower2, Trees, Bird } from 'lucide-react';

export default function ThistleDoBooking() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const heroImages = [
    { url: 'https://images.unsplash.com/photo-1618767689160-da3fb810aad7?w=1200', alt: 'Cozy shepherd\'s hut interior' },
    { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200', alt: 'Yorkshire moorland sunset' },
    { url: 'https://images.unsplash.com/photo-1571570703598-39eb580a0329?w=1200', alt: 'Luxury glamping exterior' }
  ];

  const whimsyFeatures = [
    { icon: Coffee, title: 'Morning Magic', desc: 'Wake up to freshly laid eggs & Yorkshire sunshine', color: 'from-amber-400 to-orange-500' },
    { icon: Moon, title: 'Starlight Soaks', desc: 'Hot tub bubbles + a billion stars = pure bliss', color: 'from-indigo-400 to-purple-500' },
    { icon: Flame, title: 'Cozy Crackles', desc: 'Log burner warmth for toasting marshmallows & souls', color: 'from-red-400 to-orange-600' },
    { icon: Flower2, title: 'Thistle Paradise', desc: 'Wildflower meadow where bumblebees throw parties', color: 'from-pink-400 to-purple-500' },
    { icon: Trees, title: 'Moor Magic', desc: 'Ancient trails & heather horizons at your doorstep', color: 'from-green-400 to-emerald-600' },
    { icon: Heart, title: 'Secret Hideaway', desc: 'Your own little world (visitors: just the robins)', color: 'from-rose-400 to-pink-600' }
  ];

  const dayInLife = [
    {
      time: '7am',
      title: 'The Grand Awakening',
      desc: 'Sunbeams sneak through curtains. Birdsong alarm clock (no snooze button). Still in bed? That\'s the spirit.',
      icon: Sun,
      color: 'bg-amber-100 border-amber-300'
    },
    {
      time: '9am',
      title: 'Egg-cellent Adventure',
      desc: 'Pop out in your PJs to collect warm eggs from the hens. They\'re chatty. Very chatty. Meet Barbara and Gertrude.',
      icon: Bird,
      color: 'bg-orange-100 border-orange-300'
    },
    {
      time: '11am',
      title: 'Moor or Less',
      desc: 'Hike Roseberry Topping or just watch clouds. Both valid. Both magical. No judgement.',
      icon: Mountain,
      color: 'bg-sky-100 border-sky-300'
    },
    {
      time: '2pm',
      title: 'Yarm Charm Offensive',
      desc: 'One mile to cobbled streets, cake shops, and wine bars. Buy too many artisan candles. We won\'t tell.',
      icon: Coffee,
      color: 'bg-pink-100 border-pink-300'
    },
    {
      time: '6pm',
      title: 'Fire Pit Philosophy',
      desc: 'Toast marshmallows. Solve life\'s mysteries. Burn one marshmallow (mandatory). Stars start appearing.',
      icon: Flame,
      color: 'bg-rose-100 border-rose-300'
    },
    {
      time: '9pm',
      title: 'Hot Tub Constellation',
      desc: 'Bubbles below, Milky Way above. Find Orion. Make wishes. Question why you ever lived anywhere else.',
      icon: Sparkles,
      color: 'bg-purple-100 border-purple-300'
    }
  ];

  const nearbyWonders = [
    { place: 'Yarm', distance: '1 mile', emoji: '🍷', vibe: 'Cobbled streets & wine bars', fun: 'Get lost in boutiques, emerge with Yorkshire gin' },
    { place: 'North York Moors', distance: '15 mins', emoji: '🌿', vibe: 'Heather, history & horizons', fun: 'Pack a picnic, forget what day it is' },
    { place: 'Whitby', distance: '40 mins', emoji: '🦇', vibe: 'Gothic drama meets fish & chips', fun: 'Count the 199 steps, eat ALL the seafood' },
    { place: 'Roseberry Topping', distance: '20 mins', emoji: '⛰️', vibe: 'Yorkshire\'s mini Matterhorn', fun: 'Conquer the peak, feel like Frodo' },
    { place: 'Yorkshire Coast', distance: '35 mins', emoji: '🌊', vibe: 'Cliffs, fossils & ice cream', fun: 'Robin Hood\'s Bay is calling your name' },
    { place: 'York', distance: '35 mins', emoji: '🏰', vibe: 'Romans, Vikings & chocolate', fun: 'Time travel optional, fudge mandatory' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50 relative overflow-hidden">
      {/* Whimsical floating elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute w-32 h-32 opacity-20"
          style={{
            left: `${mousePosition.x * 0.02}px`,
            top: `${mousePosition.y * 0.02}px`,
            transition: 'all 0.3s ease-out'
          }}
        >
          <Flower2 className="w-full h-full text-purple-400" />
        </div>
        <div 
          className="absolute w-24 h-24 opacity-15"
          style={{
            right: `${mousePosition.x * 0.015}px`,
            top: `${mousePosition.y * 0.025}px`,
            transition: 'all 0.4s ease-out'
          }}
        >
          <Cloud className="w-full h-full text-blue-300" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-lg z-50 border-b-4 border-purple-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Flower2 className="h-10 w-10 text-purple-600 animate-pulse" />
                <Sparkles className="h-4 w-4 text-amber-400 absolute -top-1 -right-1" />
              </div>
              <div>
                <span className="font-serif text-3xl text-purple-800 block leading-tight">Thistle-Do</span>
                <span className="text-xs text-purple-600 italic">nicely at Trafford Hill</span>
              </div>
            </div>
            
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#adventure" className="text-purple-700 hover:text-pink-600 transition font-medium">The Adventure</a>
              <a href="#nest" className="text-purple-700 hover:text-pink-600 transition font-medium">The Nest</a>
              <a href="#wanderlust" className="text-purple-700 hover:text-pink-600 transition font-medium">Wanderlust</a>
              <a href="#book" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full hover:from-purple-700 hover:to-pink-700 transition shadow-lg transform hover:scale-105">
                Book Your Escape ✨
              </a>
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-purple-700">
              {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-purple-200">
            <div className="px-4 py-4 space-y-4">
              <a href="#adventure" className="block text-purple-700 hover:text-pink-600 font-medium">The Adventure</a>
              <a href="#nest" className="block text-purple-700 hover:text-pink-600 font-medium">The Nest</a>
              <a href="#wanderlust" className="block text-purple-700 hover:text-pink-600 font-medium">Wanderlust</a>
              <a href="#book" className="block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full text-center shadow-lg">
                Book Your Escape ✨
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative min-h-screen mt-20 flex items-center">
        <div className="absolute inset-0">
          <img 
            src={heroImages[selectedImage].url}
            alt={heroImages[selectedImage].alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-pink-900/30 to-amber-900/40" />
        </div>
        
        <div className="relative w-full py-20 px-4">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full mb-8 shadow-xl transform hover:scale-105 transition">
              <Sparkles className="h-5 w-5 text-purple-600 animate-spin" style={{ animationDuration: '3s' }} />
              <span className="font-medium text-purple-800">Opening March 2026 🎉</span>
              <Sparkles className="h-5 w-5 text-pink-600 animate-spin" style={{ animationDuration: '3s', animationDirection: 'reverse' }} />
            </div>
            
            <h1 className="font-serif text-6xl sm:text-8xl text-white mb-6 leading-tight drop-shadow-2xl">
              Thistle-Do<br />
              <span className="text-5xl sm:text-6xl text-amber-200">Nicely</span>
            </h1>
            
            <p className="text-2xl sm:text-3xl text-white/95 mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
              A whimsical shepherd's hut where Yorkshire's wild heart meets your cozy soul. 
              Part fairytale, part hot tub, all magic. 🌟
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <a href="#book" className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-10 py-5 rounded-full text-xl font-bold hover:from-amber-500 hover:to-orange-600 transition shadow-2xl transform hover:scale-105">
                Yes Please! 🎪
              </a>
              <a href="#adventure" className="bg-white/90 backdrop-blur-sm text-purple-800 px-10 py-5 rounded-full text-xl font-bold hover:bg-white transition shadow-2xl transform hover:scale-105">
                Tell Me More 🌈
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-white/90 text-lg">
              <div className="flex items-center space-x-2">
                <Heart className="h-6 w-6 text-pink-300" />
                <span>Couples' Paradise</span>
              </div>
              <div className="flex items-center space-x-2">
                <Sparkles className="h-6 w-6 text-amber-300" />
                <span>Hot Tub Included</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mountain className="h-6 w-6 text-green-300" />
                <span>Moorland Views</span>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                selectedImage === idx ? 'bg-white w-10' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* A Day in the Life */}
      <section id="adventure" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Sparkles className="h-12 w-12 text-purple-600 mx-auto mb-4 animate-bounce" />
            <h2 className="font-serif text-5xl sm:text-6xl text-purple-900 mb-6">
              A Day at Thistle-Do
            </h2>
            <p className="text-2xl text-purple-700 max-w-3xl mx-auto">
              Spoiler: It involves zero alarm clocks and maximum joy 🎨
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dayInLife.map((moment, idx) => (
              <div key={idx} className={`${moment.color} border-4 rounded-3xl p-6 shadow-xl transform hover:scale-105 hover:rotate-1 transition-all`}>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-white rounded-full p-3">
                    <moment.icon className="h-6 w-6 text-purple-700" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-purple-900 uppercase">{moment.time}</div>
                    <h3 className="font-serif text-xl text-purple-900">{moment.title}</h3>
                  </div>
                </div>
                <p className="text-purple-800 leading-relaxed">{moment.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 rounded-3xl p-10 sm:p-16 text-white shadow-2xl transform hover:scale-105 transition-all">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="font-serif text-4xl sm:text-5xl mb-6">The Thistle-Do Promise ✨</h3>
              <p className="text-xl leading-relaxed mb-6">
                You will leave with grass stains on your shoes, stardust in your eyes, and at least three new life philosophies discovered in the hot tub at 2am. You'll probably name the chickens. You'll definitely question why you don't live here.
              </p>
              <p className="text-2xl font-bold text-amber-200">
                That's the Thistle-Do effect. 🌙
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-5xl text-purple-900 text-center mb-4">
            What Makes Us Magical
          </h2>
          <p className="text-center text-purple-700 text-xl mb-12">(Besides everything, obviously)</p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whimsyFeatures.map((feature, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 border-4 border-purple-100">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 transform hover:rotate-12 transition-transform`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-serif text-2xl text-purple-900 mb-3">{feature.title}</h3>
                <p className="text-purple-700 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl p-8 border-4 border-amber-200 shadow-xl">
              <h3 className="font-serif text-2xl text-amber-900 mb-4 flex items-center">
                <Coffee className="h-7 w-7 mr-3" />
                Morning Hamper of Joy
              </h3>
              <p className="text-amber-800 leading-relaxed">
                Local bacon, artisan bread, Yorkshire tea (the only tea), fresh eggs from Barbara & Gertrude, homemade jam, and mysterious treats from nearby villages. It's like Christmas morning every morning.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8 border-4 border-purple-200 shadow-xl">
              <h3 className="font-serif text-2xl text-purple-900 mb-4 flex items-center">
                <Sparkles className="h-7 w-7 mr-3" />
                The Thistle-Do Guide
              </h3>
              <p className="text-purple-800 leading-relaxed">
                Our hand-drawn map of secret walking routes, the pub with the best Yorkshire puddings, where to find wild swimming spots, and which hill to climb for the best sunset. Plus gossip about the local sheep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Nest Details */}
      <section id="nest" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 md:h-full rounded-3xl overflow-hidden shadow-2xl border-8 border-white transform hover:rotate-1 transition-all">
              <img 
                src="https://images.unsplash.com/photo-1621972750827-4dbb10b4e2d3?w=800"
                alt="Luxury shepherd's hut interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                <span className="text-purple-800 font-bold">📸 Peak Coziness</span>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-5xl text-purple-900 mb-6 flex items-center">
                <Flower2 className="h-12 w-12 mr-4 text-pink-600" />
                The Nest
              </h2>
              <div className="space-y-6 text-purple-800 text-lg leading-relaxed">
                <p>
                  Imagine if Mary Berry designed a shepherd's hut after too much prosecco at a music festival. That's Thistle-Do. It's luxurious but giggly. Elegant but doesn't take itself seriously.
                </p>
                <p>
                  Cloud-soft king bed with linens that make you go "ooooh." Rainfall shower that's basically a spa. Kitchenette for midnight cheese raids. Log burner for dramatic staring into flames while contemplating life's big questions (like: more wine?).
                </p>
                <p className="text-xl font-bold text-pink-600">
                  But outside? That's where the real magic lives. 🌙
                </p>
                <p>
                  Your own private paddock where the only neighbors are curious rabbits. A hot tub positioned for optimum constellation-spotting. A fire pit that's seen some STORIES. And views that go on forever—just moorland, sky, and you.
                </p>
              </div>

              <div className="mt-8 bg-purple-100 rounded-2xl p-6 border-4 border-purple-200">
                <h3 className="font-serif text-xl text-purple-900 mb-4 flex items-center">
                  <ChevronRight className="h-6 w-6 mr-2 text-pink-600" />
                  Included in Your Adventure:
                </h3>
                <ul className="space-y-3 text-purple-800">
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">🧺</span>
                    <span>Welcome hamper (prepare for cheese overload)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">🔥</span>
                    <span>Unlimited logs for burner & fire pit shenanigans</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">🛁</span>
                    <span>Fancy toiletries & towels fluffier than clouds</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">🗺️</span>
                    <span>Hand-drawn map of secret Yorkshire spots</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">🐔</span>
                    <span>Barbara & Gertrude's fresh eggs (they're celebrities)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="wanderlust" className="py-24 bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <MapPin className="h-12 w-12 text-purple-600 mx-auto mb-4 animate-bounce" />
            <h2 className="font-serif text-5xl text-purple-900 mb-4">
              Adventures Await
            </h2>
            <p className="text-2xl text-purple-700 max-w-3xl mx-auto">
              Everything brilliant about Yorkshire is basically next door. 
              No really, we measured. 📏
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {nearbyWonders.map((spot, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-xl border-4 border-purple-200 transform hover:scale-105 hover:-rotate-1 transition-all">
                <div className="text-5xl mb-3">{spot.emoji}</div>
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-serif text-2xl text-purple-900">{spot.place}</h3>
                  <span className="text-sm font-bold text-pink-600 bg-pink-100 px-3 py-1 rounded-full">
                    {spot.distance}
                  </span>
                </div>
                <p className="text-purple-700 font-medium mb-2">{spot.vibe}</p>
                <p className="text-purple-600 text-sm italic">{spot.fun}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-amber-200 to-orange-200 rounded-3xl p-10 border-4 border-amber-300 shadow-2xl">
            <div className="flex items-start space-x-4">
              <Sparkles className="h-10 w-10 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-3xl text-amber-900 mb-4">The Yarm Secret 🤫</h3>
                <p className="text-amber-800 text-lg leading-relaxed mb-4">
                  One mile away sits Yarm—winner of actual awards for being adorable. Cobbled high street, Georgian viaduct, wine bars that could be in Notting Hill but with friendlier people. Sunday roasts at The Keys, Portuguese pastries at Café Nossa, enough boutique shops to bankrupt you cheerfully.
                </p>
                <p className="text-amber-900 text-lg font-bold">
                  It's your posh pit stop between moorland adventures. Plus they make excellent gin. 🍸
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section id="book" className="py-24 bg-gradient-to-br from-purple-700 via-pink-600 to-orange-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-300 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Sparkles className="h-20 w-20 text-amber-200 mx-auto mb-6 animate-spin" style={{ animationDuration: '4s' }} />
          <h2 className="font-serif text-5xl sm:text-6xl text-white mb-6">
            Book Your Adventure
          </h2>
          <p className="text-2xl text-white/95 mb-8 leading-relaxed max-w-2xl mx-auto">
            We're opening in March 2026! Early bookings are live. Fair warning: this is one hut. 
            One magical, thistle-covered, hot-tub-having hut. It books up faster than you can say "Yorkshire pudding."
          </p>
          
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-10 mb-10 border-4 border-white/30 shadow-2xl">
            <div className="flex items-center justify-center space-x-4 mb-4 flex-wrap">
              <Star className="h-8 w-8 text-amber-300 fill-amber-300" />
              <span className="text-4xl font-serif text-white">From £175/night</span>
              <Star className="h-8 w-8 text-amber-300 fill-amber-300" />
            </div>
            <p className="text-white/90 text-lg mb-4">
              Minimum 2 nights (trust us, you'll want more)
            </p>
            <p className="text-white/80">
              Includes: Welcome hamper, logs, luxury everything, Barbara & Gertrude's eggs, 
              hot tub magic, fire pit marshmallows, starlight, soul restoration
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <a 
              href="mailto:hello@thistle-do.co.uk?subject=I Need This In My Life"
              className="bg-white text-purple-800 px-10 py-5 rounded-full text-xl font-bold hover:bg-amber-100 transition shadow-2xl transform hover:scale-110"
            >
              📧 Email Us (Do It!)
            </a>
            <a 
              href="tel:+441234567890"
              className="bg-amber-400 text-purple-900 px-10 py-5 rounded-full text-xl font-bold hover:bg-amber-300 transition shadow-2xl transform hover:scale-110"
            >
              📞 Call & Chat
            </a>
          </div>

          <div className="bg-pink-500/30 backdrop-blur-sm rounded-2xl p-6 border-2 border-pink-300 inline-block">
            <p className="text-white text-lg">
              🎁 <strong>Spring 2026 Special:</strong> Book 3+ nights, get a bottle of Yorkshire gin on us!
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-purple-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Flower2 className="h-12 w-12 text-pink-400" />
                <div>
                  <span className="font-serif text-3xl block">Thistle-Do</span>
                  <span className="text-sm text-purple-300 italic">nicely at Trafford Hill</span>
                </div>
              </div>
              <p className="text-purple-300 leading-relaxed">
                Your whimsical shepherd's hut escape in the heart of North Yorkshire. 
                Where moorland meets magic. ✨
              </p>
            </div>
            
            <div>
              <h3 className="font-serif text-2xl mb-4 text-pink-300">Get In Touch</h3>
              <div className="space-y-3 text-purple-200">
                <p>Trafford Hill, Aislaby Road</p>
                <p>Aislaby, TS16 0QT</p>
                <p>North Yorkshire</p>
                <p className="mt-4">📧 hello@thistle-do.co.uk</p>
                <p>📞 +44 (0) 1234 567 890</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-serif text-2xl mb-4 text-pink-300">Good to Know</h3>
              <div className="space-y-2 text-purple-200">
                <p>🎉 Opening March 2026</p>
                <p>💑 Perfect for couples</p>
                <p>🐕 Dog friendly (good boys welcome!)</p>
                <p>🚗 Private parking</p>
                <p>♿ Please ask about accessibility</p>
                <p>🌙 Adults only (18+)</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-purple-800 pt-8 text-center">
            <p className="text-purple-300 mb-2">
              Made with 💜 and too much Yorkshire tea
            </p>
            <p className="text-purple-400 text-sm">
              &copy; 2026 Thistle-Do at Trafford Hill. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}