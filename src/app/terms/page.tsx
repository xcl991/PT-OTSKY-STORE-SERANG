'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, FileText, ShoppingCart, AlertCircle, CheckCircle, Gavel, Shield } from 'lucide-react'
import Link from 'next/link'

export default function TermsAndConditions() {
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
              Terms and Conditions
            </h1>
            <p className="text-xl text-pink-100">
              Syarat dan Ketentuan PT OTSKY STORE SERANG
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
                  <FileText className="h-6 w-6 text-pink-400" />
                  <h2 className="text-2xl font-bold text-white">Pengantar</h2>
                </div>
                <p className="text-white/90 leading-relaxed">
                  Selamat datang di PT OTSKY STORE SERANG. Syarat dan Ketentuan ini mengatur penggunaan 
                  layanan kami, termasuk pembelian produk melalui website dan toko fisik kami. Dengan menggunakan 
                  layanan kami, Anda setuju untuk mematuhi syarat dan ketentuan ini.
                </p>
              </CardContent>
            </Card>

            {/* General Terms */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Gavel className="h-6 w-6 text-pink-400" />
                  <h2 className="text-2xl font-bold text-white">Ketentuan Umum</h2>
                </div>
                <div className="space-y-4 text-white/90">
                  <div>
                    <h3 className="text-lg font-semibold text-pink-200 mb-2">Definisi:</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li><strong>"Perusahaan"</strong> adalah PT OTSKY STORE SERANG</li>
                      <li><strong>"Pelanggan"</strong> adalah individu atau entitas yang membeli produk dari kami</li>
                      <li><strong>"Produk"</strong> adalah semua barang pakaian yang dijual oleh Perusahaan</li>
                      <li><strong>"Layanan"</strong> adalah semua layanan yang disediakan oleh Perusahaan</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-pink-200 mb-2">Penerimaan Syarat:</h3>
                    <p>Dengan menggunakan layanan kami, Anda menyatakan bahwa:</p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Anda berusia minimal 18 tahun atau memiliki izin orang tua</li>
                      <li>Anda memiliki kapasitas hukum untuk mengikat kontrak</li>
                      <li>Anda telah membaca, memahami, dan menyetujui syarat ini</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Products and Services */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <ShoppingCart className="h-6 w-6 text-pink-400" />
                  <h2 className="text-2xl font-bold text-white">Produk dan Layanan</h2>
                </div>
                <div className="space-y-4 text-white/90">
                  <div>
                    <h3 className="text-lg font-semibold text-pink-200 mb-2">Ketersediaan Produk:</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Semua produk tersedia selama stok masih ada</li>
                      <li>Kami berhak mengubah ketersediaan produk tanpa pemberitahuan sebelumnya</li>
                      <li>Harga produk dapat berubah sewaktu-waktu</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-pink-200 mb-2">Deskripsi Produk:</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Kami berusaha menyajikan deskripsi produk yang akurat</li>
                      <li>Warna produk mungkin sedikit berbeda karena monitor</li>
                      <li>Ukuran produk mengikuti standar masing-masing merek</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Ordering and Payment */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <CheckCircle className="h-6 w-6 text-pink-400" />
                  <h2 className="text-2xl font-bold text-white">Pemesanan dan Pembayaran</h2>
                </div>
                <div className="space-y-4 text-white/90">
                  <div>
                    <h3 className="text-lg font-semibold text-pink-200 mb-2">Proses Pemesanan:</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Pilih produk yang diinginkan</li>
                      <li>Masukkan informasi pengiriman yang lengkap</li>
                      <li>Pilih metode pembayaran yang tersedia</li>
                      <li>Konfirmasi pesanan dan selesaikan pembayaran</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-pink-200 mb-2">Metode Pembayaran:</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Transfer bank (BCA, Mandiri, BNI, BRI)</li>
                      <li>E-wallet (GoPay, OVO, Dana)</li>
                      <li>Pembayaran tunai di toko fisik</li>
                      <li>Pembayaran COD (Cash on Delivery) untuk area tertentu</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shipping and Delivery */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <AlertCircle className="h-6 w-6 text-pink-400" />
                  <h2 className="text-2xl font-bold text-white">Pengiriman dan Pengembalian</h2>
                </div>
                <div className="space-y-4 text-white/90">
                  <div>
                    <h3 className="text-lg font-semibold text-pink-200 mb-2">Pengiriman:</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Pengiriman menggunakan jasa ekspedisi terpercaya</li>
                      <li>Estimasi waktu pengiriman 1-7 hari kerja</li>
                      <li>Biaya pengiriman ditanggung pembeli</li>
                      <li>Resi pengiriman akan dikirimkan via email/WhatsApp</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-pink-200 mb-2">Kebijakan Pengembalian:</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Pengembalian dapat dilakukan dalam 7 hari setelah penerimaan barang</li>
                      <li>Produk harus dalam kondisi asli, belum dipakai, dan tag masih terpasang</li>
                      <li>Biaya pengembalian ditanggung pembeli</li>
                      <li>Pengembalian uang akan diproses dalam 3-5 hari kerja</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Intellectual Property */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Shield className="h-6 w-6 text-pink-400" />
                  <h2 className="text-2xl font-bold text-white">Hak Kekayaan Intelektual</h2>
                </div>
                <div className="space-y-4 text-white/90">
                  <p>
                    Semua konten di website kami, termasuk namun tidak terbatas pada:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Logo dan merek dagang PT OTSKY STORE SERANG</li>
                    <li>Foto produk dan gambar</li>
                    <li>Teks dan deskripsi produk</li>
                    <li>Desain website dan tata letak</li>
                  </ul>
                  <p>
                    Dilindungi oleh hak cipta dan hak kekayaan intelektual lainnya. 
                    Tidak diperbolehkan menggunakan, menyalin, atau mendistribusikan konten kami tanpa izin tertulis.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Limitation of Liability */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Batasan Tanggung Jawab</h2>
                <div className="space-y-4 text-white/90">
                  <p>
                    PT OTSKY STORE SERANG tidak bertanggung jawab atas:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Kerugian tidak langsung, insidental, atau konsekuensial</li>
                    <li>Keterlambatan pengiriman yang disebabkan oleh pihak ketiga</li>
                    <li>Kesalahan penggunaan produk oleh pelanggan</li>
                    <li>Gangguan teknis atau server maintenance</li>
                  </ul>
                  <p>
                    Tanggung jawab maksimum kami sebatas pengembalian harga pembelian produk.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Governing Law */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Hukum yang Berlaku</h2>
                <div className="space-y-4 text-white/90">
                  <p>
                    Syarat dan Ketentuan ini diatur oleh hukum Republik Indonesia. 
                    Setiap sengketa yang timbul dari penggunaan layanan kami akan diselesaikan melalui:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Musyawarah untuk mencapai kesepakatan damai</li>
                    <li>Mediasi melalui lembaga yang disetujui kedua belah pihak</li>
                    <li>Pengadilan Negeri Serang sebagai yurisdiksi utama</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Hubungi Kami</h2>
                <div className="space-y-3 text-white/90">
                  <p>Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini, silakan hubungi:</p>
                  <p><strong>PT OTSKY STORE SERANG</strong></p>
                  <p>Email: hamidyusuf198@gmail.com</p>
                  <p>Telepon: 082382466325</p>
                  <p>Alamat: Jl. Jenderal Ahmad Yani Serang No.98, Desa/Kelurahan Sumur Pecung, Kec. Serang, Kota Serang, Provinsi Banten, Kode Pos: 42111</p>
                  <p>NIB: 1405250127239</p>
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