'use client'

import { ArrowLeft, Shield, Eye, Lock, UserCheck } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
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
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Kebijakan Privasi
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              CV MAHKOTA PAPUA berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda.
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
                <Eye className="w-6 h-6 text-blue-600 mr-3" />
                Informasi yang Kami Kumpulkan
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  CV MAHKOTA PAPUA dapat mengumpulkan informasi pribadi Anda dalam berbagai cara, termasuk:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li><strong>Informasi Identifikasi Pribadi:</strong> Nama, alamat email, nomor telepon, alamat fisik</li>
                  <li><strong>Informasi Profesional:</strong> Pekerjaan, perusahaan, informasi proyek konstruksi</li>
                  <li><strong>Informasi Teknis:</strong> Alamat IP, data penggunaan website, cookie, dan data teknis lainnya</li>
                  <li><strong>Informasi Komunikasi:</strong> Pesan email, percakapan telepon, formulir kontak</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <UserCheck className="w-6 h-6 text-blue-600 mr-3" />
                Penggunaan Informasi
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Kami menggunakan informasi yang dikumpulkan untuk:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Menyediakan layanan konstruksi dan konsultasi yang diminta</li>
                  <li>Mengkomunikasikan informasi proyek dan penawaran harga</li>
                  <li>Meningkatkan kualitas layanan dan pengalaman pelanggan</li>
                  <li>Mengirim informasi penting terkait proyek konstruksi</li>
                  <li>Mematuhi kewajiban hukum dan peraturan yang berlaku</li>
                  <li>Melakukan analisis untuk meningkatkan layanan kami</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Lock className="w-6 h-6 text-blue-600 mr-3" />
                Keamanan Data
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  CV MAHKOTA PAPUA berkomitmen untuk melindungi keamanan informasi pribadi Anda dengan:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Menggunakan enkripsi data yang sesuai dengan standar industri</li>
                  <li>Membatasi akses data hanya kepada personel yang berwenang</li>
                  <li>Melakukan pembaruan keamanan sistem secara berkala</li>
                  <li>Menerapkan prosedur backup dan recovery data</li>
                  <li>Melatih staf tentang praktik keamanan data yang baik</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Berbagi Informasi</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Kami tidak menjual, memperdagangkan, atau menyewakan informasi pribadi Anda kepada pihak ketiga. 
                  Informasi Anda hanya dapat dibagikan dalam kondisi berikut:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Dengan persetujuan eksplisit dari Anda</li>
                  <li>Kepada mitra konstruksi yang terlibat dalam proyek Anda</li>
                  <li>Untuk mematuhi hukum, peraturan, atau proses hukum</li>
                  <li>Untuk melindungi hak, properti, atau keselamatan CV MAHKOTA PAPUA atau pelanggan kami</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Hak Anda Sebagai Pengguna</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Sebagai pemilik data, Anda memiliki hak untuk:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Mengakses informasi pribadi yang kami simpan tentang Anda</li>
                  <li>Memperbarui atau mengoreksi informasi yang tidak akurat</li>
                  <li>Menghapus informasi pribadi Anda (dengan batasan tertentu)</li>
                  <li>Menolak atau membatasi pemrosesan data Anda</li>
                  <li>Meminta salinan data pribadi Anda</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookie dan Teknologi Pelacakan</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Website kami menggunakan cookie untuk:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Meningkatkan pengalaman pengguna</li>
                  <li>Menganalisis traffic dan penggunaan website</li>
                  <li>Menyimpan preferensi pengguna</li>
                  <li>Menyediakan konten yang relevan</li>
                </ul>
                <p className="text-gray-600 mt-4">
                  Anda dapat mengatur browser untuk menolak cookie atau memberi tahu saat cookie dikirim.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Penyimpanan Data</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600">
                  Informasi pribadi Anda akan disimpan selama diperlukan untuk tujuan pengumpulan data atau 
                  sesuai dengan periode retensi yang ditetapkan oleh peraturan yang berlaku. Setelah periode tersebut, 
                  data akan dihapus atau dianonimkan secara aman.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Perubahan Kebijakan Privasi</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600">
                  CV MAHKOTA PAPUA dapat memperbarui kebijakan privasi ini dari waktu ke waktu. Perubahan akan 
                  diberitahukan melalui website atau email. Kami menyarankan Anda untuk meninjau kebijakan ini 
                  secara berkala untuk tetap mendapatkan informasi tentang bagaimana kami melindungi data Anda.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Kontak Kami</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Jika Anda memiliki pertanyaan tentang kebijakan privasi ini atau praktik data kami, 
                  silakan hubungi kami:
                </p>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <div className="space-y-3">
                    <div>
                      <strong className="text-gray-900">Email:</strong>
                      <span className="text-gray-600 ml-2">privacy@cvmahkotapapua.com</span>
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
              <Shield className="w-6 h-6 text-white" />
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