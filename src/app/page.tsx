'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Menu, X, ShoppingBag, Phone, Mail, MapPin, Star, TrendingUp, Users } from 'lucide-react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentBg, setCurrentBg] = useState(0)

  const backgrounds = [
    'https://ik.imagekit.io/4yddi8qaz/RTP/BG1.jpg',
    'https://ik.imagekit.io/4yddi8qaz/RTP/BG2.jpg',
    'https://ik.imagekit.io/4yddi8qaz/RTP/BG3.jpg',
    'https://ik.imagekit.io/4yddi8qaz/RTP/BG4.jpg',
    'https://ik.imagekit.io/4yddi8qaz/RTP/BG5.jpg',
    'https://ik.imagekit.io/4yddi8qaz/RTP/BG6.jpg'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-orange-700">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="h-8 w-8 text-white" />
              <span className="text-white font-bold text-xl">OTSKY STORE</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-white hover:text-pink-200 transition-colors">Beranda</a>
              <a href="#about" className="text-white hover:text-pink-200 transition-colors">Tentang</a>
              <a href="#products" className="text-white hover:text-pink-200 transition-colors">Produk</a>
              <a href="#contact" className="text-white hover:text-pink-200 transition-colors">Kontak</a>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/30 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-white hover:text-pink-200">Beranda</a>
              <a href="#about" className="block px-3 py-2 text-white hover:text-pink-200">Tentang</a>
              <a href="#products" className="block px-3 py-2 text-white hover:text-pink-200">Produk</a>
              <a href="#contact" className="block px-3 py-2 text-white hover:text-pink-200">Kontak</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={backgrounds[currentBg]}
            alt="Background"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-pulse">
            PT OTSKY STORE SERANG
          </h1>
          <p className="text-xl md:text-2xl text-pink-100 mb-8">
            Nomor Induk Berusaha: 1405250127239
          </p>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Perdagangan Eceran Pakaian Terpercaya di Serang sejak 2025
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-pink-600 hover:bg-pink-700 text-white">
              <ShoppingBag className="mr-2 h-5 w-5" />
              Lihat Koleksi
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-900">
              Hubungi Kami
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Tentang Kami</h2>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-pink-200">Retail Pakaian Modern</h3>
              <p className="text-white/90 leading-relaxed">
                PT OTSKY STORE SERANG adalah usaha mikro yang bergerak di bidang perdagangan eceran pakaian. 
                Kami berkomitmen untuk menyediakan produk pakaian berkualitas dengan harga terjangkau untuk masyarakat Serang dan sekitarnya.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <span className="text-white">KBLI 47711 - Perdagangan Eceran Pakaian</span>
                </div>
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-5 w-5 text-green-400" />
                  <span className="text-white">Status: Usaha Mikro</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-blue-400" />
                  <span className="text-white">PMDN - Penanaman Modal Dalam Negeri</span>
                </div>
              </div>
            </div>
            
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <h4 className="text-xl font-bold text-white mb-4">Legalitas Perusahaan</h4>
                <div className="space-y-2 text-white/90">
                  <p><strong>NIB:</strong> 1405250127239</p>
                  <p><strong>Terbit:</strong> 14 Mei 2025</p>
                  <p><strong>Status:</strong> Aktif</p>
                  <p><strong>Skala:</strong> Usaha Mikro</p>
                  <p><strong>Tingkat Risiko:</strong> Rendah</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Produk Kami</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Pakaian Pria", desc: "Koleksi fashion pria modern dan trendy", color: "from-blue-600 to-purple-600" },
              { name: "Pakaian Wanita", desc: "Berbagai pilihan fashion wanita elegan", color: "from-pink-600 to-red-600" },
              { name: "Pakaian Anak", desc: "Pakaian anak nyaman dan berkualitas", color: "from-green-600 to-teal-600" }
            ].map((product, index) => (
              <Card key={index} className={`bg-gradient-to-br ${product.color} p-6 text-white transform hover:scale-105 transition-transform`}>
                <CardContent className="p-0">
                  <ShoppingBag className="h-12 w-12 mb-4" />
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  <p className="text-white/90">{product.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Hubungi Kami</h2>
          
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-pink-400" />
                    <span className="text-white">Jl. Jenderal Ahmad Yani Serang No.98, Desa/Kelurahan Sumur Pecung, Kec. Serang, Kota Serang, Provinsi Banten, Kode Pos: 42111</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-pink-400" />
                    <span className="text-white">082382466325</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-pink-400" />
                    <span className="text-white">hamidyusuf198@gmail.com</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Nama Anda"
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-pink-400"
                  />
                  <input
                    type="email"
                    placeholder="Email Anda"
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-pink-400"
                  />
                  <textarea
                    placeholder="Pesan Anda"
                    rows={3}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-pink-400"
                  />
                  <Button className="w-full bg-pink-600 hover:bg-pink-700 text-white">
                    Kirim Pesan
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/30 backdrop-blur-md py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <ShoppingBag className="h-6 w-6 text-white" />
            <span className="text-white font-bold text-lg">PT OTSKY STORE SERANG</span>
          </div>
          <p className="text-white/70 mb-4">
            © 2025 PT OTSKY STORE SERANG. NIB: 1405250127239. All rights reserved.
          </p>
          <div className="flex justify-center space-x-6 text-sm">
            <a href="/privacy" className="text-white/70 hover:text-white transition-colors">Privacy Policy</a>
            <a href="/terms" className="text-white/70 hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </footer>
    </div>
  )
}