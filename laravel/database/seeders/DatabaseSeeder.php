<?php

namespace Database\Seeders;

use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $alice = User::updateOrCreate(
            ['email' => 'alice@example.com'],
            [
                'name' => 'Alice Pratama',
                'password' => Hash::make('password123'),
            ]
        );

        $budi = User::updateOrCreate(
            ['email' => 'budi@example.com'],
            [
                'name' => 'Budi Santoso',
                'password' => Hash::make('password123'),
            ]
        );

        $posts = [
            [
                'user_id' => $budi->id,
                'title' => 'Teknologi Pertanian Modern Bantu Petani Meningkatkan Hasil Produksi',
                'content' => 'Pemanfaatan teknologi modern mulai memberikan peluang baru bagi sektor pertanian Indonesia. Penggunaan sensor kelembapan tanah, sistem irigasi otomatis, dan pemantauan tanaman berbasis digital dapat membantu petani mengelola lahan secara lebih efisien serta meningkatkan produktivitas hasil pertanian.',
                'created_at' => '2026-12-03 11:58:47',
            ],
            [
                'user_id' => $alice->id,
                'title' => 'Pemanfaatan Teknologi dalam Pendidikan Dorong Metode Pembelajaran Modern',
                'content' => 'Institusi pendidikan mulai mengintegrasikan teknologi digital dalam kegiatan belajar mengajar. Penggunaan platform pembelajaran daring, aplikasi interaktif, dan kecerdasan buatan memberikan alternatif bagi tenaga pendidik untuk menyampaikan materi secara lebih efektif sekaligus meningkatkan keterlibatan siswa.',
                'created_at' => '2026-12-03 11:58:47',
            ],
            [
                'user_id' => $budi->id,
                'title' => 'Ancaman Kejahatan Siber Meningkat, Masyarakat Diminta Lebih Waspada',
                'content' => 'Meningkatnya aktivitas digital turut menghadirkan berbagai risiko keamanan siber, seperti phishing, pencurian identitas, dan penipuan daring. Masyarakat diimbau menggunakan kata sandi yang kuat, mengaktifkan autentikasi multifaktor, serta tidak sembarangan membuka tautan atau membagikan informasi pribadi kepada pihak yang tidak dikenal.',
                'created_at' => '2026-12-03 11:58:47',
            ],
            [
                'user_id' => $budi->id,
                'title' => 'Energi Surya Berpotensi Menjadi Solusi Kebutuhan Listrik Masa Depan',
                'content' => 'Pemanfaatan energi surya semakin mendapat perhatian sebagai alternatif sumber energi ramah lingkungan. Teknologi panel surya memungkinkan masyarakat dan sektor industri menghasilkan listrik dengan memanfaatkan sinar matahari. Pengembangan infrastruktur serta penurunan biaya teknologi diharapkan dapat mempercepat penggunaan energi terbarukan.',
                'created_at' => '2026-12-03 11:58:47',
            ],
            [
                'user_id' => $budi->id,
                'title' => 'Generasi Muda Didorong Aktif Berolahraga untuk Meningkatkan Prestasi Nasional',
                'content' => 'Pengembangan minat olahraga di kalangan generasi muda menjadi salah satu upaya membangun sumber daya manusia yang sehat dan berprestasi. Pembinaan atlet sejak usia dini, penyediaan fasilitas olahraga, serta penyelenggaraan kompetisi di berbagai daerah diharapkan dapat melahirkan atlet berbakat yang mampu bersaing di tingkat nasional maupun internasional.',
                'created_at' => '2026-12-03 11:58:47',
            ],
            [
                'user_id' => $budi->id,
                'title' => 'Pemanfaatan Kecerdasan Buatan Mulai Mengubah Dunia Kerja',
                'content' => 'Perkembangan kecerdasan buatan atau Artificial Intelligence (AI) membawa perubahan besar dalam dunia kerja. Berbagai perusahaan mulai menggunakan teknologi ini untuk membantu analisis data, otomatisasi administrasi, hingga meningkatkan produktivitas karyawan. Meski demikian, pekerja dituntut terus meningkatkan keterampilan agar mampu beradaptasi dengan perubahan teknologi.',
                'created_at' => '2026-12-03 11:58:47',
            ],
            [
                'user_id' => $alice->id,
                'title' => 'Indonesia Percepat Transformasi Digital untuk Meningkatkan Pelayanan Publik',
                'content' => 'Pemerintah Indonesia terus mendorong transformasi digital melalui pengembangan layanan berbasis teknologi informasi di berbagai instansi. Langkah ini bertujuan meningkatkan efisiensi administrasi, mempercepat pelayanan kepada masyarakat, serta menciptakan sistem pemerintahan yang lebih transparan dan terintegrasi.',
                'created_at' => '2026-12-03 11:58:47',
            ],
            [
                'user_id' => $alice->id,
                'title' => 'UMKM Mulai Manfaatkan Platform Digital untuk Memperluas Pasar',
                'content' => 'Pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) semakin memanfaatkan platform digital untuk memasarkan produk mereka. Penggunaan marketplace dan media sosial dinilai mampu menjangkau konsumen yang lebih luas, meningkatkan penjualan, serta membuka peluang pertumbuhan bisnis di tengah persaingan pasar.',
                'created_at' => '2026-12-03 11:58:47',
            ],
            [
                'user_id' => $budi->id,
                'title' => 'Pengembangan Transportasi Publik Diharapkan Mengurangi Kemacetan Perkotaan',
                'content' => 'Peningkatan kualitas transportasi publik menjadi salah satu solusi untuk mengatasi kemacetan di kawasan perkotaan. Pemerintah dan penyedia layanan transportasi terus didorong meningkatkan kenyamanan, ketepatan waktu, serta integrasi antarmoda agar masyarakat semakin tertarik menggunakan transportasi umum.',
                'created_at' => '2026-12-03 11:58:47',
            ],
            [
                'user_id' => $alice->id,
                'title' => 'Kecelakaan di Desa Sukamaju',
                'content' => 'Korban asal Desa Sukamaju di Boyolali (3 Desember 2026): Kecelakaan lalu lintas maut terjadi di Jalan Solo–Semarang (dekat SPBU) dengan korban meninggal dunia tercatat sebagai warga Kampung Bojong Lio, Desa Sukamaju, menurut data Satlantas Polres Boyolali Tragis.',
                'created_at' => '2026-12-03 16:05:11',
            ],
            [
                'user_id' => $alice->id,
                'title' => 'Kesadaran Masyarakat terhadap Pengelolaan Sampah Plastik Terus Ditingkatkan',
                'content' => 'Berbagai komunitas lingkungan mengajak masyarakat mengurangi penggunaan plastik sekali pakai melalui kampanye pengelolaan sampah. Upaya tersebut dilakukan dengan mendorong penggunaan produk ramah lingkungan, pemilahan sampah, serta penerapan prinsip daur ulang untuk mengurangi pencemaran lingkungan.',
                'created_at' => '2026-12-04 11:35:31',
            ],
            [
                'user_id' => $alice->id,
                'title' => 'Otomatisasi Industri Menjadi Strategi Perusahaan Meningkatkan Produktivitas',
                'content' => 'Perkembangan teknologi otomatisasi mendorong perusahaan manufaktur mulai mengadopsi sistem produksi berbasis sensor, robotika, dan Internet of Things (IoT). Penerapan teknologi tersebut memungkinkan proses produksi dipantau secara real-time, mengurangi kesalahan operasional, serta meningkatkan efisiensi penggunaan sumber daya.',
                'created_at' => '2026-12-04 11:37:58',
            ],
            [
                'user_id' => $budi->id,
                'title' => 'Transaksi Perbankan Digital Semakin Diminati Masyarakat',
                'content' => 'Layanan perbankan digital semakin memudahkan masyarakat melakukan berbagai transaksi keuangan tanpa harus mengunjungi kantor cabang. Fitur transfer, pembayaran tagihan, hingga pembukaan rekening dapat dilakukan melalui aplikasi. Namun, pengguna tetap diingatkan untuk menjaga kerahasiaan data dan menghindari penipuan berkedok layanan perbankan.',
                'created_at' => '2026-12-04 11:50:45',
            ],
            [
                'user_id' => $budi->id,
                'title' => 'Persaingan Dunia Kerja Mendorong Pencari Kerja Meningkatkan Kompetensi',
                'content' => 'Persaingan mendapatkan pekerjaan semakin menuntut pencari kerja memiliki keterampilan yang sesuai dengan kebutuhan industri. Selain pendidikan formal, kemampuan komunikasi, pemecahan masalah, penguasaan teknologi, dan pengalaman proyek menjadi faktor penting dalam proses rekrutmen. Pelatihan profesional juga menjadi salah satu cara meningkatkan daya saing tenaga kerja.',
                'created_at' => '2026-12-04 11:51:26',
            ],
            [
                'user_id' => $budi->id,
                'title' => 'Destinasi Wisata Daerah Memiliki Peluang Besar Menarik Wisatawan',
                'content' => 'Keindahan alam dan kekayaan budaya di berbagai daerah Indonesia memiliki potensi besar untuk dikembangkan menjadi destinasi wisata unggulan. Peningkatan fasilitas, akses transportasi, serta promosi melalui media digital diharapkan dapat menarik lebih banyak wisatawan sekaligus memberikan dampak ekonomi bagi masyarakat setempat.',
                'created_at' => '2026-12-04 11:54:39',
            ],
        ];

        foreach ($posts as $postData) {
            Post::create([
                'user_id' => $postData['user_id'],
                'title' => $postData['title'],
                'content' => $postData['content'],
                'created_at' => $postData['created_at'],
                'updated_at' => $postData['created_at'],
            ]);
        }
    }
}