import React, { useState, useEffect, useRef } from 'react';
import {
  Search, MapPin, User, ChevronDown, CheckCircle2,
  Users, Hammer, Wrench, Axe, PaintRoller, Droplets, Flame, HardHat,
  Home, ClipboardList, ShoppingBag, ArrowLeft, Star, Phone, Check, Plus, Minus, Lock, AlertCircle, Clock,
  MessageSquare, Settings, Shield, LogOut, Trash2, Bell, Globe, FileText, Info
} from 'lucide-react';

// --- MOCK DATA ---

const CATEGORIES = [
  { id: 'labor', name: 'Labor', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50', shadow: 'shadow-blue-200/50' },
  { id: 'mason', name: 'Mason', icon: Hammer, color: 'text-orange-500', bg: 'bg-orange-50', shadow: 'shadow-orange-200/50' },
  { id: 'iti', name: 'ITI', icon: Wrench, color: 'text-purple-500', bg: 'bg-purple-50', shadow: 'shadow-purple-200/50' },
  { id: 'carpenter', name: 'Carpenter', icon: Axe, color: 'text-amber-500', bg: 'bg-amber-50', shadow: 'shadow-amber-200/50' },
  { id: 'painter', name: 'Painter', icon: PaintRoller, color: 'text-pink-500', bg: 'bg-pink-50', shadow: 'shadow-pink-200/50' },
  { id: 'plumber', name: 'Plumber', icon: Droplets, color: 'text-sky-500', bg: 'bg-sky-50', shadow: 'shadow-sky-200/50' },
  { id: 'welder', name: 'Welder', icon: Flame, color: 'text-red-500', bg: 'bg-red-50', shadow: 'shadow-red-200/50' },
  { id: 'foreman', name: 'Foreman', icon: HardHat, color: 'text-emerald-500', bg: 'bg-emerald-50', shadow: 'shadow-emerald-200/50' },
];

const SUBSKILLS = {
  labor: [
    { id: 'l1', name: 'General Construction Labour', desc: 'Basic site help & moving materials' },
    { id: 'l2', name: 'Material Loading & Unloading', desc: 'Heavy lifting and transport' },
    { id: 'l3', name: 'Construction Helper', desc: 'Mason/Carpenter/Electrician helper' },
    { id: 'l4', name: 'Demolition & Excavation', desc: 'Breaking structures and digging' },
  ],
  mason: [
    { id: 'm1', name: 'Brick & Block Masonry', desc: 'Jodai, eent ka kaam' },
    { id: 'm2', name: 'Concrete & RCC Work', desc: 'Chhat dhalai, lanter dalna' },
    { id: 'm3', name: 'Plastering', desc: 'Palastar, smoothing walls' },
    { id: 'm4', name: 'Tile & Marble Installation', desc: 'Tile lagana, floor/wall' },
  ],
  plumber: [
    { id: 'p1', name: 'Pipe Installation & Fitting', desc: 'Fresh layout and piping' },
    { id: 'p2', name: 'Bathroom Fixture Installation', desc: 'Taps, commode, washbasins' },
    { id: 'p3', name: 'Water Tank Installation', desc: 'Roof tanks and connections' },
    { id: 'p4', name: 'Drainage & Blockage Repair', desc: 'Clearing choked pipes' },
  ]
};

const TESTIMONIALS = [
  { id: 1, name: 'Vikram Sharma', type: 'Verified Builder', text: 'Got 5 reliable painters for my site within an hour. The tracking was seamless.', rating: 5 },
  { id: 2, name: 'Rahul Desai', type: 'Homeowner', text: 'Booked a plumber for an emergency. Arrived on time and fixed the issue perfectly.', rating: 5 },
];

const SEARCH_SUGGESTIONS = [
  { term: 'Mistri (Mason)', category: 'mason', id: 'm1' },
  { term: 'Brickwork', category: 'mason', id: 'm1' },
  { id: 'l3', term: 'Helper', category: 'labor' },
  { id: 'p1', term: 'Pipe fitting', category: 'plumber' },
  { id: 'm4', term: 'Tile fixing', category: 'mason' },
];

const MOCK_CART = [
  { id: 'm1', name: 'Brick & Block Masonry', categoryId: 'mason', quantity: 2, desc: 'Jodai, eent ka kaam' },
  { id: 'p1', name: 'Pipe Installation & Fitting', categoryId: 'plumber', quantity: 1, desc: 'Fresh layout and piping' }
];

const MOCK_ORDERS = [
  {
    id: 'DIH-8472',
    date: 'Oct 24, 2026',
    time: '09:00 AM - 06:00 PM',
    status: 'check-in', // State 3: T < 30 mins
    location: 'Plot 42, Phase 1 Ind. Area, Pilani',
    items: [{ id: 'm1', name: 'Brick & Block Masonry', categoryId: 'mason', quantity: 2 }],
    worker: { name: 'Ramesh Kumar', trade: 'Mason' },
    pin: '4921',
    totalPlatformFee: 177
  },
  {
    id: 'DIH-8473',
    date: 'Oct 25, 2026',
    time: '08:00 AM - 05:00 PM',
    status: 'assigned', // State 2: T < 12 hrs
    location: 'Birla Mandir Road, Pilani',
    items: [{ id: 'p1', name: 'Pipe Installation', categoryId: 'plumber', quantity: 1 }],
    worker: { name: 'Suresh P.', trade: 'Plumber' },
    totalPlatformFee: 150
  },
  {
    id: 'DIH-8475',
    date: 'Oct 28, 2026',
    time: '09:00 AM - 06:00 PM',
    status: 'waiting', // State 1: T > 12 hrs
    location: 'Vidya Vihar, Pilani',
    items: [{ id: 'l1', name: 'General Construction Labour', categoryId: 'labor', quantity: 3 }],
    totalPlatformFee: 200
  },
  {
    id: 'DIH-8470',
    date: 'Oct 20, 2026',
    time: '09:00 AM - 06:00 PM',
    status: 'completed',
    location: 'Plot 42, Phase 1 Ind. Area, Pilani',
    items: [{ id: 'm3', name: 'Plastering', categoryId: 'mason', quantity: 2 }],
    worker: { name: 'Mukesh Singh', trade: 'Mason' },
    totalPlatformFee: 177,
    wagesPaid: 1200
  }
];

// --- MAIN APP COMPONENT ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('cart'); // Set default to cart to immediately preview the sample
  const [user, setUser] = useState({ phone: '9999999999', firstName: 'Rahul', lastName: 'Sharma', location: 'Pilani, Rajasthan' });
  const [cart, setCart] = useState(MOCK_CART);
  const [orders, setOrders] = useState(MOCK_ORDERS);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Helper to switch screens
  const navigate = (screen) => {
    window.scrollTo(0, 0);
    setCurrentScreen(screen);
  };

  const updateCart = (item, quantity) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (quantity <= 0) return prev.filter(i => i.id !== item.id);
      if (existing) return prev.map(i => i.id === item.id ? { ...i, quantity } : i);
      return [...prev, { ...item, quantity }];
    });
  };

  const clearCart = () => setCart([]);

  // --- RENDERERS ---

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center font-sans text-gray-900">
      {/* Mobile Frame Simulator for Desktop Viewing */}
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative flex flex-col overflow-x-hidden">

        {/* Screens */}
        {currentScreen === 'welcome' && <WelcomeScreen navigate={navigate} user={user} setUser={setUser} />}
        {currentScreen === 'otp' && <OTPScreen navigate={navigate} user={user} />}
        {currentScreen === 'profile' && <ProfileSetupScreen navigate={navigate} user={user} setUser={setUser} />}
        {currentScreen === 'location' && <LocationScreen navigate={navigate} user={user} setUser={setUser} />}
        {currentScreen === 'home' && <HomeScreen navigate={navigate} user={user} setSelectedCategory={setSelectedCategory} cart={cart} updateCart={updateCart} />}
        {currentScreen === 'category' && <CategoryScreen navigate={navigate} category={selectedCategory} cart={cart} updateCart={updateCart} />}
        {currentScreen === 'cart' && <CartScreen navigate={navigate} cart={cart} updateCart={updateCart} clearCart={clearCart} setOrders={setOrders} />}
        {currentScreen === 'orders' && <OrdersScreen navigate={navigate} orders={orders} />}
        {currentScreen === 'profile-settings' && <ProfileSettingsScreen navigate={navigate} user={user} setUser={setUser} />}

        {/* Global Bottom Navigation (Only on main tabs) */}
        {['home', 'orders', 'profile-settings'].includes(currentScreen) && (
          <BottomNav currentScreen={currentScreen} navigate={navigate} cartCount={cart.reduce((a,c) => a + c.quantity, 0)} />
        )}
      </div>
    </div>
  );
}

// --- SCREEN COMPONENTS ---

function WelcomeScreen({ navigate, user, setUser }) {
  const [phone, setPhone] = useState(user.phone || '');
  const isValid = phone.replace(/\D/g, '').length === 10;

  const handleContinue = () => {
    if (isValid) {
      setUser({ ...user, phone });
      navigate('otp');
    }
  };

  return (
    <div className="flex flex-col items-center px-6 pt-16 pb-8 h-full bg-[#FFFBF7]">
      <div className="flex items-center space-x-2 mb-10">
        <HardHat className="w-10 h-10 text-orange-500" />
        <h1 className="text-4xl font-black tracking-tight text-gray-900">Dihadi</h1>
      </div>

      <div className="w-full mb-12 text-center">
        <h2 className="text-2xl font-bold mb-3">Find verified labor instantly</h2>
        <p className="text-gray-500 leading-relaxed">Connect with trusted professionals in your area. Quick, reliable, and hassle-free.</p>
      </div>

      <div className="w-full space-y-2 mb-6">
        <label className="text-sm font-semibold text-gray-700">Enter your phone number</label>
        <div className="flex items-center border-2 border-gray-200 rounded-xl px-4 py-3 bg-white focus-within:border-orange-500 transition-colors">
          <span className="text-xl mr-2">🇮🇳</span>
          <span className="font-semibold border-r border-gray-300 pr-3 mr-3 text-gray-800">+91</span>
          <input
            type="tel"
            maxLength={10}
            className="flex-1 outline-none text-lg font-medium placeholder-gray-400 bg-transparent"
            placeholder="10-digit mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
            autoFocus
          />
        </div>
      </div>

      <button
        onClick={handleContinue}
        disabled={!isValid}
        className={`w-full py-4 rounded-xl text-lg font-bold transition-all shadow-sm
          ${isValid ? 'bg-orange-500 text-white shadow-orange-500/30 hover:bg-orange-600' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
      >
        Get OTP
      </button>

      <p className="mt-6 text-xs text-center text-gray-500">
        By continuing, you agree to our <span className="text-orange-500 font-semibold">Terms of Service</span> and <span className="text-orange-500 font-semibold">Privacy Policy</span>
      </p>

      <div className="mt-auto pt-10">
        <p className="text-sm text-gray-600">
          <span className="text-yellow-600 font-medium">⚡ Last worker got hired</span> 2 minutes ago in Pilani
        </p>
      </div>
    </div>
  );
}

function OTPScreen({ navigate, user }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const inputRefs = useRef([]);

  useEffect(() => {
    const int = setInterval(() => {
      setTimer(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(int);
  }, []);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value !== '' && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const isComplete = otp.every(d => d !== '');

  const verifyOTP = () => {
    if (isComplete) {
      // Simulate checking if user exists
      setTimeout(() => navigate('profile'), 400);
    }
  };

  return (
    <div className="flex flex-col px-6 pt-12 pb-8 h-full bg-[#FFFBF7]">
      <button onClick={() => navigate('welcome')} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 mb-8">
        <ArrowLeft className="w-5 h-5 text-gray-700" />
      </button>

      <h1 className="text-3xl font-bold mb-2">Verify your number</h1>
      <p className="text-gray-500 mb-8 flex items-center">
        Enter the 6-digit OTP sent to <br/>
        <span className="font-bold text-gray-800 ml-1">+91 {user.phone}</span>
        <button onClick={() => navigate('welcome')} className="ml-3 text-sm text-orange-500 font-medium px-2 py-1 bg-orange-50 rounded-md">Edit Number</button>
      </p>

      <div className="flex justify-between mb-8">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={el => inputRefs.current[index] = el}
            type="tel"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className="w-12 h-14 text-center text-2xl font-bold border-2 border-orange-200 rounded-xl bg-orange-50/30 focus:bg-white focus:border-orange-500 outline-none transition-all"
          />
        ))}
      </div>

      <div className="text-center mb-8">
        {timer > 0 ? (
          <p className="text-gray-500">Resend code in <span className="font-medium text-orange-500">00:{timer.toString().padStart(2, '0')}</span></p>
        ) : (
          <p className="text-gray-500">Didn't receive the code? <button onClick={() => setTimer(30)} className="font-bold text-orange-500">Resend SMS</button></p>
        )}
      </div>

      <button
        onClick={verifyOTP}
        disabled={!isComplete}
        className={`w-full py-4 rounded-xl text-lg font-bold transition-all shadow-sm
          ${isComplete ? 'bg-orange-500 text-white shadow-orange-500/30 hover:bg-orange-600' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
      >
        Verify & Continue
      </button>

      <div className="mt-auto flex flex-col items-center text-center">
        <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center mb-2">
          <Lock className="w-5 h-5 text-orange-700" />
        </div>
        <p className="font-semibold text-gray-800 text-sm tracking-widest uppercase">Secure Verification</p>
        <p className="text-xs text-gray-400 mt-1">Your connection is encrypted</p>
      </div>
    </div>
  );
}

function ProfileSetupScreen({ navigate, user, setUser }) {
  const [firstName, setFirstName] = useState(user.firstName || '');
  const [lastName, setLastName] = useState(user.lastName || '');

  const handleContinue = () => {
    setUser({ ...user, firstName, lastName });
    navigate('location');
  };

  return (
    <div className="flex flex-col px-6 pt-12 pb-8 h-full bg-white">
      <h1 className="text-3xl font-bold mb-2">Let's get to know you</h1>
      <p className="text-gray-500 mb-10">How should workers address you?</p>

      <div className="space-y-5">
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1 block">First Name</label>
          <input
            type="text"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 outline-none font-medium"
            placeholder="e.g. Rahul"
            autoFocus
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1 block">Last Name</label>
          <input
            type="text"
            value={lastName}
            onChange={e => setLastName(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 outline-none font-medium"
            placeholder="e.g. Sharma"
          />
        </div>
      </div>

      <div className="mt-auto">
        <button
          onClick={handleContinue}
          disabled={!firstName}
          className={`w-full py-4 rounded-xl text-lg font-bold transition-all shadow-sm
            ${firstName ? 'bg-orange-500 text-white shadow-orange-500/30' : 'bg-gray-200 text-gray-400'}`}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

function LocationScreen({ navigate, user, setUser }) {
  const [loading, setLoading] = useState(false);

  const fetchLocation = () => {
    setLoading(true);
    // Simulate API fetch delay
    setTimeout(() => {
      setUser({ ...user, location: 'Pilani, Rajasthan' });
      setLoading(false);
      navigate('home');
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 h-full bg-white text-center">

      {!loading ? (
        <>
          <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center mb-8">
            <MapPin className="w-16 h-16 text-blue-500" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Let's find workers near you</h1>
          <p className="text-gray-500 mb-10 text-lg">We need your location to find the best workers near your site.</p>

          <button
            onClick={fetchLocation}
            className="w-full py-4 rounded-xl text-lg font-bold bg-orange-500 text-white shadow-lg shadow-orange-500/30 mb-4"
          >
            Enable Device Location
          </button>
          <button onClick={() => { setUser({...user, location: 'Pilani, Rajasthan'}); navigate('home'); }} className="text-gray-500 font-medium py-2">
            Enter manually later
          </button>
        </>
      ) : (
        <div className="flex flex-col items-center">
          <div className="animate-spin w-16 h-16 border-4 border-orange-200 border-t-orange-500 rounded-full mb-6"></div>
          <h2 className="text-xl font-bold text-gray-800">Detecting your location...</h2>
        </div>
      )}
    </div>
  );
}

function HomeScreen({ navigate, user, setSelectedCategory, cart, updateCart }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    navigate('category');
  };

  const handleQuickAdd = (item) => {
    updateCart({ id: item.id, name: item.term, categoryId: item.category }, 1);
    setSearchQuery('');
    setIsSearching(false);
  };

  return (
    <div className="flex flex-col h-full bg-white pb-20">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100 bg-white sticky top-0 z-10">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center mr-3">
            <MapPin className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Current Location</p>
            <div className="flex items-center">
              <span className="font-bold text-gray-800">{user.location || 'Pilani, Rajasthan'}</span>
              <ChevronDown className="w-4 h-4 ml-1 text-gray-500" />
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="w-11 h-11 rounded-full border-2 border-orange-500 flex items-center justify-center bg-gray-50 text-gray-700 font-bold text-lg">
            {user.firstName ? user.firstName[0] : 'U'}
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
        </div>
      </div>

      <div className="px-5 pt-6 pb-2">
        <h1 className="text-4xl font-black text-gray-900 leading-[1.1] mb-6">
          Find skilled labor for <span className="text-orange-500">your site today.</span>
        </h1>

        {/* Search Bar */}
        <div className="relative z-20">
          <div className={`flex items-center border-2 ${isSearching ? 'border-orange-500' : 'border-gray-200'} rounded-2xl px-4 py-3 bg-white transition-colors shadow-sm`}>
            <Search className="w-5 h-5 text-gray-400 mr-3" />
            <input
              type="text"
              placeholder="Search for Mason, Plumber....."
              className="flex-1 outline-none font-medium text-gray-700"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearching(true)}
              onBlur={() => setTimeout(() => setIsSearching(false), 200)}
            />
          </div>

          {/* Search Dropdown */}
          {isSearching && searchQuery && (
            <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
              {SEARCH_SUGGESTIONS.filter(s => s.term.toLowerCase().includes(searchQuery.toLowerCase())).map((suggestion, idx) => (
                <div key={idx} className="flex justify-between items-center px-4 py-3 hover:bg-gray-50 border-b border-gray-50 last:border-0">
                  <span className="font-medium text-gray-800">{suggestion.term}</span>
                  <button
                    onMouseDown={(e) => { e.preventDefault(); handleQuickAdd(suggestion); }}
                    className="text-xs font-bold bg-green-50 text-green-600 px-3 py-1.5 rounded-lg flex items-center"
                  >
                    <Plus className="w-3 h-3 mr-1" /> ADD
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 8-Grid Services */}
      <div className="grid grid-cols-4 gap-y-6 gap-x-2 px-5 py-6 relative z-0">
        {CATEGORIES.map(cat => {
          const Icon = cat.icon;
          return (
            <div key={cat.id} onClick={() => handleCategoryClick(cat)} className="flex flex-col items-center cursor-pointer group">
              <div className={`w-16 h-16 rounded-[1.25rem] ${cat.bg} flex items-center justify-center mb-2 shadow-lg ${cat.shadow} border border-white group-hover:scale-105 transition-all duration-200`}>
                <Icon className={`w-7 h-7 ${cat.color}`} strokeWidth={2.5} />
              </div>
              <span className="text-xs font-semibold text-gray-700">{cat.name}</span>
            </div>
          )
        })}
      </div>

      {/* Testimonials */}
      <div className="px-5 py-6 bg-gray-50 mt-4 rounded-t-3xl border-t border-gray-200 flex-1">
        <h3 className="font-bold text-gray-800 mb-4 px-1">Trusted by Professionals</h3>
        <div className="space-y-4">
          {TESTIMONIALS.map(t => (
            <div key={t.id} className="bg-white p-4 rounded-2xl shadow-sm border border-orange-100/50">
              <div className="flex mb-3 items-start">
                <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center shrink-0 mr-3">
                  <Star className="w-5 h-5 text-orange-500 fill-orange-500" />
                </div>
                <p className="text-gray-700 font-medium text-sm leading-snug">"{t.text}"</p>
              </div>
              <div className="flex items-center justify-end">
                <div className="text-right">
                  <p className="text-xs font-bold text-gray-900">{t.name}</p>
                  <p className="text-[10px] font-bold text-orange-500 uppercase">{t.type}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CategoryScreen({ navigate, category, cart, updateCart }) {
  useEffect(() => {
    if (!category) {
      navigate('home');
    }
  }, [category, navigate]);

  if (!category) {
    return null;
  }

  const subskills = SUBSKILLS[category.id] || [];
  const Icon = category.icon;

  const totalInCart = cart.filter(item => item.categoryId === category.id).reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex flex-col h-full bg-white pb-24">
      {/* Header */}
      <div className="flex items-center px-4 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
        <button onClick={() => navigate('home')} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <div className="flex flex-col ml-3">
          <h2 className="text-xl font-bold flex items-center">
            {category.name} <Icon className={`w-5 h-5 ml-2 ${category.color}`} />
          </h2>
          <p className="text-xs text-gray-500">Select specific task type</p>
        </div>
      </div>

      {/* List */}
      <div className="px-4 py-2 flex-1 overflow-y-auto">
        {subskills.map(sub => {
          const cartItem = cart.find(i => i.id === sub.id);
          const qty = cartItem ? cartItem.quantity : 0;

          return (
            <div key={sub.id} className="flex justify-between items-center py-5 border-b border-gray-100 last:border-0">
              <div className="flex-1 pr-4">
                <h3 className="font-bold text-gray-800 text-[15px]">{sub.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{sub.desc}</p>
              </div>

              <div className="shrink-0">
                {qty === 0 ? (
                  <button
                    onClick={() => updateCart({ id: sub.id, categoryId: category.id, name: sub.name, desc: sub.desc }, 1)}
                    className="border border-orange-500 text-orange-600 font-bold px-6 py-2 rounded-lg bg-orange-50 hover:bg-orange-100 transition-colors"
                  >
                    ADD
                  </button>
                ) : (
                  <div className="flex items-center bg-orange-50 border border-orange-500 rounded-lg overflow-hidden">
                    <button onClick={() => updateCart(cartItem, qty - 1)} className="px-3 py-2 text-orange-600 hover:bg-orange-100">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-orange-600 w-6 text-center">{qty}</span>
                    <button onClick={() => updateCart(cartItem, qty + 1)} className="px-3 py-2 text-orange-600 hover:bg-orange-100">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Other option */}
        <div className="py-5 border-t border-gray-100 mt-2">
           <h3 className="font-bold text-gray-800 text-[15px]">Other {category.name} Work</h3>
           <p className="text-sm text-gray-500 mt-1 mb-3">Don't see your requirement? Specify below.</p>
           <button className="text-sm font-bold text-orange-500 border border-dashed border-orange-500 rounded-lg w-full py-3 bg-orange-50/50">
             + Describe Custom Task
           </button>
        </div>
      </div>

      {/* Floating Proceed Bar */}
      {totalInCart > 0 && (
        <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-200 p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.08)] z-20 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase">Selected</p>
              <p className="text-lg font-black text-gray-900">{cart.reduce((a, c) => a + c.quantity, 0)} Workers</p>
            </div>
            <button
              onClick={() => navigate('cart')}
              className="bg-orange-500 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-orange-500/30 flex items-center"
            >
              Proceed <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function CartScreen({ navigate, cart, updateCart, clearCart, setOrders }) {
  const [agreed, setAgreed] = useState(true); // Pre-checked for the sample
  const [checkboxError, setCheckboxError] = useState(false);
  const [wages, setWages] = useState({ 'm1': '650', 'p1': '550' }); // Pre-filled wages for sample view
  const [wageErrors, setWageErrors] = useState({});

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-6 text-center">
        <ShoppingBag className="w-16 h-16 text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any workers yet.</p>
        <button onClick={() => navigate('home')} className="bg-orange-500 text-white font-bold py-3 px-8 rounded-xl">Go Home</button>
      </div>
    );
  }

  const MIN_WAGE = 500; // Simulated minimum wage for locality

  const handleWageChange = (id, val) => {
    setWages({ ...wages, [id]: val });
    if (val !== '' && parseInt(val) < MIN_WAGE) {
      setWageErrors({ ...wageErrors, [id]: `Minimum wage for this locality is ₹${MIN_WAGE}` });
    } else {
      const newErrors = { ...wageErrors };
      delete newErrors[id];
      setWageErrors(newErrors);
    }
  };

  const platformFee = 150;
  const taxes = Math.round(platformFee * 0.18);
  const totalAmount = platformFee + taxes;

  const handleCheckout = () => {
    if (!agreed) {
      setCheckboxError(true);
      setTimeout(() => setCheckboxError(false), 1000); // Reset error state after 1s
      return;
    }

    // Check if any wages are invalid
    if (Object.keys(wageErrors).length > 0) {
      return;
    }

    // Simulate booking creation
    const newOrder = {
      id: `DIH-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: '09:00 AM - 06:00 PM',
      status: 'waiting',
      location: 'Plot 42, Phase 1 Ind. Area, Pilani',
      items: [...cart],
      totalPlatformFee: totalAmount
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    navigate('orders');
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-40">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center">
           <button onClick={() => navigate('category')} className="w-8 h-8 rounded-full flex items-center justify-center mr-3 bg-gray-50">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h2 className="text-xl font-bold">Review Your Booking</h2>
        </div>
      </div>

      {/* Trust Banner */}
      <div className="bg-emerald-50 px-4 py-2.5 flex items-center border-b border-emerald-100">
        <Lock className="w-4 h-4 text-emerald-600 mr-2" />
        <span className="text-xs font-semibold text-emerald-800">100% Secure. Booking confirmed on fee payment.</span>
      </div>

      <div className="p-4 space-y-4">
        {/* Site Card */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 relative">
          <div className="absolute top-4 right-4 text-orange-500 text-sm font-bold cursor-pointer bg-orange-50 px-3 py-1 rounded-md">Edit</div>
          <h3 className="font-bold text-gray-900 mb-3 border-b border-gray-50 pb-2 flex items-center">
            <MapPin className="w-4 h-4 mr-2 text-gray-400" /> Site & Schedule
          </h3>
          <p className="text-sm font-semibold text-gray-800 flex items-center"><Clock className="w-3.5 h-3.5 mr-1.5 text-gray-400"/> Tomorrow, 09:00 AM - 06:00 PM</p>
          <p className="text-sm text-gray-500 mt-2 flex items-start"><MapPin className="w-3.5 h-3.5 mr-1.5 mt-0.5 text-gray-400 shrink-0"/> Plot 42, Phase 1 Ind. Area, Pilani</p>
        </div>

        {/* Worker Summary */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-3 border-b border-gray-50 pb-2 flex items-center">
            <Users className="w-4 h-4 mr-2 text-gray-400" /> Order Summary
          </h3>

          <div className="space-y-6 mt-4">
            {cart.map(item => (
              <div key={item.id} className="relative">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold text-gray-800">{item.quantity}x {item.name}</p>
                    <p className="text-xs text-gray-500">{item.categoryId.toUpperCase()}</p>
                  </div>
                  <button onClick={() => updateCart(item, 0)} className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-3 bg-orange-50/30 p-3 rounded-xl border border-orange-100">
                  <label className="text-xs font-bold text-gray-700 block mb-2">How much will you pay per worker?</label>
                  <div className="flex items-center">
                    <span className="text-lg font-bold text-gray-500 mr-2">₹</span>
                    <input
                      type="number"
                      placeholder={`e.g. ${MIN_WAGE}`}
                      className={`flex-1 bg-white border ${wageErrors[item.id] ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-orange-500'} rounded-lg px-3 py-2 outline-none font-semibold transition-colors`}
                      value={wages[item.id] || ''}
                      onChange={(e) => handleWageChange(item.id, e.target.value)}
                    />
                  </div>
                  {wageErrors[item.id] && (
                    <p className="text-xs text-red-500 font-medium mt-1.5 flex items-center">
                      <AlertCircle className="w-3 h-3 mr-1" /> {wageErrors[item.id]}
                    </p>
                  )}
                  <div className="mt-2.5 bg-yellow-50 text-[10px] text-yellow-800 p-2 rounded border border-yellow-100 flex items-start">
                    <AlertCircle className="w-3 h-3 mr-1.5 shrink-0 text-yellow-600 mt-0.5" />
                    <p><strong>⚠️ Please Note:</strong> You will pay this ₹{wages[item.id] || 'X'} directly to the worker in cash/UPI immediately after the work is completed.</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bill Details */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-3">Bill Details</h3>
          <div className="space-y-2 text-sm text-gray-600 border-b border-gray-100 pb-3">
            <div className="flex justify-between"><span>Platform/Convenience Fee</span><span>₹{platformFee}</span></div>
            <div className="flex justify-between"><span>Taxes (GST 18%)</span><span>₹{taxes}</span></div>
          </div>
          <div className="flex justify-between font-black text-gray-900 mt-3 text-lg">
            <span>Amount to Pay Now</span><span>₹{totalAmount}</span>
          </div>
        </div>

        <p className="text-[10px] text-gray-400 text-center px-4">
          Free cancellation up to 12 hours before the shift. Read our full cancellation policy.
        </p>
      </div>

      {/* Checkout Bar */}
      <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-200 p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.08)] z-20">
        <label className={`flex items-start mb-4 cursor-pointer p-3 rounded-xl border transition-all ${checkboxError ? 'bg-red-50 border-red-300' : 'bg-gray-50 border-gray-200'}`}>
          <input
            type="checkbox"
            className="mt-1 w-4 h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              if (e.target.checked) setCheckboxError(false);
            }}
          />
          <span className={`ml-3 text-[10px] leading-tight ${checkboxError ? 'text-red-700 font-medium' : 'text-gray-600'}`}>
            ☑️ I agree that no worker shall be harmed or exploited on site. I acknowledge that Dihadi is solely a connecting platform and is not liable for the execution of the work.
          </span>
        </label>

        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs font-bold text-gray-500">Total <ChevronDown className="inline w-3 h-3 rotate-180" /></p>
            <p className="text-xl font-black text-gray-900">₹{totalAmount}</p>
          </div>
          <button
            onClick={handleCheckout}
            className={`font-bold py-3 px-6 rounded-xl flex items-center shadow-lg transition-all ${agreed ? 'bg-orange-500 text-white shadow-orange-500/30' : 'bg-gray-200 text-gray-400'}`}
          >
            Proceed to Pay <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
}

function OrdersScreen({ navigate, orders }) {
  const [tab, setTab] = useState('active'); // active, past
  const [callModal, setCallModal] = useState(false);

  const activeOrders = orders.filter(o => ['waiting', 'assigned', 'check-in', 'active'].includes(o.status));
  const pastOrders = orders.filter(o => ['completed', 'cancelled'].includes(o.status));
  const displayOrders = tab === 'active' ? activeOrders : pastOrders;

  const handleCall = () => {
    setCallModal(true);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-24 relative">
      {/* Header Tabs */}
      <div className="bg-white pt-6 pb-0 px-5 sticky top-0 z-10 shadow-sm border-b border-gray-100">
        <h1 className="text-2xl font-black text-gray-900 mb-6">My Orders</h1>
        <div className="flex space-x-6">
          <button
            onClick={() => setTab('active')}
            className={`pb-3 font-bold text-sm border-b-2 transition-colors ${tab === 'active' ? 'border-orange-500 text-orange-500' : 'border-transparent text-gray-500'}`}
          >
            Active ({activeOrders.length})
          </button>
          <button
            onClick={() => setTab('past')}
            className={`pb-3 font-bold text-sm border-b-2 transition-colors ${tab === 'past' ? 'border-orange-500 text-orange-500' : 'border-transparent text-gray-500'}`}
          >
            Past History
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4 overflow-y-auto">
        {displayOrders.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <ClipboardList className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="font-medium">No {tab} orders found.</p>
          </div>
        ) : (
          displayOrders.map(order => {
            return (
              <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
                {/* Card Header */}
                <div className="flex justify-between items-start mb-4 border-b border-gray-50 pb-3">
                  <div>
                    <p className="text-xs font-bold text-gray-400 mb-1">{order.id} • {order.date}</p>
                    <p className="text-sm font-semibold text-gray-800 flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-gray-400 shrink-0"/> {order.location}
                    </p>
                  </div>
                </div>

                {/* Status Badges & Dynamic Content for Active */}
                {tab === 'active' && (
                  <div className="mb-4">
                    {order.status === 'waiting' && (
                      <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
                        <div className="flex items-center mb-2">
                          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse mr-2"></span>
                          <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">Confirmed - Assigning Workers</span>
                        </div>
                        <p className="text-xs text-blue-600/80 font-medium">Your workers are confirmed. Worker details will be revealed 12 hours before your scheduled shift to ensure privacy.</p>
                      </div>
                    )}

                    {order.status === 'assigned' && (
                      <div className="bg-orange-50 border border-orange-100 rounded-xl p-3">
                        <div className="flex items-center mb-3">
                          <CheckCircle2 className="w-4 h-4 text-orange-500 mr-1.5" />
                          <span className="text-xs font-bold text-orange-700 uppercase tracking-wide">Workers Assigned</span>
                        </div>
                        <div className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm border border-orange-100">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                              <User className="w-5 h-5 text-gray-500" />
                            </div>
                            <div>
                              <p className="font-bold text-gray-900 text-sm">{order.worker?.name}</p>
                              <p className="text-xs text-gray-500">{order.worker?.trade}</p>
                            </div>
                          </div>
                          <button onClick={handleCall} className="w-9 h-9 bg-green-100 text-green-600 rounded-full flex items-center justify-center hover:bg-green-200 transition-colors">
                            <Phone className="w-4 h-4 fill-current" />
                          </button>
                        </div>
                      </div>
                    )}

                    {order.status === 'check-in' && (
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                        <div className="flex items-center justify-center mb-3">
                          <span className="text-xs font-bold text-emerald-700 uppercase tracking-wide bg-emerald-100 px-3 py-1 rounded-full">Shift Starting Soon</span>
                        </div>
                        <div className="text-center bg-white p-4 rounded-lg shadow-sm border border-emerald-100 mb-3">
                           <p className="text-xs text-gray-500 font-medium mb-1">Share this PIN with {order.worker?.name}</p>
                           <p className="text-3xl font-black tracking-[0.25em] text-gray-900">{order.pin}</p>
                        </div>
                        <div className="flex space-x-2">
                           <button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-lg text-xs shadow-sm flex items-center justify-center transition-colors">
                             <CheckCircle2 className="w-4 h-4 mr-1.5" /> Mark Present
                           </button>
                           <button className="flex-1 bg-white border border-red-200 text-red-500 font-bold py-2.5 rounded-lg text-xs shadow-sm hover:bg-red-50 transition-colors">
                             Not Arrived
                           </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Job Details List */}
                <div className="space-y-2 mb-2 bg-gray-50 p-3 rounded-lg border border-gray-100">
                  {order.items.map((item, idx) => (
                    <p key={idx} className="text-sm font-medium text-gray-700 flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mr-2 shrink-0"></span>
                      {item.quantity}x {item.name} <span className="text-xs text-gray-400 ml-auto">{order.time}</span>
                    </p>
                  ))}
                </div>

                {/* Past Order Footer */}
                {tab === 'past' && order.status === 'completed' && (
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">COMPLETED</span>
                      <span className="text-sm font-bold text-gray-800">Paid: ₹{order.wagesPaid + order.totalPlatformFee}</span>
                    </div>
                    {/* Rating UI Trigger */}
                    <button className="w-full bg-amber-50 border border-amber-200 text-amber-700 font-bold py-2 rounded-lg text-xs flex items-center justify-center">
                      <Star className="w-4 h-4 mr-1.5 fill-amber-500 text-amber-500" /> Rate {order.worker?.name || 'Worker'}
                    </button>
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>

      {/* Call Confirmation Modal */}
      {callModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Phone className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="text-lg font-bold text-center text-gray-900 mb-2">Secure Call</h3>
            <p className="text-sm text-gray-500 text-center mb-6">
              To ensure safety and resolve any future disputes, this call will be recorded. Do you wish to proceed?
            </p>
            <div className="flex space-x-3">
              <button onClick={() => setCallModal(false)} className="flex-1 py-3 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200">
                Cancel
              </button>
              <button onClick={() => setCallModal(false)} className="flex-1 py-3 rounded-xl font-bold text-white bg-green-500 hover:bg-green-600">
                Call Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProfileSettingsScreen({ navigate, user, setUser }) {
  const [lang, setLang] = useState('English');
  const [waAlerts, setWaAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-orange-500 pt-10 pb-16 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-xl"></div>
        <div className="flex items-center space-x-4 relative z-10">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-orange-500 font-black text-2xl shadow-lg border-4 border-orange-400">
            {user.firstName ? user.firstName[0] : 'U'}
          </div>
          <div className="text-white">
            <h1 className="text-2xl font-bold flex items-center">{user.firstName || 'User'} {user.lastName} <button className="ml-2 bg-white/20 p-1 rounded"><Settings className="w-3 h-3" /></button></h1>
            <p className="text-orange-100 font-medium">+91 {user.phone || '9999999999'}</p>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-8 space-y-5 relative z-20 overflow-y-auto pb-4">
        {/* Group 1: Utilities */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <button onClick={() => navigate('orders')} className="w-full flex items-center justify-between p-4 hover:bg-gray-50 border-b border-gray-50">
            <div className="flex items-center text-gray-800 font-semibold text-sm">
              <ClipboardList className="w-5 h-5 mr-3 text-orange-500" /> My Orders & History
            </div>
            <ArrowLeft className="w-4 h-4 rotate-180 text-gray-400" />
          </button>
          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 border-b border-gray-50">
            <div className="flex items-center text-gray-800 font-semibold text-sm">
              <FileText className="w-5 h-5 mr-3 text-emerald-500" /> Payments & Invoices
            </div>
            <ArrowLeft className="w-4 h-4 rotate-180 text-gray-400" />
          </button>
          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50">
            <div className="flex items-center text-gray-800 font-semibold text-sm">
              <Star className="w-5 h-5 mr-3 text-amber-400 fill-amber-400" /> My Ratings & Preferred Squad
            </div>
            <ArrowLeft className="w-4 h-4 rotate-180 text-gray-400" />
          </button>
        </div>

        {/* Group 2: Settings */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center"><Settings className="w-3.5 h-3.5 mr-1" /> App Settings</h3>

          <div className="flex items-center justify-between py-3 border-b border-gray-50 mb-1 cursor-pointer">
            <div>
              <p className="font-semibold text-gray-800 text-sm">Change Language</p>
              <p className="text-xs text-gray-500">{lang} (Default)</p>
            </div>
            <Globe className="w-5 h-5 text-gray-400" />
          </div>

          <div className="py-2">
            <h4 className="text-xs font-bold text-gray-800 mb-3 mt-2 flex items-center"><Bell className="w-3.5 h-3.5 mr-1"/> Notifications</h4>

            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-gray-800 text-sm">WhatsApp Alerts</p>
                <p className="text-[10px] text-gray-500">Booking updates and OTPs</p>
              </div>
              <button onClick={() => setWaAlerts(!waAlerts)} className={`w-11 h-6 rounded-full relative transition-colors ${waAlerts ? 'bg-green-500' : 'bg-gray-200'}`}>
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform shadow-sm ${waAlerts ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-gray-800 text-sm">Push Notifications</p>
                <p className="text-[10px] text-gray-500">Real-time updates on screen</p>
              </div>
              <button onClick={() => setPushAlerts(!pushAlerts)} className={`w-11 h-6 rounded-full relative transition-colors ${pushAlerts ? 'bg-orange-500' : 'bg-gray-200'}`}>
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform shadow-sm ${pushAlerts ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-gray-800 text-sm">SMS Alerts</p>
                <p className="text-[10px] text-gray-500">Standard text messages</p>
              </div>
              <button onClick={() => setSmsAlerts(!smsAlerts)} className={`w-11 h-6 rounded-full relative transition-colors ${smsAlerts ? 'bg-orange-500' : 'bg-gray-200'}`}>
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform shadow-sm ${smsAlerts ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* Group 3: Support */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-4">
           <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center"><Info className="w-3.5 h-3.5 mr-1" /> Support Center</h3>

           <div className="grid grid-cols-2 gap-3 mb-4">
              <button className="bg-gray-50 border border-gray-200 rounded-xl p-3 flex flex-col items-center justify-center hover:bg-gray-100 transition-colors">
                <Phone className="w-6 h-6 text-blue-500 mb-2" />
                <span className="text-xs font-bold text-gray-700">Call Helpline</span>
              </button>
              <button className="bg-[#E8F8EE] border border-[#C3E8D1] rounded-xl p-3 flex flex-col items-center justify-center hover:bg-[#D4F1E0] transition-colors">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mb-2">
                  <Phone className="w-3 h-3 text-white fill-white" />
                </div>
                <span className="text-xs font-bold text-green-800">Chat Support</span>
              </button>
           </div>

           <button className="w-full text-left py-3 border-t border-gray-100 font-semibold text-sm text-gray-700 flex justify-between items-center hover:bg-gray-50">
             FAQs & App Guide <ArrowLeft className="w-4 h-4 rotate-180 text-gray-400" />
           </button>
        </div>

        {/* Group 4: Legal & Logout */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2">
          <button className="w-full text-left py-3 px-3 font-medium text-sm text-gray-600 flex justify-between items-center hover:bg-gray-50 border-b border-gray-50">
            <span className="flex items-center"><Shield className="w-4 h-4 mr-2 text-gray-400" /> Privacy Policy</span>
            <ArrowLeft className="w-3 h-3 rotate-180 text-gray-300" />
          </button>
          <button className="w-full text-left py-3 px-3 font-medium text-sm text-gray-600 flex justify-between items-center hover:bg-gray-50 border-b border-gray-50">
            <span className="flex items-center"><FileText className="w-4 h-4 mr-2 text-gray-400" /> Terms & Conditions</span>
            <ArrowLeft className="w-3 h-3 rotate-180 text-gray-300" />
          </button>
          <button className="w-full text-left py-3 px-3 font-medium text-sm text-gray-600 flex justify-between items-center hover:bg-gray-50 border-b border-gray-50">
            <span className="flex items-center"><Info className="w-4 h-4 mr-2 text-gray-400" /> About Dihadi</span>
            <ArrowLeft className="w-3 h-3 rotate-180 text-gray-300" />
          </button>
          <button onClick={() => navigate('welcome')} className="w-full text-left py-3 px-3 font-bold text-sm text-red-500 flex items-center hover:bg-red-50 transition-colors">
            <LogOut className="w-4 h-4 mr-2" /> Log Out
          </button>
        </div>

        <div className="text-center pb-4">
          <button className="text-xs text-gray-400 font-medium hover:text-red-400 transition-colors">Delete Profile</button>
        </div>
      </div>
    </div>
  );
}

// --- SHARED COMPONENTS ---

function BottomNav({ currentScreen, navigate, cartCount }) {
  return (
    <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-50 pb-safe">
      <button
        onClick={() => navigate('home')}
        className={`flex flex-col items-center p-2 transition-colors ${currentScreen === 'home' || currentScreen === 'category' ? 'text-orange-500' : 'text-gray-400 hover:text-gray-600'}`}
      >
        <Home className={`w-6 h-6 mb-1 ${currentScreen === 'home' ? 'fill-orange-100' : ''}`} />
        <span className="text-[10px] font-bold">Home</span>
      </button>

      <button
        onClick={() => navigate('orders')}
        className={`flex flex-col items-center p-2 transition-colors relative ${currentScreen === 'orders' ? 'text-orange-500' : 'text-gray-400 hover:text-gray-600'}`}
      >
        <ClipboardList className={`w-6 h-6 mb-1 ${currentScreen === 'orders' ? 'fill-orange-100' : ''}`} />
        <span className="text-[10px] font-bold">Orders</span>
        {/* Mock Live Order Dot */}
        <span className="absolute top-2 right-3 w-2 h-2 bg-green-500 rounded-full border border-white"></span>
      </button>

      <button
        onClick={() => navigate('cart')}
        className={`flex flex-col items-center p-2 transition-colors relative ${currentScreen === 'cart' ? 'text-orange-500' : 'text-gray-400 hover:text-gray-600'}`}
      >
        <ShoppingBag className={`w-6 h-6 mb-1 ${currentScreen === 'cart' ? 'fill-orange-100' : ''}`} />
        <span className="text-[10px] font-bold">Cart</span>
        {cartCount > 0 && (
          <span className="absolute top-1 right-2 w-4 h-4 bg-red-500 text-white text-[9px] font-bold flex items-center justify-center rounded-full shadow-sm">
            {cartCount}
          </span>
        )}
      </button>

      <button
        onClick={() => navigate('profile-settings')}
        className={`flex flex-col items-center p-2 transition-colors ${currentScreen === 'profile-settings' ? 'text-orange-500' : 'text-gray-400 hover:text-gray-600'}`}
      >
        <User className={`w-6 h-6 mb-1 ${currentScreen === 'profile-settings' ? 'fill-orange-100' : ''}`} />
        <span className="text-[10px] font-bold">Profile</span>
      </button>
    </div>
  );
}
