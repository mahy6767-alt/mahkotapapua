'use client'

import { ArrowLeft, FileText, AlertCircle, CheckCircle, Gavel } from 'lucide-react'
import Link from 'next/link'

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">CV MAHKOTA PAPUA</h1>
                <p className="text-xs text-gray-600">Konstruksi Gedung Tempat Tinggal</p>
              </div>
            </Link>
            
            <Link 
              href="/" 
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Beranda</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gavel className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Syarat dan Ketentuan
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Syarat dan ketentuan penggunaan layanan CV MAHKOTA PAPUA untuk konstruksi gedung tempat tinggal.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <FileText className="w-6 h-6 text-blue-600 mr-3" />
                Penerimaan Syarat dan Ketentuan
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Dengan mengakses dan menggunakan layanan CV MAHKOTA PAPUA, Anda setuju untuk terikat 
                  oleh syarat dan ketentuan ini. Jika Anda tidak setuju dengan bagian mana pun dari 
                  syarat ini, Anda tidak boleh menggunakan layanan kami.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <CheckCircle className="w-6 h-6 text-blue-600 mr-3" />
                Layanan Konstruksi
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  CV MAHKOTA PAPUA menyediakan layanan konstruksi gedung tempat tinggal yang meliputi:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li><strong>Pembangunan Rumah Tinggal:</strong> Konstruksi baru sesuai desain dan spesifikasi yang disepakati</li>
                  <li><strong>Renovasi dan Perbaikan:</strong> Peningkatan atau perbaikan struktur bangunan existing</li>
                  <li><strong>Konsultasi Konstruksi:</strong> Layanan konsultasi teknis dan perencanaan proyek</li>
                  <li><strong>Manajemen Proyek:</strong> Koordinasi dan supervisi pelaksanaan konstruksi</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <AlertCircle className="w-6 h-6 text-blue-600 mr-3" />
                Kewajiban Klien
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Sebagai klien, Anda memiliki kewajiban:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Menyediakan informasi yang akurat dan lengkap tentang kebutuhan proyek</li>
                  <li>Memastikan kepemilikan atau hak atas lokasi proyek</li>
                  <li>Mengurus perizinan yang diperlukan untuk pelaksanaan konstruksi</li>
                  <li>Melakukan pembayaran sesuai dengan jadwal dan ketentuan yang disepakati</li>
                  <li>Memberikan akses yang memadai untuk pelaksanaan pekerjaan</li>
                  <li>Memberikan persetujuan tertulis untuk setiap perubahan desain atau spesifikasi</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Kewajiban CV MAHKOTA PAPUA</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  CV MAHKOTA PAPUA berkomitmen untuk:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Menyelesaikan proyek sesuai dengan standar kualitas yang disepakati</li>
                  <li>Menggunakan material yang sesuai dengan spesifikasi kontrak</li>
                  <li>Menggunakan tenaga kerja yang profesional dan berpengalaman</li>
                  <li>Mematuhi peraturan keselamatan dan kesehatan kerja (K3)</li>
                  <li>Memberikan jaminan atas pekerjaan sesuai dengan ketentuan yang berlaku</li>
                  <li>Menyediakan laporan kemajuan pekerjaan secara berkala</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Harga dan Pembayaran</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Ketentuan harga dan pembayaran meliputi:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li><strong>Penawaran Harga:</strong> Berlaku selama 30 hari sejak tanggal diterbitkan</li>
                  <li><strong>Pembayaran DP:</strong> Minimum 30% dari total nilai kontrak</li>
                  <li><strong>Pembayaran Progress:</strong> Sesuai dengan tahapan penyelesaian pekerjaan</li>
                  <li><strong>Pembayaran Akhir:</strong> Setelah seluruh pekerjaan selesai dan diserahkan</li>
                  <li><strong>Perubahan Harga:</strong> Hanya berlaku dengan persetujuan tertulis kedua belah pihak</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Jangka Waktu Pengerjaan</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Ketentuan waktu pelaksanaan proyek:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Waktu pengerjaan dihitung sejak tanggal mulai kerja yang disepakati</li>
                  <li>Keterlambatan karena cuaca buruk atau force majeure tidak menjadi tanggung jawab kami</li>
                  <li>Perubahan desain atau tambahan pekerjaan dapat mempengaruhi jangka waktu</li>
                  <li>Keterlambatan pembayaran dapat menunda pelaksanaan pekerjaan</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Garansi dan Pemeliharaan</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  CV MAHKOTA PAPUA memberikan garansi sebagai berikut:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li><strong>Garansi Struktur:</strong> 1 tahun untuk kebocoran atap dan retak struktur</li>
                  <li><strong>Garansi Pekerjaan:</strong> 6 bulan untuk cacat material dan pemasangan</li>
                  <li>Garansi tidak berlaku untuk kerusakan akibat bencana alam atau kesalahan pemeliharaan</li>
                  <li>Klaim garansi harus diajukan secara tertulis dengan bukti yang valid</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Pembatalan Kontrak</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Ketentuan pembatalan kontrak:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li><strong>Pembatalan oleh Klien:</strong> Biaya pembatalan sebesar 20% dari nilai kontrak</li>
                  <li><strong>Pembatalan oleh CV MAHKOTA PAPUA:</strong> Pengembalian pembayaran yang telah dilakukan</li>
                  <li>Pembatalan harus dilakukan secara tertulis minimal 14 hari sebelumnya</li>
                  <li>Pihak yang melanggar ketentuan pembatalan wajib membayar ganti rugi</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Penyelesaian Sengketa</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Setiap sengketa yang timbul dari kontrak ini akan diselesaikan melalui:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Musyawarah dan mufakat terlebih dahulu</li>
                  <li>Mediasi melalui pihak ketiga yang netral</li>
                  <li>Penyelesaian melalui pengadilan di Jayapura</li>
                  <li>Segala biaya penyelesaian sengketa ditanggung oleh pihak yang kalah</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Kekayaan Intelektual</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600">
                  Semua desain, gambar teknis, dan dokumen yang dibuat oleh CV MAHKOTA PAPUA 
                  merupakan kekayaan intelektual perusahaan dan tidak boleh digunakan untuk proyek lain 
                  tanpa izin tertulis.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Force Majeure</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600">
                  CV MAHKOTA PAPUA tidak bertanggung jawab atas keterlambatan atau kegagalan 
                  pelaksanaan kontrak akibat kejadian di luar kendali kami, termasuk tetapi tidak terbatas pada: 
                  bencana alam, perang, kerusuhan, pemogokan, atau perubahan peraturan pemerintah.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Perubahan Syarat dan Ketentuan</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600">
                  CV MAHKOTA PAPUA berhak mengubah syarat dan ketentuan ini dari waktu ke waktu. 
                  Perubahan akan diberitahukan melalui website atau email. Penggunaan layanan 
                  setelah perubahan dianggap sebagai penerimaan terhadap syarat yang baru.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Kontak Kami</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Untuk pertanyaan lebih lanjut mengenai syarat dan ketentuan ini, silakan hubungi kami:
                </p>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <div className="space-y-3">
                    <div>
                      <strong className="text-gray-900">Email:</strong>
                      <span className="text-gray-600 ml-2">legal@cvmahkotapapua.com</span>
                    </div>
                    <div>
                      <strong className="text-gray-900">Telepon:</strong>
                      <span className="text-gray-600 ml-2">085285703515</span>
                    </div>
                    <div>
                      <strong className="text-gray-900">Alamat:</strong>
                      <span className="text-gray-600 ml-2">
                        JALAN SOSIAL PADANG BULAN, Kel. Hedam, Kec. Heram, Kota Jayapura, Prov. Papua
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 sm:px-6 lg:px-8 mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold">CV MAHKOTA PAPUA</h3>
              <p className="text-xs text-gray-400">Konstruksi Gedung Tempat Tinggal</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            &copy; 2024 CV MAHKOTA PAPUA. All rights reserved.
          </p>
          <div className="flex justify-center space-x-6 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/" className="text-gray-400 hover:text-white transition-colors">
              Beranda
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}