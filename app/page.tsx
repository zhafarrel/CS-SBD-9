import React from 'react';

export default function BurgerKingLandingPage() {
  return (
    <div className="min-h-screen bg-[#F5EBD9] text-[#502314] font-sans selection:bg-[#D62300] selection:text-white">
      
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-[#F5EBD9]/90 backdrop-blur-md border-b border-[#502314]/10">
        <div className="text-2xl font-black tracking-tighter text-[#D62300]">
          BURGER KING<span className="text-[#FF8732]">®</span>
        </div>
        <div className="hidden md:flex space-x-8 font-bold text-sm tracking-wide">
          <a href="#menu" className="hover:text-[#D62300] transition-colors">MENU EKSKLUSIF</a>
          <a href="#kualitas" className="hover:text-[#D62300] transition-colors">FLAME-GRILLED</a>
          <a href="#promo" className="hover:text-[#D62300] transition-colors">PROMO HARI INI</a>
        </div>
        <button className="bg-[#D62300] text-white px-6 py-2 rounded-full font-bold shadow-[0_4px_0_#9b1900] active:shadow-[0_0px_0_#9b1900] active:translate-y-1 transition-all">
          Pesan Sekarang
        </button>
      </nav>

      {/* HERO SECTION */}
      <header className="relative flex flex-col md:flex-row items-center justify-between px-6 py-20 md:px-20 md:py-32 overflow-hidden">
        <div className="md:w-1/2 z-10 flex flex-col items-start gap-6">
          <div className="bg-[#FF8732] text-white px-4 py-1 rounded-full font-bold text-sm uppercase tracking-widest shadow-md">
            100% Daging Sapi Asli
          </div>
          <h1 className="text-5xl md:text-7xl font-black leading-tight uppercase text-[#502314]">
            Rajanya <br/> <span className="text-[#D62300]">Api,</span> Rajanya <br/> <span className="text-[#D62300]">Rasa.</span>
          </h1>
          <p className="text-lg md:text-xl font-medium max-w-md text-[#502314]/80">
            Lupakan cara lama. Sejak 1954, kami memanggang patty daging sapi kami langsung di atas api untuk menghasilkan aroma *smoky* dan kelezatan yang tidak akan kamu temukan di tempat lain.
          </p>
          <div className="flex gap-4 mt-4">
            <button className="bg-[#502314] text-white px-8 py-4 rounded-full font-bold text-lg shadow-[0_6px_0_#2a120a] hover:bg-[#3a190e] active:shadow-[0_0px_0_#2a120a] active:translate-y-[6px] transition-all">
              Lihat Menu
            </button>
            <button className="bg-transparent border-2 border-[#502314] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#502314] hover:text-white transition-all">
              Cari Outlet
            </button>
          </div>
        </div>
        
        {/* Hero Visual Gambar Asli */}
        <div className="md:w-1/2 mt-16 md:mt-0 relative flex justify-center z-10">
          <div className="relative w-80 h-80 md:w-[500px] md:h-[500px] flex items-center justify-center">
            {/* Lingkaran Background sebagai aksen */}
            <div className="absolute inset-0 bg-[#FF8732] rounded-full blur-3xl opacity-30 animate-pulse"></div>
            
            {/* Tag Gambar */}
            <img 
              src="/whopper.png" 
              alt="Whopper Raksasa" 
              className="relative z-10 w-full h-auto object-contain drop-shadow-[0_25px_25px_rgba(80,35,20,0.5)] hover:scale-110 transition-transform duration-500 ease-out"
            />
          </div>
        </div>
      </header>

      {/* MENU HIGHLIGHTS */}
      <section id="menu" className="px-6 py-24 md:px-20 bg-white">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black uppercase text-[#D62300] mb-4">Mahakarya Dapur Kami</h2>
          <p className="text-lg font-medium text-[#502314]/70 max-w-2xl mx-auto">
            Dibuat dengan bahan segar setiap hari. Tanpa pewarna buatan, tanpa perasa buatan, tanpa kompromi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-[#F5EBD9] rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 shadow-xl border border-[#502314]/5 group">
            <div className="h-48 w-full bg-[#D62300]/10 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-105 transition-transform">
              <img 
                src="/cheesewhopper.png" 
                alt="BBQ Supreme Cheese Whopper" 
                className="h-full object-contain drop-shadow-xl" 
              />
            </div>
            <h3 className="text-2xl font-black uppercase mb-2">BBQ Supreme Cheese Whopper</h3>
            <p className="text-[#502314]/80 mb-6 font-medium">
              Perpaduan sempurna daging sapi panggang api khas Burger King dengan saus BBQ gurih, lembaran keju leleh, dan sayuran segar. Pilihan ultimate untuk kepuasan maksimal.
            </p>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-black text-[#D62300]">Rp 89.500</span>
              <button className="bg-[#502314] text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-[#D62300] transition-colors">Tambah</button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#F5EBD9] rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 shadow-xl border border-[#502314]/5 group">
             <div className="h-48 w-full bg-[#FF8732]/10 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-105 transition-transform">
              <img 
                src="/wholechicken.png" 
                alt="Whole Chicken" 
                className="h-full object-contain drop-shadow-xl" 
              />
            </div>
            <h3 className="text-2xl font-black uppercase mb-2">Whole Chicken</h3>
            <p className="text-[#502314]/80 mb-6 font-medium">
              Ayam utuh pilihan yang dibalur dengan bumbu rempah rahasia, digoreng presisi hingga keemasan. Super renyah di luar, sangat juicy di dalam. Sempurna untuk sharing.
            </p>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-black text-[#D62300]">Rp 169.500</span>
              <button className="bg-[#502314] text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-[#D62300] transition-colors">Tambah</button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#F5EBD9] rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 shadow-xl border border-[#502314]/5 group">
            <div className="h-48 w-full mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <img 
                src="/fries.png" 
                alt="Menu Fries" 
                className="h-full object-contain drop-shadow-xl" 
              />
            </div>
            <h3 className="text-2xl font-black uppercase mb-2">Fries</h3>
            <p className="text-[#502314]/80 mb-6 font-medium">
              Kentang goreng berpotongan tebal yang digoreng dengan suhu ideal hingga kuning keemasan. Disajikan panas, renyah, dan gurih sebagai pendamping wajib santapan Anda.
            </p>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-black text-[#D62300]">Rp 30.500</span>
              <button className="bg-[#502314] text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-[#D62300] transition-colors">Tambah</button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#502314] text-[#F5EBD9] py-12 px-6 md:px-20 text-center md:text-left">
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-white/10 pb-8 mb-8">
          <h2 className="text-3xl font-black tracking-tighter text-white mb-6 md:mb-0">
            BURGER KING<span className="text-[#FF8732]">®</span>
          </h2>
          <div className="flex gap-6 font-bold text-sm uppercase">
            <a href="#" className="hover:text-[#FF8732] transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-[#FF8732] transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-[#FF8732] transition-colors">Hubungi Kami</a>
          </div>
        </div>
        <p className="font-medium text-white/50 text-sm">
          TM & Copyright 2026 Burger King Corporation. All Rights Reserved. <br className="md:hidden"/> Dibuat untuk Modul 9.
        </p>
      </footer>
    </div>
  );
}