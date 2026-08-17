"use client";

import React, { useState, useMemo } from 'react';
import { 
  Bike, 
  Car, 
  Truck, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  Phone, 
  CheckCircle2, 
  Calendar, 
  User, 
  CreditCard, 
  MessageSquare, 
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Filter,
  Info,
  Star,
  Users,
  Plus,
  Minus,
  Shield,
  Zap,
  ArrowRight,
  Check,
  HelpCircle,
  Search
} from 'lucide-react';
import activaImage from '../public/honda_activa_6g.jpg';
import splendorImage from '../public/hero_splendor_plus.jpg';

// Configurable Constants
const SUPPORT_PHONE = "919876543210";

// Hyperlocal Fleet Data for Moradabad-Amroha Region
const VEHICLES = [
  {
    id: 'activa-6g',
    name: 'Honda Activa 6G',
    category: 'scooty',
    typeLabel: 'Scooty',
    image: activaImage,
    hourlyRate: 40,
    dailyRate: 350,
    deposit: 500,
    fuel: 'Petrol (50 km/l)',
    hubAvailability: ['joya-bypass', 'amroha-station', 'moradabad-station'],
    tag: 'Best for Market & Daily Runs',
    isLocal: true,
  },
  {
    id: 'splendor-plus',
    name: 'Hero Splendor Plus',
    category: 'bike',
    typeLabel: 'Commuter Bike',
    image: splendorImage,
    hourlyRate: 45,
    dailyRate: 380,
    deposit: 500,
    fuel: 'Petrol (65 km/l)',
    hubAvailability: ['didauli-market', 'amroha-station', 'moradabad-station'],
    tag: 'High Mileage Saver',
    isLocal: true,
  },
  {
    id: 'classic-350',
    name: 'Royal Enfield Classic 350',
    category: 'bike',
    typeLabel: 'Cruiser Bike',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=600&q=80',
    hourlyRate: 110,
    dailyRate: 950,
    deposit: 2000,
    fuel: 'Petrol (35 km/l)',
    hubAvailability: ['joya-bypass', 'amroha-station', 'kanth-road', 'moradabad-station'],
    tag: 'Highway & Wedding Favorite',
    isLocal: false,
  },
  {
    id: 'wagonr-cng',
    name: 'Maruti Suzuki WagonR (CNG)',
    category: 'car',
    typeLabel: 'Hatchback',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=600&q=80',
    hourlyRate: 180,
    dailyRate: 1500,
    deposit: 3000,
    fuel: 'CNG + Petrol (5-Seater)',
    hubAvailability: ['joya-bypass', 'amroha-station', 'kanth-road', 'moradabad-station'],
    tag: 'Affordable Family Trips',
    isLocal: false,
  },
  {
    id: 'swift-dzire',
    name: 'Maruti Swift Dzire',
    category: 'car',
    typeLabel: 'Sedan',
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=600&q=80',
    hourlyRate: 220,
    dailyRate: 1900,
    deposit: 4000,
    fuel: 'Diesel / Petrol (5-Seater)',
    hubAvailability: ['joya-bypass', 'didauli-market', 'moradabad-station'],
    tag: 'Outstation & Airport Rides',
    isLocal: false,
  },
  {
    id: 'tata-ace',
    name: 'Tata Ace Gold (Chhota Hathi)',
    category: 'truck',
    typeLabel: 'Mini Loader',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80',
    hourlyRate: 250,
    dailyRate: 1800,
    deposit: 1500,
    fuel: 'Diesel (Payload 750kg)',
    hubAvailability: ['didauli-market', 'joya-bypass', 'amroha-station', 'moradabad-station'],
    tag: 'Agri Produce & Shop Transport',
    isLocal: false,
  }
];

const HUBS = [
  { 
    id: 'moradabad-station', 
    name: 'Moradabad Station Hub', 
    address: 'Civil Lines Exit Parking, Moradabad Junction', 
    detail: 'Direct key collection for train arrivals & commuters',
    liveCount: 5
  },
  { 
    id: 'amroha-station', 
    name: 'Amroha Railway Station', 
    address: 'Station Exit 1, Main Parking Lane', 
    detail: 'Convenient counter right outside platform exit gates',
    liveCount: 4
  },
  { 
    id: 'joya-bypass', 
    name: 'Joya Bypass Hub (NH-9)', 
    address: 'Near Joya Toll Plaza Flyover Junction, NH-9', 
    detail: 'Ideal for highway travel to Delhi or Moradabad East',
    liveCount: 4
  },
  { 
    id: 'kanth-road', 
    name: 'Kanth Road Hub, Moradabad', 
    address: 'Opposite MDA Office, Near Harthala', 
    detail: 'Serving residential & corporate zones in Moradabad',
    liveCount: 3
  },
  { 
    id: 'didauli-market', 
    name: 'Didauli NH-9 Market', 
    address: 'Main NH-9 Market Road, near Police Chowki', 
    detail: 'Midway counter between Joya and Amroha boundaries',
    liveCount: 2
  }
];

const FAQS = [
  {
    q: "What documents are required to rent a vehicle?",
    a: "You need a valid Indian Driving License (DL) matching the vehicle category (MCWG for scooty/bikes, LMV for cars) and an Aadhaar Card. Verification is done in 5 minutes via digital KYC."
  },
  {
    q: "How does the refundable security deposit work?",
    a: "A temporary deposit is authorized via UPI/Cash during key handover. This is fully refunded within 1 hour of returning the vehicle to the hub, subject to zero damage."
  },
  {
    q: "Can I extend my rental duration mid-trip?",
    a: "Yes! Simply message our support on WhatsApp. Extensions are granted based on vehicle availability and billed at standard daily/hourly rates."
  },
  {
    q: "Is fuel included in the rental price?",
    a: "Vehicles are provided with some fuel to get you started. You return the vehicle with the same fuel level you received. Any extra fuel is paid by the rider."
  }
];

// Base path helper for GitHub Pages static deployments (handles imported static image objects or string URLs)
const getImagePath = (img) => {
  if (img && typeof img === 'object' && img.src) {
    return img.src; // Next.js automatically prefixes this static media asset with the correct basePath at build time!
  }
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return typeof img === 'string' && img.startsWith('/') ? `${basePath}${img}` : img;
};

export default function ZilaWheelsApp() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedHub, setSelectedHub] = useState('moradabad-station');
  const [durationMode, setDurationMode] = useState('daily'); // 'hourly' | 'daily'
  const [durationValue, setDurationValue] = useState(1);
  
  // Checkout Modal State
  const [activeVehicle, setActiveVehicle] = useState(null);
  const [step, setStep] = useState(1);
  const [bookingToken, setBookingToken] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    pickupHub: 'Moradabad Station Hub',
    kycType: 'Driving License',
    kycDocNumber: '',
    needsDriver: false
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);

  // Filtered List
  const filteredVehicles = useMemo(() => {
    return VEHICLES.filter(v => {
      const matchCat = selectedCategory === 'all' || v.category === selectedCategory;
      const matchHub = selectedHub === 'all' || v.hubAvailability.includes(selectedHub);
      return matchCat && matchHub;
    });
  }, [selectedCategory, selectedHub]);

  // Selected Hub Object
  const currentHubInfo = useMemo(() => {
    return HUBS.find(h => h.id === selectedHub);
  }, [selectedHub]);

  const openBooking = (vehicle) => {
    const prefillHub = HUBS.find(h => h.id === selectedHub)?.name || 'Moradabad Station Hub';

    setActiveVehicle(vehicle);
    setStep(1);
    setBookingToken('');
    setBookingConfirmed(false);
    setFormData(prev => ({
      ...prev,
      pickupHub: prefillHub
    }));
  };

  const calculateTotal = (vehicle) => {
    if (!vehicle) return 0;
    const base = durationMode === 'daily' 
      ? vehicle.dailyRate * durationValue 
      : vehicle.hourlyRate * durationValue;
    const driverCharge = (vehicle.category === 'truck' && formData.needsDriver) ? 400 * durationValue : 0;
    return base + driverCharge;
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingToken(`ZW-MBD-${Math.floor(1000 + Math.random() * 9000)}`);
    setBookingConfirmed(true);
    setStep(3);
  };

  const generateWhatsAppUrl = () => {
    if (!activeVehicle) return '#';
    const total = calculateTotal(activeVehicle);
    const text = `*New ZilaWheels Booking Request*%0A` +
      `*Token:* ${bookingToken}%0A` +
      `*Vehicle:* ${activeVehicle.name}%0A` +
      `*Name:* ${formData.fullName}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Hub:* ${formData.pickupHub}%0A` +
      `*Duration:* ${durationValue} ${durationMode === 'daily' ? 'Day(s)' : 'Hour(s)'}%0A` +
      `*Estimated Cost:* ₹${total} (+ ₹${activeVehicle.deposit} Refundable Escrow)%0A` +
      `*KYC Type:* ${formData.kycType}%0A` +
      `*Driver Option:* ${formData.needsDriver ? 'Yes' : 'Self-Drive'}`;
    return `https://wa.me/${SUPPORT_PHONE}?text=${text}`;
  };

  const adjustDuration = (amount) => {
    setDurationValue(prev => Math.max(1, prev + amount));
  };

  const handleSliderChange = (e) => {
    setDurationValue(Math.max(1, parseInt(e.target.value) || 1));
  };

  return (
    <div className="min-h-screen bg-[#060814] text-slate-100 font-sans antialiased">
      {/* Top Header */}
      <header className="bg-[#0b0f19]/90 border-b border-slate-800/80 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 text-white w-9 h-9 rounded-xl font-black text-sm tracking-wider flex items-center justify-center">
              ZW
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight leading-none text-white block">ZilaWheels</span>
              <span className="text-[10px] text-slate-400 mt-1 block">Moradabad • Amroha • Joya • Kanth</span>
            </div>
          </div>
          <a 
            id="header-support-btn"
            href={`https://wa.me/${SUPPORT_PHONE}`}
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all duration-300 shadow-sm active:scale-95 border border-slate-700"
          >
            <MessageSquare size={13} className="text-emerald-400" />
            <span>Support Helpdesk</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-28 px-4 border-b border-slate-800/80 overflow-hidden bg-[#060814]">
        {/* Background Image with opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 z-0 pointer-events-none" 
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=1200&q=80')` }}
        />

        {/* Dark mask overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0f19]/90 via-[#060814]/40 to-[#060814] z-0 pointer-events-none" />
        
        {/* Background Decorative Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none z-0" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none z-0" />

        {/* Split Container for Desktop Visuals */}
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10 animate-fade-in-up">
          {/* Left Column: Hero Text */}
          <div className="lg:w-3/5 text-center lg:text-left space-y-5">
            <span className="inline-flex items-center gap-1.5 bg-slate-900 text-emerald-400 text-[10px] px-3.5 py-1.5 rounded-full uppercase tracking-wider font-extrabold border border-slate-800 shadow-sm">
              <Star size={11} className="fill-emerald-400 text-emerald-400" />
              Regional Rentals from ₹40/hour
            </span>
            <h1 id="hero-heading" className="text-3xl md:text-5xl font-black tracking-tight leading-tight text-white">
              Rent Scooty, Bikes, Cars & Loaders in Moradabad & Amroha
            </h1>
            <p className="text-slate-450 text-xs md:text-sm max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
              Verify DL digitally in 5 minutes. Select your pickup counter below to view ready-to-rent local fleets.
            </p>
          </div>

          {/* Right Column: High-contrast Rental related banner image */}
          <div className="lg:w-2/5 relative hidden lg:flex items-center justify-center pointer-events-none h-64 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/30">
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-65" 
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=650&q=80')` }} 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19] via-[#0b0f19]/30 to-transparent" />
            <span className="absolute bottom-3 right-3 bg-slate-950/80 text-emerald-400 text-[9px] font-bold px-2.5 py-1.5 rounded-lg border border-slate-800">
              Moradabad-Amroha Highway Route (NH-9)
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-12">
        
        {/* 1. Hub Directory Selection Section */}
        <section className="space-y-4 animate-fade-in-up">
          <div className="flex items-center gap-2 text-slate-300">
            <MapPin size={16} className="text-emerald-500" />
            <h2 id="hub-section-heading" className="font-extrabold text-sm uppercase tracking-wider">1. Choose Your Pickup Hub</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {HUBS.map(hub => {
              const isSelected = selectedHub === hub.id;
              return (
                <button
                  key={hub.id}
                  id={`hub-selector-card-${hub.id}`}
                  onClick={() => setSelectedHub(hub.id)}
                  className={`text-left p-5 rounded-2xl border transition-all duration-305 cursor-pointer flex flex-col justify-between ${
                    isSelected 
                      ? 'bg-[#10241b] border-emerald-500 text-white shadow-[0_4px_20px_rgba(16,185,129,0.15)]' 
                      : 'bg-[#0f1322] border-slate-800 text-slate-350 hover:bg-[#151c2e] hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        isSelected ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500'
                      }`}>
                        Active Counter
                      </span>
                      {isSelected ? (
                        <CheckCircle2 size={16} className="text-emerald-400" />
                      ) : (
                        <MapPin size={14} className="text-slate-500" />
                      )}
                    </div>
                    <h3 className="font-extrabold text-sm pt-1 text-slate-100">{hub.name}</h3>
                    <p className={`text-xs leading-normal ${isSelected ? 'text-slate-200' : 'text-slate-400'}`}>
                      {hub.address}
                    </p>
                  </div>
                  
                  <div className="pt-3.5 border-t border-slate-800/80 mt-4 flex items-center justify-between text-[10px]">
                    <span className="text-slate-500 font-medium">{hub.detail}</span>
                    <span className={`font-bold ${isSelected ? 'text-emerald-400' : 'text-emerald-500'}`}>
                      {hub.liveCount} Rides Ready
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Filters & Pricing Calculator */}
        <section className="bg-[#0f1322] rounded-3xl border border-slate-800 p-6 shadow-sm flex flex-col lg:flex-row gap-6 items-stretch justify-between animate-fade-in-up">
          {/* Category Tabs */}
          <div className="flex flex-col justify-center space-y-2 lg:w-1/2">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Filter size={12} className="text-emerald-500" />
              <h2 id="category-tab-heading" className="text-[9px] font-bold uppercase tracking-wider">2. Filter Category</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All Fleet', icon: Filter },
                { id: 'scooty', label: 'Scooty', icon: Bike },
                { id: 'bike', label: 'Bikes', icon: Bike },
                { id: 'car', label: 'Cars', icon: Car },
                { id: 'truck', label: 'Mini Trucks', icon: Truck },
              ].map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    id={`category-tab-btn-${tab.id}`}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 active:scale-95 ${
                      selectedCategory === tab.id
                        ? 'bg-emerald-600 text-white shadow-sm border border-emerald-500'
                        : 'bg-[#151c2e] text-slate-300 hover:bg-[#1c2742] border border-slate-800'
                    }`}
                  >
                    <Icon size={13} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pricing Duration Estimator */}
          <div className="border-t lg:border-t-0 lg:border-l border-slate-800 pt-6 lg:pt-0 lg:pl-6 flex flex-col justify-center space-y-3 lg:w-1/2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1.5 text-slate-400">
                <Clock size={12} className="text-emerald-500" />
                <h2 id="duration-selector-heading" className="text-[9px] font-bold uppercase tracking-wider">3. Choose Duration</h2>
              </div>
              
              {/* Toggle Daily/Hourly */}
              <div className="bg-[#0b0e1a] p-0.5 rounded-lg flex border border-slate-800">
                <button
                  id="duration-mode-daily"
                  onClick={() => { setDurationMode('daily'); setDurationValue(1); }}
                  className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${
                    durationMode === 'daily' ? 'bg-[#151c2e] text-emerald-400 shadow-sm' : 'text-slate-400'
                  }`}
                >
                  Daily Rate
                </button>
                <button
                  id="duration-mode-hourly"
                  onClick={() => { setDurationMode('hourly'); setDurationValue(4); }}
                  className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${
                    durationMode === 'hourly' ? 'bg-[#151c2e] text-emerald-400 shadow-sm' : 'text-slate-400'
                  }`}
                >
                  Hourly Rate
                </button>
              </div>
            </div>

            {/* Slider and Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 bg-[#0a0e17] p-3 rounded-2xl border border-slate-850">
              <div className="flex items-center justify-between gap-3 bg-[#131b2e] px-3 py-1.5 rounded-xl border border-slate-800 shadow-sm sm:w-2/5">
                <button 
                  id="duration-decrement-btn"
                  onClick={() => adjustDuration(-1)} 
                  className="p-1 hover:bg-[#1a243d] text-slate-300 rounded-md active:scale-90 transition-transform"
                >
                  <Minus size={13} />
                </button>
                <span className="text-xs font-black text-slate-100 w-16 text-center">
                  {durationValue} {durationMode === 'daily' ? 'Day(s)' : 'Hour(s)'}
                </span>
                <button 
                  id="duration-increment-btn"
                  onClick={() => adjustDuration(1)} 
                  className="p-1 hover:bg-[#1a243d] text-slate-300 rounded-md active:scale-90 transition-transform"
                >
                  <Plus size={13} />
                </button>
              </div>

              {/* Range Slider for quicker estimation */}
              <div className="flex items-center gap-3 sm:w-3/5">
                <input 
                  id="duration-range-slider"
                  type="range" 
                  min={durationMode === 'daily' ? "1" : "1"} 
                  max={durationMode === 'daily' ? "30" : "24"} 
                  value={durationValue} 
                  onChange={handleSliderChange}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Fleet Grid */}
        <section className="space-y-4 animate-fade-in-up">
          <div className="flex items-center gap-2 text-slate-350">
            <Zap size={14} className="text-emerald-500" />
            <h2 id="fleet-section-heading" className="font-extrabold text-sm uppercase tracking-wider">4. Select Available Ride</h2>
          </div>

          {/* Empty State */}
          {filteredVehicles.length === 0 && (
            <div className="text-center py-20 bg-[#0f1322] border border-slate-800 rounded-[2.5rem] shadow-sm">
              <Search size={36} className="text-slate-650 mx-auto mb-4" />
              <h3 className="font-extrabold text-slate-300 text-lg">No Rides Available</h3>
              <p className="text-slate-500 text-xs mt-1.5 max-w-xs mx-auto leading-relaxed">
                No matching vehicles at this counter right now. Select a different hub or category filter.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.map(vehicle => {
              const calculatedPrice = durationMode === 'daily' 
                ? vehicle.dailyRate * durationValue 
                : vehicle.hourlyRate * durationValue;

              return (
                <div 
                  key={vehicle.id} 
                  className="group relative bg-[#0f1322] rounded-3xl border border-slate-800/80 p-5 card-hover-effect flex flex-col justify-between"
                >
                  <div>
                    {/* Image container: Curve Fitted, Overflow hidden */}
                    <div className="image-container-safe h-44 w-full mb-5">
                      <img 
                        src={getImagePath(vehicle.image)} 
                        alt={`${vehicle.name} Rental - ZilaWheels`}
                        className="w-full h-full object-cover image-zoom-effect rounded-2xl"
                      />

                      {/* Floating Type Label */}
                      <span className="absolute top-3 left-3 bg-slate-950 text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg border border-slate-800 shadow-md">
                        {vehicle.typeLabel}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="space-y-3 px-1">
                      <h3 className="font-extrabold text-base text-slate-100 group-hover:text-emerald-400 transition-colors duration-300">
                        {vehicle.name}
                      </h3>
                      
                      <span className="inline-flex items-center gap-1.5 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                        <Zap size={10} className="text-emerald-400" />
                        <span>{vehicle.tag}</span>
                      </span>

                      {/* Specifications table */}
                      <div className="text-[11px] text-slate-400 space-y-2 pt-3 border-t border-slate-800/80">
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5 text-slate-500">
                            <Zap size={11} className="text-emerald-550" />
                            Specs:
                          </span>
                          <span className="font-semibold text-slate-300">{vehicle.fuel}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5 text-slate-500">
                            <ShieldCheck size={11} className="text-emerald-550" />
                            Security Escrow:
                          </span>
                          <span className="font-semibold text-slate-300">₹{vehicle.deposit} (Refundable)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card footer / Actions */}
                  <div className="pt-4 px-1 flex items-center justify-between gap-4 mt-5 border-t border-slate-800/80">
                    <div className="flex flex-col">
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Total rental</span>
                      <span className="font-black text-white text-base">
                        ₹{calculatedPrice}
                        <span className="text-[10px] font-medium text-slate-500 normal-case"> / {durationValue} {durationMode === 'daily' ? 'd' : 'hr'}</span>
                      </span>
                    </div>

                    <button
                      id={`rent-now-btn-${vehicle.id}`}
                      onClick={() => openBooking(vehicle)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs px-5 py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-1 shadow-md active:scale-95 border border-emerald-500/30"
                    >
                      <span>Rent Now</span>
                      <ChevronRight size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Local Advantage Info Section (With subtle rental theme watermark background) */}
        <section className="mt-16 bg-[#0f1322] text-white rounded-3xl p-8 md:p-12 shadow-md border border-slate-800 relative overflow-hidden">
          {/* Subtle vehicle watermark in background */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.03] pointer-events-none z-0" 
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=80')` }}
          />

          <h2 id="advantages-section-heading" className="text-xl md:text-2xl font-black text-center mb-10 tracking-tight relative z-10">
            Why Riders Choose ZilaWheels
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            <div className="bg-slate-955/40 p-6 rounded-2xl border border-slate-800 space-y-3.5">
              <div className="w-9 h-9 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center border border-emerald-500/20">
                <MapPin size={16} />
              </div>
              <h3 className="font-extrabold text-white text-sm">Hyper-Local Hubs</h3>
              <p className="text-xs text-slate-450 leading-relaxed font-medium">
                Counters located directly at Moradabad Junction, Amroha Station, Joya NH-9, and Kanth Road for seamless pickups.
              </p>
            </div>
            <div className="bg-slate-955/40 p-6 rounded-2xl border border-slate-800 space-y-3.5">
              <div className="w-9 h-9 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center border border-emerald-500/20">
                <ShieldCheck size={16} />
              </div>
              <h3 className="font-extrabold text-white text-sm">DigiLocker Verification</h3>
              <p className="text-xs text-slate-455 leading-relaxed font-medium">
                Verify DL and Aadhaar digitally in under 5 minutes. No paperwork, immediate key handovers at physical counters.
              </p>
            </div>
            <div className="bg-slate-955/40 p-6 rounded-2xl border border-slate-800 space-y-3.5">
              <div className="w-9 h-9 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center border border-emerald-500/20">
                <CreditCard size={16} />
              </div>
              <h3 className="font-extrabold text-white text-sm">Escrow Safe Returns</h3>
              <p className="text-xs text-slate-455 leading-relaxed font-medium">
                Your deposit is fully secure in escrow and initiated back to your UPI within 60 minutes of returning the vehicle.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="mt-16 max-w-3xl mx-auto space-y-6">
          <div className="text-center">
            <h2 id="faq-section-heading" className="text-xl md:text-2xl font-black tracking-tight text-white">Got Questions? We Have Answers</h2>
            <p className="text-slate-500 text-xs mt-1 font-medium">Here is what most local riders ask us before booking.</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-[#0f1322] border border-slate-800/80 rounded-2xl overflow-hidden shadow-sm transition-all"
              >
                <button
                  id={`faq-expand-btn-${idx}`}
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left font-extrabold text-slate-200 hover:bg-slate-800/50 text-xs sm:text-sm transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className="text-slate-400">
                    {faqOpen === idx ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </span>
                </button>
                
                {faqOpen === idx && (
                  <div className="px-6 pb-4 text-xs text-slate-400 leading-relaxed border-t border-slate-800/50 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Booking / Checkout Modal */}
      {activeVehicle && (
        <div className="fixed inset-0 bg-slate-955/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0d1220] border border-slate-800 rounded-[2rem] max-w-md w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 text-white">
            {/* Modal Header */}
            <div className="bg-[#070b13] border-b border-slate-850 p-6 flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-base leading-snug">Rent {activeVehicle.name}</h3>
                <p className="text-[10px] text-slate-405 mt-0.5 font-medium">Hyperlocal Pickups • Moradabad & Amroha</p>
              </div>
              <button 
                onClick={() => setActiveVehicle(null)}
                className="text-slate-400 hover:text-white text-sm font-extrabold p-2 hover:bg-white/5 rounded-xl transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Stepper Progress bar */}
            <div className="bg-[#0a0e17] border-b border-slate-850/50 px-6 py-3.5 flex items-center justify-between">
              {[
                { s: 1, label: 'Details' },
                { s: 2, label: 'KYC Info' },
                { s: 3, label: 'Pass' }
              ].map((item, idx) => (
                <div key={item.s} className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black transition-colors ${
                    step >= item.s ? 'bg-emerald-650 text-white' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {step > item.s ? <Check size={10} strokeWidth={3} /> : item.s}
                  </div>
                  <span className={`text-[10px] font-bold ${
                    step >= item.s ? 'text-slate-205' : 'text-slate-500'
                  }`}>
                    {item.label}
                  </span>
                  {idx < 2 && <div className={`w-6 h-0.5 rounded ${step > item.s ? 'bg-emerald-600' : 'bg-slate-800'}`} />}
                </div>
              ))}
            </div>

            {/* Step 1: Trip & Contact Details */}
            {step === 1 && (
              <form 
                onSubmit={(e) => { 
                  e.preventDefault(); 
                  setStep(2); 
                }} 
                className="p-6 space-y-5"
              >
                <div className="bg-emerald-950/20 border border-emerald-800/30 p-4 rounded-2xl flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-450 block font-bold text-[9px] uppercase tracking-wide">Estimated rent</span>
                    <span className="font-black text-emerald-400 text-lg">₹{calculateTotal(activeVehicle)}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-455 block font-bold text-[9px] uppercase tracking-wide">Deposit Escrow</span>
                    <span className="font-extrabold text-slate-300 text-sm">₹{activeVehicle.deposit}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="rider-full-name" className="text-[10px] font-black text-slate-300 block mb-1.5 uppercase tracking-wide">Your Full Name</label>
                    <input
                      required
                      id="rider-full-name"
                      type="text"
                      placeholder="e.g. Mohd. Danish / Rahul Kumar"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full border border-slate-800 rounded-xl px-4 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none bg-[#131b2e] text-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="rider-phone-number" className="text-[10px] font-black text-slate-300 block mb-1.5 uppercase tracking-wide">WhatsApp Mobile Number</label>
                    <input
                      required
                      id="rider-phone-number"
                      type="tel"
                      pattern="[6-9][0-9]{9}"
                      title="Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
                      placeholder="10-digit mobile number (e.g. 9876543210)"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full border border-slate-800 rounded-xl px-4 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none bg-[#131b2e] text-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="rider-pickup-hub" className="text-[10px] font-black text-slate-300 block mb-1.5 uppercase tracking-wide">Select Pickup Hub</label>
                    <select
                      id="rider-pickup-hub"
                      value={formData.pickupHub}
                      onChange={(e) => setFormData({ ...formData, pickupHub: e.target.value })}
                      className="w-full border border-slate-800 rounded-xl px-4 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none bg-[#131b2e] text-slate-205"
                    >
                      {HUBS.map(h => (
                        <option key={h.id} value={h.name} className="bg-[#0f1322]">{h.name}</option>
                      ))}
                    </select>
                  </div>

                  {activeVehicle.category === 'truck' && (
                    <div className="flex items-start gap-3 p-3.5 bg-amber-955/20 rounded-xl border border-amber-850/30">
                      <input
                        type="checkbox"
                        id="rider-needs-driver"
                        checked={formData.needsDriver}
                        onChange={(e) => setFormData({ ...formData, needsDriver: e.target.checked })}
                        className="w-4 h-4 text-emerald-500 rounded mt-0.5 focus:ring-emerald-500/20 accent-emerald-500"
                      />
                      <label htmlFor="rider-needs-driver" className="text-[10px] font-bold text-amber-300 cursor-pointer select-none leading-relaxed">
                        Need a commercial driver & loading helper (+₹400/day)
                      </label>
                    </div>
                  )}
                </div>

                <button
                  id="checkout-step1-submit"
                  type="submit"
                  className="w-full bg-[#131b2e] border border-slate-800 hover:bg-[#1c2742] text-white font-extrabold py-3.5 rounded-xl text-xs transition-all duration-300 shadow-sm active:scale-[0.98]"
                >
                  Proceed to KYC Verification
                </button>
              </form>
            )}

            {/* Step 2: Digital KYC Verification */}
            {step === 2 && (
              <form onSubmit={handleBookingSubmit} className="p-6 space-y-5">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center mx-auto shadow-sm">
                    <ShieldCheck size={26} />
                  </div>
                  <h4 className="font-extrabold text-slate-100 text-base">Quick Identity Verification</h4>
                  <p className="text-[11px] text-slate-400 max-w-xs mx-auto leading-relaxed">
                    Required by regional transport regulations before counter key handover.
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  <div>
                    <label htmlFor="rider-kyc-type" className="text-[10px] font-black text-slate-300 block mb-1.5 uppercase tracking-wide">Document Type</label>
                    <select
                      id="rider-kyc-type"
                      value={formData.kycType}
                      onChange={(e) => setFormData({ ...formData, kycType: e.target.value })}
                      className="w-full border border-slate-800 rounded-xl px-4 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none bg-[#131b2e] text-slate-205"
                    >
                      <option value="Driving License" className="bg-[#0f1322]">Driving License (DL)</option>
                      <option value="Voter ID" className="bg-[#0f1322]">Voter ID Card</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="rider-kyc-doc-number" className="text-[10px] font-black text-slate-300 block mb-1.5 uppercase tracking-wide">Document Number</label>
                    <input
                      required
                      id="rider-kyc-doc-number"
                      type="text"
                      placeholder="e.g. UP-23-20230001234"
                      value={formData.kycDocNumber}
                      onChange={(e) => setFormData({ ...formData, kycDocNumber: e.target.value })}
                      className="w-full border border-slate-800 rounded-xl px-4 py-2.5 text-xs font-extrabold focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none bg-[#131b2e] uppercase text-white"
                    />
                  </div>

                  <div className="p-4 bg-[#0a0e17] border border-slate-800 rounded-xl text-[10px] text-slate-400 space-y-1.5 leading-relaxed">
                    <p className="font-black text-slate-205 uppercase tracking-wide">Pickup Checklist:</p>
                    <p>• Bring the original physical copy of your DL for verification at the counter.</p>
                    <p>• Security deposit will be authorized via UPI at the counter.</p>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-1/3 bg-[#131b2e] hover:bg-[#1a243d] text-slate-300 font-bold py-3 rounded-xl text-xs active:scale-[0.98] transition-all border border-slate-800"
                  >
                    Back
                  </button>
                  <button
                    id="checkout-step2-confirm"
                    type="submit"
                    className="w-2/3 bg-emerald-650 hover:bg-emerald-600 text-white font-extrabold py-3 rounded-xl text-xs active:scale-[0.98] transition-all shadow-sm"
                  >
                    Confirm & Get Token
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Confirmation Screen */}
            {step === 3 && (
              <div className="p-6 text-center space-y-5">
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 size={32} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-black text-lg text-white">Ride Reserved Successfully!</h4>
                  <p className="text-[11px] text-slate-400">
                    Show this token at the counter to collect keys.
                  </p>
                </div>

                {/* BOARDING PASS STYLE DESIGN (DARK) */}
                <div className="bg-[#131b2e] border border-slate-800 rounded-3xl overflow-hidden relative shadow-sm text-left">
                  {/* Top portion */}
                  <div className="p-5 border-b border-dashed border-slate-800/80 relative">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <span className="text-[8px] uppercase font-bold text-slate-500 tracking-wider block animate-pulse">Token Pass</span>
                        <span className="font-mono font-black text-white text-sm tracking-wide">{bookingToken}</span>
                      </div>
                      <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">
                        Confirmed
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-[11px] mt-2">
                      <div>
                        <span className="text-slate-500 block text-[9px] font-bold uppercase tracking-wide">Vehicle</span>
                        <span className="font-extrabold text-slate-200">{activeVehicle.name}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[9px] font-bold uppercase tracking-wide">Pickup Hub</span>
                        <span className="font-extrabold text-slate-200">{formData.pickupHub}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[9px] font-bold uppercase tracking-wide">Rider Name</span>
                        <span className="font-extrabold text-slate-200">{formData.fullName}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[9px] font-bold uppercase tracking-wide">Duration</span>
                        <span className="font-extrabold text-slate-200">{durationValue} {durationMode === 'daily' ? 'Day(s)' : 'Hour(s)'}</span>
                      </div>
                    </div>

                    {/* Ticket side cuts */}
                    <div className="absolute bottom-[-10px] left-[-10px] w-5 h-5 bg-[#0d1220] border border-slate-800 rounded-full z-10" />
                    <div className="absolute bottom-[-10px] right-[-10px] w-5 h-5 bg-[#0d1220] border border-slate-800 rounded-full z-10" />
                  </div>

                  {/* Bottom portion */}
                  <div className="p-5 bg-[#131b2e]/60 text-[11px] space-y-2.5">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 font-bold">Refundable Security Deposit:</span>
                      <span className="font-extrabold text-slate-200">₹{activeVehicle.deposit}</span>
                    </div>
                    <div className="flex justify-between items-center border-t border-slate-800/80 pt-2.5">
                      <span className="text-slate-350 font-black">Estimated Total Rent:</span>
                      <span className="font-black text-emerald-400 text-sm">₹{calculateTotal(activeVehicle)}</span>
                    </div>
                  </div>
                </div>

                <a
                  id="send-whatsapp-token-btn"
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-950/20 active:scale-[0.98] transition-all border border-emerald-500/20"
                >
                  <MessageSquare size={16} />
                  <span>Send Token to Hub via WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#0b0f19] text-slate-500 py-10 px-4 text-center text-[11px] mt-24 border-t border-slate-800/85">
        <p className="font-bold text-white text-xs mb-2">ZilaWheels Local Rentals</p>
        <p className="font-medium text-slate-505 font-semibold">Serving Moradabad Junction, Amroha Railway Station, Joya Bypass, Kanth Road, and Didauli NH-9.</p>
        <p className="text-slate-600 mt-4 pt-4 border-t border-slate-850/40 max-w-md mx-auto">
          Verified vehicle networks. Zero cancellation fee prior to counter pick up. All rates estimate-based subject to actual runtime.
        </p>
      </footer>
    </div>
  );
}
