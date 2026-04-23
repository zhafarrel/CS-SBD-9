import React from 'react';

export default function BurgerKingLandingPage() {
  return (
    <div className="min-h-screen bg-[#F5EBD9] text-[#502314] font-sans selection:bg-[#D62300] selection:text-white scroll-smooth">
      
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
            Lupakan cara lama. Sejak 1954, kami memanggang patty daging sapi kami langsung di atas api untuk menghasilkan aroma smoky dan kelezatan yang tidak akan kamu temukan di tempat lain.
          </p>
          <div className="flex gap-4 mt-4">
            <a href="#menu" className="bg-[#502314] text-white px-8 py-4 rounded-full font-bold text-lg shadow-[0_6px_0_#2a120a] hover:bg-[#3a190e] active:shadow-[0_0px_0_#2a120a] active:translate-y-[6px] transition-all">
              Lihat Menu
            </a>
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
          <div className="bg-[#F5EBD9] rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 shadow-xl border border-[#502314]/5 group flex flex-col h-full">
            <div className="h-48 w-full bg-white rounded-2xl mb-6 flex items-center justify-center group-hover:scale-105 transition-transform overflow-hidden">
              <img src="/cheesewhopper.png" alt="BBQ Supreme Cheese Whopper" className="h-full object-contain drop-shadow-xl" />
            </div>
            <h3 className="text-2xl font-black uppercase mb-2">BBQ Supreme Cheese Whopper</h3>
            <p className="text-[#502314]/80 mb-6 font-medium">
              Perpaduan sempurna daging sapi panggang api khas Burger King dengan saus BBQ gurih, lembaran keju leleh, dan sayuran segar. Pilihan ultimate untuk kepuasan maksimal.
            </p>
            <div className="mt-auto flex justify-between items-center pt-4 border-t border-[#502314]/10">
              <span className="text-2xl font-black text-[#D62300]">Rp 89.500</span>
              <button className="bg-[#502314] text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-[#D62300] transition-colors">Tambah</button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#F5EBD9] rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 shadow-xl border border-[#502314]/5 group flex flex-col h-full">
             <div className="h-48 w-full bg-white rounded-2xl mb-6 flex items-center justify-center group-hover:scale-105 transition-transform overflow-hidden">
              <img src="/wholechicken.png" alt="Whole Chicken" className="h-full object-contain drop-shadow-xl" />
            </div>
            <h3 className="text-2xl font-black uppercase mb-2">Whole Chicken</h3>
            <p className="text-[#502314]/80 mb-6 font-medium">
              Ayam utuh pilihan yang dibalur dengan bumbu rempah rahasia, digoreng presisi hingga keemasan. Super renyah di luar, sangat juicy di dalam. Sempurna untuk sharing.
            </p>
            <div className="mt-auto flex justify-between items-center pt-4 border-t border-[#502314]/10">
              <span className="text-2xl font-black text-[#D62300]">Rp 169.500</span>
              <button className="bg-[#502314] text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-[#D62300] transition-colors">Tambah</button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#F5EBD9] rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 shadow-xl border border-[#502314]/5 group flex flex-col h-full">
            <div className="h-48 w-full bg-white rounded-2xl mb-6 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 overflow-hidden">
              <img src="/fries.png" alt="Menu Fries" className="h-full object-contain drop-shadow-xl" />
            </div>
            <h3 className="text-2xl font-black uppercase mb-2">Fries</h3>
            <p className="text-[#502314]/80 mb-6 font-medium">
              Kentang goreng berpotongan tebal yang digoreng dengan suhu ideal hingga kuning keemasan. Disajikan panas, renyah, dan gurih sebagai pendamping wajib santapan Anda.
            </p>
            <div className="mt-auto flex justify-between items-center pt-4 border-t border-[#502314]/10">
              <span className="text-2xl font-black text-[#D62300]">Rp 30.500</span>
              <button className="bg-[#502314] text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-[#D62300] transition-colors">Tambah</button>
            </div>
          </div>
        </div>
      </section>

      {/* STORY SECTION: FLAME GRILLED */}
      <section id="kualitas" className="flex flex-col md:flex-row items-center bg-[#502314] text-[#F5EBD9] w-full">
        <div className="md:w-1/2 p-12 md:p-24 flex flex-col justify-center">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">
            Bukan Sekadar Cepat,<br/><span className="text-[#FF8732]">Tapi Tepat.</span>
          </h2>
          <p className="text-lg font-medium text-white/80 mb-8 leading-relaxed">
            Kami percaya bahwa makanan yang baik bermula dari bahan yang baik. Sejak tahun 1954, setiap patty sapi kami dipanggang di atas api sungguhan. Tanpa microwave, tanpa kompromi. Hanya api, panggangan besi, dan rasa daging asli yang juicy.
          </p>
          <button className="self-start border-2 border-[#FF8732] text-[#FF8732] px-8 py-3 rounded-full font-bold hover:bg-[#FF8732] hover:text-[#502314] transition-colors">
            Kenali Standar Kami
          </button>
        </div>
        <div className="md:w-1/2 h-80 md:h-auto min-h-[400px] md:min-h-full bg-[#3a190e] relative overflow-hidden flex items-center justify-center">
            {/* Animasi Api Sederhana menggunakan gradient Tailwind */}
            <div className="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-[#D62300] via-[#FF8732]/20 to-[#3a190e] animate-pulse"></div>
            <div className="relative z-10 w-full h-full flex">
              <img
                src="/grill.png" 
                alt="Grill" 
                className="w-full h-full min-h-[400px] object-cover drop-shadow-xl hover:scale-105 transition-transform duration-700" 
              />
            </div>
        </div>
      </section>

      {/* PROMO APP SECTION */}
      <section id="promo" className="bg-[#D62300] py-20 px-6 md:px-20 text-center flex flex-col items-center justify-center overflow-hidden relative">
        {/* Dekorasi Latar */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FF8732] opacity-20 rounded-full translate-x-1/3 translate-y-1/3"></div>

        <div className="relative z-10 max-w-3xl flex flex-col items-center">
          <div className="bg-white text-[#D62300] px-4 py-1 rounded-full font-bold text-sm uppercase tracking-widest shadow-md mb-6">
            Spesial Untukmu
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-6">
            Kupon Eksklusif <br/> Ada di Genggamanmu!
          </h2>
          <p className="text-white/90 text-lg font-medium mb-10 max-w-xl">
            Download aplikasi Burger King sekarang. Kumpulkan Crown Points dari setiap pesanan dan tukarkan dengan menu favoritmu secara GRATIS.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button className="bg-black text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-3 hover:-translate-y-1 transition-transform shadow-lg border border-gray-800">
              <img src="/apple.png" alt="Apple App Store Icon" className="w-6 h-6 object-contain" />
              <div className="text-left flex flex-col">
                <span className="text-[10px] leading-none text-gray-400">Download di</span>
                <span className="text-lg leading-none mt-1 font-black">App Store</span>
              </div>
            </button>
            <button className="bg-black text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-3 hover:-translate-y-1 transition-transform shadow-lg border border-gray-800">
              <img src="/googleplay.png" alt="Google Play Store Icon" className="w-6 h-6 object-contain" />
              <div className="text-left flex flex-col">
                <span className="text-[10px] leading-none text-gray-400">Dapatkan di</span>
                <span className="text-lg leading-none mt-1 font-black">Google Play</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2a120a] text-[#F5EBD9] py-12 px-6 md:px-20 text-center md:text-left">
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-white/10 pb-8 mb-8">
          <h2 className="text-3xl font-black tracking-tighter text-white mb-6 md:mb-0">
            BURGER KING<span className="text-[#FF8732]">®</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-6 font-bold text-sm uppercase">
            <a href="#" className="hover:text-[#FF8732] transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-[#FF8732] transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-[#FF8732] transition-colors">Hubungi Kami</a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-medium text-white/50 text-sm">
            TM & Copyright 2026 Burger King Corporation. All Rights Reserved.
          </p>
          {/* Identitas untuk Modul 9 */}
          <div className="text-right text-white/40 text-xs font-mono bg-black/20 px-4 py-2 rounded-lg border border-white/5">
            <p className="font-bold text-white/60 mb-1">Tugas Modul 9 Frontend</p>
            <p>Nama: Zhafarrel Alvarezqi Pradsandhanna Kadarusman</p>
            <p>NPM: 2406404945</p>
          </div>
        </div>
      </footer>
    </div>
  );
}