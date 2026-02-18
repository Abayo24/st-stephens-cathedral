import React, { useState, useEffect } from 'react';
import {
  Menu, X, MapPin, Phone, Mail, Facebook, Youtube,
  Clock, Heart, Users, Calendar, ChevronDown, Check,
  Copy, ExternalLink, Shield, BookOpen, Music, Accessibility,
  Gem, Info // Using Gem as a visual proxy for 'Sacred/Chalice' if needed, or simple styling
} from 'lucide-react';

// --- DATA CONFIGURATION (SCALABLE DATA SOURCE) ---

const CHURCH_DATA = {
  name: "ACK St. Stephen’s Cathedral Kisumu",
  shortName: "St. Stephen's Cathedral",
  paybill: "827450",
  contact: {
    phone: "254-115-162-026",
    email: "ststephenscathedral1@gmail.com",
    address: "P.O. Box 43 – 40100, Kisumu",
    location: "Kisumu, Kenya (Block 8/272)"
  },
  socials: {
    facebook: "https://www.facebook.com/ststephenscathedralksm/about",
    youtube: "#"
  },
  colors: {
    primary: "bg-blue-900", // Cathedral Blue
    secondary: "bg-red-700", // Anglican Red
    accent: "text-yellow-500" // Gold
  }
};

const BANK_ACCOUNTS = [
  {
    id: 1,
    title: "Tithes & Offerings",
    bank: "NCBA",
    branch: "One Kentons Square",
    accountName: "St. Stephens Cathedral - Central",
    accountNumber: "9808620016",
    paybillAccount: "Tithe",
    purpose: "General tithes and Sunday offerings."
  },
  {
    id: 2,
    title: "Bookshop Ministry",
    bank: "NCBA",
    branch: "One Kentons Square",
    accountName: "ACK DMS St Stephens Cathedral Bookshop",
    accountNumber: "9808620021",
    paybillAccount: "Bookshop",
    purpose: "Support for the literature and resource ministry."
  },
  {
    id: 3,
    title: "Cathedral Development",
    bank: "Stanbic Bank",
    branch: "Kisumu",
    accountName: "St Stephen’s Cathedral Development",
    accountNumber: "0100012658219",
    paybillAccount: "Development",
    purpose: "Building projects and infrastructure."
  },
  {
    id: 4,
    title: "Welfare & Outreach",
    bank: "Credit Bank",
    branch: "Kisumu",
    accountName: "St. Stephens Cathedral - Kisumu",
    accountNumber: "0031006000142",
    paybillAccount: "Welfare",
    purpose: "Community help and social justice."
  }
];

const LEADERSHIP = [
  { name: "Rt. Rev’d Charles Ochieng Ong’injo", title: "The Dean", bio: "Leading the Cathedral with a vision for holistic ministry." },
  { name: "Vacant", title: "The Provost", bio: "Position currently open." },
  { name: "Rev’d Dr. George Samuel Okoth", title: "Music Ministry", bio: "Coordinating worship and choir activities." },
  { name: "Rev’d Janet Atieno Oyugi – Rowa", title: "Mission Coordinator", bio: "Focusing on evangelism and outreach." },
  { name: "Rev’d Mary Otega Osenah", title: "Mothers Union", bio: "Leading the women's fellowship." },
  { name: "Rev’d Andrew Buyu", title: "Elderly Ministry", bio: "Caring for our senior members." },
  { name: "Rev’d Elishah Nyambori", title: "Sunday School & Brigade", bio: "Nurturing the next generation." },
  { name: "Rev’d Zalyneer Faith Wamalwa", title: "Deaf Ministry", bio: "Inclusive ministry for the hearing impaired." },
];

// Updated Service Times with Explicit Holy Communion
const SERVICE_TIMES = [
  {
    id: 1,
    type: "Holy Communion (English)",
    time: "7:00 AM - 8:30 AM",
    day: "Sunday",
    location: "Main Sanctuary",
    isCommunion: true
  },
  {
    id: 2,
    type: "Main Service (Kiswahili/Eng)",
    time: "9:00 AM - 10:30 AM",
    day: "Sunday",
    location: "Main Sanctuary",
    isCommunion: false
  },
  {
    id: 3,
    type: "English Service (Main)",
    time: "11:00 AM - 12:30 PM",
    day: "Sunday",
    location: "Main Sanctuary",
    isCommunion: false
  },
  {
    id: 4,
    type: "Youth Service",
    time: "8:00 AM - 10:00 AM",
    day: "Sunday",
    location: "Old Sanctuary",
    isCommunion: false
  },
  {
    id: 5,
    type: "Deaf Service",
    time: "10:30 AM - 12:30 PM",
    day: "Sunday",
    location: "Old Sanctuary",
    isCommunion: false
  },
  {
    id: 6,
    type: "Mid-Week Holy Communion",
    time: "5:00 PM - 6:00 PM",
    day: "Wednesday",
    location: "Main Sanctuary",
    isCommunion: true
  },
];

// --- COMPONENTS ---

const Navigation = ({ currentPage, setCurrentPage, isMenuOpen, setIsMenuOpen }) => {
  const navItems = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "about" },
    { name: "Ministries", id: "ministries" },
    { name: "Sermons", id: "sermons" },
    { name: "Give", id: "give" },
    { name: "Contact", id: "contact" }
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => setCurrentPage('home')}>
            <div className="flex items-center space-x-2">
              <div className="h-16 w-12 rounded-full flex items-center justify-center border-2 border-yellow-500">
                <img src="/logo.png" alt="ACK Logo" className="h-full w-full object-cover rounded-full" />
              </div>
              <div className="hidden md:block">
                <h1 className="text-xl font-bold text-gray-900 uppercase tracking-tight">St. Stephen's Cathedral</h1>
                <p className="text-xs text-blue-900 font-semibold tracking-widest">DIOCESE OF MASENO SOUTH</p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`${currentPage === item.id
                  ? 'text-blue-900 border-b-2 border-yellow-500'
                  : 'text-gray-600 hover:text-blue-900'
                  } px-3 py-2 text-sm font-medium transition-colors duration-200`}
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage('give')}
              className="bg-red-700 hover:bg-red-800 text-white px-5 py-2 rounded-full text-sm font-bold transition-transform transform hover:scale-105"
            >
              GIVE NOW
            </button>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-blue-900 p-2"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-900 border-b border-gray-100"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = ({ setCurrentPage }) => (
  <section className="relative bg-gray-900 overflow-hidden" aria-labelledby="hero-heading">
    <div className="absolute inset-0 bg-blue-900 opacity-90"></div>
    <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent opacity-80"></div>

    <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 flex flex-col items-center text-center">
      <span className="text-yellow-500 font-bold tracking-widest uppercase mb-4">Together In Christ</span>
      <h1 id="hero-heading" className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6">
        A Wholesome Christian Ministry <br className="hidden sm:block" />
        <span className="text-blue-200">For The Glory of God</span>
      </h1>
      <p className="mt-6 text-xl text-gray-300 max-w-3xl">
        Welcome to the historic "Komulo" — St. Stephen's Cathedral Kisumu.
        Making disciples, restoring communities, and safeguarding the integrity of creation since 1913.
      </p>
      <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
        <button
          onClick={() => setCurrentPage('contact')}
          className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-900 bg-white hover:bg-gray-100 md:py-4 md:text-lg"
          aria-label="Plan your visit to St. Stephen's Cathedral"
        >
          Plan Your Visit
        </button>
        <button
          onClick={() => setCurrentPage('sermons')}
          className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-700 hover:bg-red-800 md:py-4 md:text-lg"
          aria-label="Watch online sermons from St. Stephen's Cathedral"
        >
          Watch Online
        </button>
      </div>
    </div>
  </section>
);

const ServiceSchedule = () => (
  <section className="bg-white py-12 px-4 sm:px-6 lg:px-8" aria-labelledby="services-heading">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 id="services-heading" className="text-3xl font-extrabold text-blue-900 sm:text-4xl">Weekly Service Schedule</h2>
        <p className="mt-4 text-xl text-gray-500">Join us for worship at the Cathedral</p>
      </div>

      {/* Main Sunday Schedule Grid (Replaced Table with Cards) */}
      <div className="bg-blue-50 rounded-xl shadow-lg overflow-hidden border border-blue-100 mb-12">
        <div className="bg-blue-900 px-6 py-4 border-b border-gray-200">
          <h3 className="text-xl font-bold text-white flex items-center">
            <Calendar className="mr-2" /> Schedule of Sunday Worship Services
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6 p-6">
          {/* Column 1: Adult Services */}
          <div className="space-y-4">
            <h4 className="font-bold text-blue-900 text-lg border-b border-blue-200 pb-2 mb-4">Adult Services (Main Sanctuary)</h4>

            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
              <span className="block text-xs font-bold text-gray-400 uppercase">1st Service</span>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">7:00am - 8:30am</span>
                <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">Main Sanctuary</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
              <span className="block text-xs font-bold text-gray-400 uppercase">2nd Service</span>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">9:00am - 10:30am</span>
                <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">Main Sanctuary</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
              <span className="block text-xs font-bold text-gray-400 uppercase">3rd Service</span>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">11:00am - 12:30pm</span>
                <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">Main Sanctuary</span>
              </div>
            </div>
          </div>

          {/* Column 2: Youth & Specialized Ministries */}
          <div className="space-y-4">
            <h4 className="font-bold text-yellow-600 text-lg border-b border-yellow-200 pb-2 mb-4">Youth & Specialized Ministries</h4>

            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-yellow-500">
              <span className="block text-xs font-bold text-gray-400 uppercase">Youth Service</span>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">8:00am - 10:00am</span>
                <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">Old Sanctuary</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-yellow-500">
              <span className="block text-xs font-bold text-gray-400 uppercase">Deaf Service</span>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">10:30am - 12:30pm</span>
                <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">Old Sanctuary</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-gray-400">
              <span className="block text-xs font-bold text-gray-400 uppercase">Children & Teens</span>
              <div className="space-y-2 mt-2">
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="font-semibold text-gray-700">Sunday School</span>
                  <span className="text-xs text-gray-500 italic">Concurrent with Adult Services (Provisional)</span>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <span className="font-semibold text-gray-700">Teens Service</span>
                  <div className="text-right">
                    <span className="block font-bold text-gray-800 text-sm">11:00am - 12:30pm</span>
                    <span className="text-xs text-gray-500 italic">(Provisional)</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Holy Communion Schedule */}
      <div className="bg-red-50 rounded-xl shadow-lg overflow-hidden border border-red-100">
        <div className="bg-red-700 px-6 py-4">
          <h3 className="text-xl font-bold text-white flex items-center">
            <Heart className="mr-2" /> Holy Communion Services
          </h3>
        </div>
        <div className="grid md:grid-cols-2 gap-6 p-6">
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-red-500">
              <span className="block text-xs font-bold text-gray-400 uppercase">1st Sunday</span>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">9:00am - 10:30am</span>
                <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">Main Sanctuary</span>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-red-500">
              <span className="block text-xs font-bold text-gray-400 uppercase">2nd Sunday</span>
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-bold text-gray-800">7:00am - 8:30am</span>
                <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">Main Sanctuary</span>
              </div>
              <div className="flex justify-between items-center border-t pt-2">
                <span className="text-lg font-bold text-gray-800">11:00am - 12:30pm</span>
                <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">Main Sanctuary</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-red-500">
              <span className="block text-xs font-bold text-gray-400 uppercase">3rd Sunday</span>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">8:00am - 10:00am</span>
                <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">Old Sanctuary</span>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-red-500">
              <span className="block text-xs font-bold text-gray-400 uppercase">4th Sunday</span>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">10:30am - 12:30pm</span>
                <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">Old Sanctuary</span>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
              <span className="block text-xs font-bold text-gray-400 uppercase">Wednesdays (Mid-Week)</span>
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-bold text-gray-800">8:00am - 9:00am</span>
                <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">Old Sanctuary</span>
              </div>
              <div className="flex justify-between items-center border-t pt-2">
                <span className="text-lg font-bold text-gray-800">5:00pm - 6:00pm</span>
                <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">Main Sanctuary</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const GivingSection = () => {
  const [activeTab, setActiveTab] = useState(BANK_ACCOUNTS[0].id);
  const [copied, setCopied] = useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const activeAccount = BANK_ACCOUNTS.find(a => a.id === activeTab);

  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Giving & Tithes</h2>
          <p className="mt-4 text-lg text-gray-500">
            "Commit your work to the Lord, and your plans will be established." - Proverbs 16:3
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-xl overflow-hidden">
          <div className="flex overflow-x-auto border-b bg-gray-50 no-scrollbar">
            {BANK_ACCOUNTS.map((acc) => (
              <button
                key={acc.id}
                onClick={() => setActiveTab(acc.id)}
                className={`flex-1 min-w-[140px] py-4 px-6 text-sm font-medium whitespace-nowrap focus:outline-none transition-colors ${activeTab === acc.id
                  ? 'bg-white text-blue-900 border-t-4 border-blue-900'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}
              >
                {acc.title}
              </button>
            ))}
          </div>

          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{activeAccount.title}</h3>
                <p className="text-gray-600 mb-6">{activeAccount.purpose}</p>

                <div className="space-y-6">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-semibold text-blue-800">M-PESA PAYBILL</span>
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Recommended</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-mono font-bold text-gray-900">{CHURCH_DATA.paybill}</p>
                        <p className="text-sm text-gray-600">Account: <span className="font-semibold">{activeAccount.paybillAccount}</span></p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Bank Transfer</span>
                    <div className="mt-2 space-y-2">
                      <p className="text-sm text-gray-800"><span className="font-semibold">Bank:</span> {activeAccount.bank}</p>
                      <p className="text-sm text-gray-800"><span className="font-semibold">Branch:</span> {activeAccount.branch}</p>
                      <p className="text-sm text-gray-800"><span className="font-semibold">Name:</span> {activeAccount.accountName}</p>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200">
                        <span className="font-mono font-bold text-lg text-gray-900 break-all">{activeAccount.accountNumber}</span>
                        <button
                          onClick={() => copyToClipboard(activeAccount.accountNumber, activeAccount.id)}
                          className="flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium ml-2"
                        >
                          {copied === activeAccount.id ? (
                            <><Check size={16} className="mr-1" /> Copied</>
                          ) : (
                            <><Copy size={16} className="mr-1" /> Copy</>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden md:block bg-gradient-to-br from-blue-900 to-blue-800 p-8 rounded-xl text-white text-center h-full flex flex-col justify-center">
                <Heart className="mx-auto h-16 w-16 text-yellow-500 mb-4" />
                <h4 className="text-xl font-bold mb-2">Why We Give</h4>
                <p className="text-blue-100 text-sm leading-relaxed">
                  Your generosity supports the spread of the Gospel, maintenance of our historic cathedral, and our outreach to the vulnerable in Kisumu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutSection = () => (
  <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
    <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
      <div>
        <h2 className="text-3xl font-extrabold text-blue-900 sm:text-4xl mb-6">Our History & Heritage</h2>
        <div className="prose text-gray-500 text-lg">
          <p className="mb-4">
            The ACK St. Stephen’s Cathedral in Kisumu, originally built in 1913, holds a significant place in the history of the Anglican Church in the region. Known locally as <strong>"Komulo"</strong>, it was named after Rev. Reuben Omulo, a pioneer priest.
          </p>
          <p className="mb-4">
            Initially established as a worship centre for African Christians, it has grown into a beacon of faith. Today, the new Cathedral stands on Plot LR. No. KISUMU/BLOCK 8/272, serving over 1,200 members across 9 estate fellowships.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-blue-900">
            <h4 className="font-bold text-gray-900">Vision</h4>
            <p className="text-sm text-gray-600 mt-1">A wholesome Christian ministry for the glory of God.</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-red-700">
            <h4 className="font-bold text-gray-900">Identity</h4>
            <p className="text-sm text-gray-600 mt-1">"Together in Christ" - Anchored on Galatians 3:28.</p>
          </div>
        </div>
      </div>
      <div className="mt-10 lg:mt-0 relative">
        <div className="absolute inset-0 bg-yellow-500 transform translate-x-3 translate-y-3 rounded-xl"></div>
        <div className="relative bg-gray-200 rounded-xl overflow-hidden h-96 flex items-center justify-center">
          <img src="/church.jpg" alt="Cathedral Exterior" className="h-full w-full object-cover" />
        </div>
      </div>
    </div>

    {/* Leadership Grid */}
    <div className="mt-24">
      <div className="text-center mb-12">
        <h3 className="text-2xl font-bold text-gray-900 sm:text-3xl">Cathedral Leadership</h3>
        <p className="text-gray-500 mt-2">The team dedicated to serving the spiritual needs of our community.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {LEADERSHIP.map((leader, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden text-center group border border-gray-100">
            <div className="h-32 bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
              <Users className="h-12 w-12 text-blue-300 group-hover:text-blue-500" />
            </div>
            <div className="p-6">
              <h4 className="text-xs font-bold text-blue-900 uppercase tracking-widest mb-2">{leader.title}</h4>
              <p className="text-base font-bold text-gray-900 leading-tight mb-2">{leader.name}</p>
              <p className="text-sm text-gray-500 line-clamp-2">{leader.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const MinistriesSection = () => (
  <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900">Our Ministries</h2>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
          We serve with humility and joy, reflecting Christ’s example.
        </p>
      </div>
      <div className="mt-12 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {[
          { title: "KAMA", icon: Shield, desc: "Kenya Anglican Men's Association - Strengthening men in faith and leadership." },
          { title: "KAYO", icon: Users, desc: "Kenya Anglican Youth Organization - Empowering the next generation." },
          { title: "Mothers Union", icon: Heart, desc: "Supporting families and women through prayer and service." },
          { title: "Sunday School", icon: BookOpen, desc: "Teaching biblical foundations to our children." },
          { title: "Music Ministry", icon: Music, desc: "Leading the congregation in praise and worship." },
          { title: "Deaf Ministry", icon: Accessibility, desc: "Ensuring inclusive worship for the hearing impaired." },
        ].map((min, idx) => (
          <div key={idx} className="flex flex-col rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden border border-gray-100">
            <div className="flex-1 bg-white p-8 flex flex-col justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <min.icon className="h-6 w-6 text-blue-900" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{min.title}</h3>
                </div>
                <p className="text-base text-gray-500 leading-relaxed">{min.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Footer = ({ setCurrentPage }) => (
  <footer className="bg-gray-900 text-white border-t border-gray-800">
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
      <div>
        <h3 className="text-xl font-bold mb-4 flex items-center">
          <div className="h-16 w-12 rounded-full flex items-center justify-center border-2 border-yellow-500 mr-2">
            <img src="/logo.png" alt="ACK Logo" className="h-full w-full object-cover rounded-full" />
          </div>
          St. Stephen's Cathedral
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Proclaiming Christ and demonstrating the work of the Holy Spirit through worship, witnessing, and ministry to the community.
        </p>
        <div className="flex space-x-4">
          <a href={CHURCH_DATA.socials.facebook} target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2 rounded-full text-gray-400 hover:text-white hover:bg-blue-600 transition-all">
            <Facebook size={20} />
          </a>
          <a href="#" className="bg-gray-800 p-2 rounded-full text-gray-400 hover:text-white hover:bg-red-600 transition-all">
            <Youtube size={20} />
          </a>
        </div>
      </div>

      <div>
        <h4 className="text-lg font-bold mb-6 text-yellow-500 border-b border-gray-800 pb-2 inline-block">Contact Us</h4>
        <ul className="space-y-4 text-sm text-gray-400">
          <li className="flex items-start">
            <MapPin size={18} className="mr-3 flex-shrink-0 text-blue-400" />
            <span>{CHURCH_DATA.contact.address}<br />{CHURCH_DATA.contact.location}</span>
          </li>
          <li className="flex items-center">
            <Phone size={18} className="mr-3 flex-shrink-0 text-blue-400" />
            <span>{CHURCH_DATA.contact.phone}</span>
          </li>
          <li className="flex items-center">
            <Mail size={18} className="mr-3 flex-shrink-0 text-blue-400" />
            <a href={`mailto:${CHURCH_DATA.contact.email}`} className="hover:text-white transition-colors">
              {CHURCH_DATA.contact.email}
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h4 className="text-lg font-bold mb-6 text-yellow-500 border-b border-gray-800 pb-2 inline-block">Quick Links</h4>
        <ul className="space-y-3 text-sm text-gray-400">
          <li><button onClick={() => setCurrentPage('about')} className="hover:text-white flex items-center"><ChevronDown size={12} className="mr-2 rotate-[-90deg]" /> Our History</button></li>
          <li><button onClick={() => setCurrentPage('sermons')} className="hover:text-white flex items-center"><ChevronDown size={12} className="mr-2 rotate-[-90deg]" /> Sermons Archive</button></li>
          <li><button onClick={() => setCurrentPage('give')} className="hover:text-white flex items-center"><ChevronDown size={12} className="mr-2 rotate-[-90deg]" /> Tithes & Offerings</button></li>
          <li><button onClick={() => setCurrentPage('contact')} className="hover:text-white flex items-center"><ChevronDown size={12} className="mr-2 rotate-[-90deg]" /> Get Directions</button></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-gray-800 py-6">
      <div className="max-w-7xl mx-auto px-4 text-center text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} ACK St. Stephen's Cathedral Kisumu. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

const ContactPage = () => (
  <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-8">Get In Touch</h2>
      <div className="bg-gray-50 shadow-lg sm:rounded-xl overflow-hidden border border-gray-100">
        <div className="px-4 py-8 sm:p-10">
          <form className="grid grid-cols-1 gap-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-gray-700">Full Name</label>
              <div className="mt-1">
                <input type="text" name="name" id="name" className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md p-3 border" placeholder="John Doe" />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-gray-700">Email Address</label>
              <div className="mt-1">
                <input type="email" name="email" id="email" className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md p-3 border" placeholder="you@example.com" />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-bold text-gray-700">Prayer Request / Message</label>
              <div className="mt-1">
                <textarea id="message" name="message" rows="4" className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md p-3 border" placeholder="How can we pray for you today?"></textarea>
              </div>
            </div>
            <div>
              <button type="button" className="w-full inline-flex justify-center py-4 px-4 border border-transparent shadow-sm text-sm font-bold rounded-md text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="mt-10 bg-gray-100 h-80 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="mx-auto h-10 w-10 text-gray-400 mb-2" />
          <p className="text-gray-500 font-medium">Google Maps Integration</p>
          <p className="text-sm text-gray-400">Kisumu Block 8/272</p>
        </div>
      </div>
    </div>
  </div>
);

// --- MAIN APP COMPONENT ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Update page title for SEO
    const pageTitles = {
      home: "ACK St. Stephen's Cathedral Kisumu | Anglican Church in Kenya",
      about: "About Us - ACK St. Stephen's Cathedral Kisumu",
      ministries: "Ministries - ACK St. Stephen's Cathedral Kisumu",
      sermons: "Sermons - ACK St. Stephen's Cathedral Kisumu",
      give: "Give & Tithes - ACK St. Stephen's Cathedral Kisumu",
      contact: "Contact Us - ACK St. Stephen's Cathedral Kisumu"
    };
    document.title = pageTitles[currentPage] || pageTitles.home;
  }, [currentPage]);

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero setCurrentPage={setCurrentPage} />
            <ServiceSchedule />
            <AboutSection />
            <GivingSection />
          </>
        );
      case 'about':
        return <AboutSection />;
      case 'ministries':
        return <MinistriesSection />;
      case 'give':
        return <GivingSection />;
      case 'contact':
        return <ContactPage />;
      default:
        return (
          <div className="py-20 text-center">
            <h2 className="text-2xl font-bold text-gray-700">Coming Soon</h2>
            <button onClick={() => setCurrentPage('home')} className="mt-4 text-blue-600 underline">Return Home</button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-blue-100">
      <Navigation
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

      <main>
        {renderContent()}
      </main>

      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}