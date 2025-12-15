'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Shield, Eye, Lock, Database, UserCheck, Cookie } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-orange-700">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <ArrowLeft className="h-5 w-5 text-white" />
                <span className="text-white font-medium">Kembali</span>
              </Link>
            </div>
            <div className="text-white font-bold">
              PT OTSKY STORE SERANG
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-xl text-pink-100">
              Kebijakan Privasi PT OTSKY STORE SERANG
            </p>
            <p className="text-white/80 mt-2">
              Terakhir diperbarui: 14 Mei 2025
            </p>
          </div>

          <div className="space-y-6">
            {/* Introduction */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Shield className="h-6 w-6 text-pink-400" />
                  <h2 className="text-2xl font-bold text-white">Pengantar</h2>
                </div>
                <p className="text-white/90 leading-relaxed">
                  PT OTSKY STORE SERANG ("kami") berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda. 
                  Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi pribadi 
                  Anda ketika menggunakan layanan kami, termasuk website dan toko fisik kami.
                </p>
              </CardContent>
            </Card>

            {/* Data Collection */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Database className="h-6 w-6 text-pink-400" />
                  <h2 className="text-2xl font-bold text-white">Pengumpulan Data</h2>
                </div>
                <div className="space-y-4 text-white/90">
                  <div>
                    <h3 className="text-lg font-semibold text-pink-200 mb-2">Data yang Kami Kumpulkan:</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Informasi identifikasi pribadi (nama, alamat email, nomor telepon)</li>
                      <li>Informasi kontak (alamat pengiriman, alamat penagihan)</li>
                      <li>Informasi demografis (usia, jenis kelamin, lokasi)</li>
                      <li>Informasi pembelian (riwayat pembelian, preferensi produk)</li>
                      <li>Informasi teknis (alamat IP, browser, perangkat)</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-pink-200 mb-2">Cara Pengumpulan:</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Formulir pendaftaran dan checkout</li>
                      <li>Komunikasi dengan customer service</li>
                      <li>Penggunaan website dan aplikasi</li>
                      <li>Transaksi di toko fisik</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Usage */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Eye className="h-6 w-6 text-pink-400" />
                  <h2 className="text-2xl font-bold text-white">Penggunaan Data</h2>
                </div>
                <div className="space-y-4 text-white/90">
                  <p>Kami menggunakan data pribadi Anda untuk:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Memproses dan mengelola pesanan Anda</li>
                    <li>Menyediakan layanan pelanggan</li>
                    <li>Mengirim informasi produk dan promosi</li>
                    <li>Meningkatkan pengalaman berbelanja</li>
                    <li>Melakukan analisis bisnis dan penelitian pasar</li>
                    <li>Mematuhi kewajiban hukum dan peraturan</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Data Protection */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Lock className="h-6 w-6 text-pink-400" />
                  <h2 className="text-2xl font-bold text-white">Keamanan Data</h2>
                </div>
                <div className="space-y-4 text-white/90">
                  <p>
                    Kami melindungi data pribadi Anda dengan:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Enkripsi data selama transmisi dan penyimpanan</li>
                    <li>Akses terbatas ke data pribadi</li>
                    <li>System monitoring keamanan 24/7</li>
                    <li>Update rutin sistem keamanan</li>
                    <li>Training karyawan tentang keamanan data</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* User Rights */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <UserCheck className="h-6 w-6 text-pink-400" />
                  <h2 className="text-2xl font-bold text-white">Hak Anda</h2>
                </div>
                <div className="space-y-4 text-white/90">
                  <p>Sebagai pengguna, Anda memiliki hak untuk:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Mengakses data pribadi Anda</li>
                    <li>Memperbaiki data yang tidak akurat</li>
                    <li>Menghapus data pribadi Anda</li>
                    <li>Menolak pemasaran langsung</li>
                    <li>Meminta salinan data pribadi Anda</li>
                    <li>Mengajukan keluhan kepada otoritas perlindungan data</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Cookies */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Cookie className="h-6 w-6 text-pink-400" />
                  <h2 className="text-2xl font-bold text-white">Kebijakan Cookie</h2>
                </div>
                <div className="space-y-4 text-white/90">
                  <p>
                    Website kami menggunakan cookie untuk:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Menyimpan preferensi pengguna</li>
                    <li>Menganalisis traffic website</li>
                    <li>Mempersonalisasi pengalaman berbelanja</li>
                    <li>Menyediakan fitur media sosial</li>
                  </ul>
                  <p>Anda dapat mengatur cookie melalui pengaturan browser Anda.</p>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Hubungi Kami</h2>
                <div className="space-y-3 text-white/90">
                  <p>Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini, silakan hubungi:</p>
                  <p><strong>PT OTSKY STORE SERANG</strong></p>
                  <p>Email: hamidyusuf198@gmail.com</p>
                  <p>Telepon: 082382466325</p>
                  <p>Alamat: Jl. Jenderal Ahmad Yani Serang No.98, Desa/Kelurahan Sumur Pecung, Kec. Serang, Kota Serang, Provinsi Banten, Kode Pos: 42111</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/">
              <Button className="bg-pink-600 hover:bg-pink-700 text-white">
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}