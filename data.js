// Data Siswa Resmi XII TBKR 1 SMKN 2 Pangkep
const STUDENTS_DATA = [
    { no: 1, nis: "240267", nama: "ADITYA WARMAN", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 2, nis: "240305", nama: "AIDIL AQSA WAHYUDDIN", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 3, nis: "240238", nama: "ARIL", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 4, nis: "240308", nama: "ASWAN ASWAR", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 5, nis: "240342", nama: "BATARA UCIHA AUGHIE", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 6, nis: "240309", nama: "FIRMANSYAH", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 7, nis: "240311", nama: "HAERUL", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 8, nis: "240314", nama: "M. IKBAL NUR", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 9, nis: "240350", nama: "M. ZAKY FAUZAN", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 10, nis: "240386", nama: "MARSUQ WAL IKRAM", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 11, nis: "240317", nama: "MUH. ALIM DERMAWAN. B", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 12, nis: "240282", nama: "MUH. FAJAR", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 13, nis: "240320", nama: "MUH. GAZY GHIFARI", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 14, nis: "240286", nama: "MUH. REYHAN", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 15, nis: "240255", nama: "MUHAMMAD ALIF", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 16, nis: "240290", nama: "MUHAMMAD ARDYANSYA", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 17, nis: "240325", nama: "MUHAMMAD BAGUS ABDILLAH", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 18, nis: "240292", nama: "MUHAMMAD RISMAN", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 19, nis: "240294", nama: "RAHMAT AKBAR", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 20, nis: "240265", nama: "RISAL", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 21, nis: "240299", nama: "SAWAL", jk: "L", pass: "1234", kelas: "XII TBKR 1" }
];

// 4 Elemen Utama & 17 Tujuan Pembelajaran sesuai Modul & CP/ATP
const MODUL_ELEMEN = [
    {
        id: "elemen1",
        kode: "ELEMEN 1",
        judul: "Panel Bodi dan Rangka",
        cp: "Peserta didik mampu memahami klasifikasi konstruksi bodi kendaraan, menganalisis efek tumbukan, estimasi kerusakan, pelepasan/pemasangan dan perbaikan ringan panel bodi, pengelasan panel, pengukuran dimensi panel utama, pendempulan, serta merancang panel baja/fiberglass dengan CAD sesuai POS dan K3LH.",
        tps: [
            {
                kode: "TP 1.1",
                judul: "Memahami POS, K3LH dan Penggunaan APD",
                ringkasan: [
                    "POS (Prosedur Operasional Standar): Pedoman tertulis agar pekerjaan aman, konsisten, dan sesuai standar pabrikan.",
                    "K3LH: Keselamatan dan Kesehatan Kerja serta Lingkungan Hidup untuk mencegah kecelakaan dan pencemaran limbah bengkel.",
                    "APD Wajib: Safety helmet, safety shoes, safety goggles, sarung tangan kerja, respirator/masker kimia, ear plug/muff, dan wearpack.",
                    "Potensi Bahaya: Mekanis (benda tajam), listrik (korsleting), kimia (uap cat/thinner), fisik (kebisingan/debu), dan lingkungan."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Pengenalan+K3+dan+APD+di+bengkel+otomotif"
            },
            {
                kode: "TP 1.2",
                judul: "Mengklasifikasi Konstruksi Panel Bodi dan Rangka",
                ringkasan: [
                    "Body on Frame: Rangka terpisah sebagai penopang utama (kuat, digunakan pada kendaraan niaga/SUV).",
                    "Monocoque / Unibody: Bodi dan rangka menyatu (lebih ringan, aerodinamis, umum pada mobil penumpang).",
                    "Komponen Utama: Hood (kap mesin), Fender, Door, Roof, Quarter panel, Trunk lid, Bumper, Rocker panel.",
                    "Material Bodi: Baja, Aluminium, Fiberglass (komposit), dan Plastik otomotif."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Unibody+vs+Body+on+Frame+konstruksi+bodi+mobil"
            },
            {
                kode: "TP 1.3",
                judul: "Pelepasan, Pemasangan & Perbaikan Ringan Panel Bodi",
                ringkasan: [
                    "Jenis Kerusakan: Dent (penyok), Scratch (goresan), Crack (retak), Corrosion (korosi), dan Deformasi.",
                    "Peralatan Utama: Body hammer, dolly, panel stand, clamp, serta alat pemeriksaan celah panel.",
                    "Prinsip Kerja: Identifikasi sambungan/pengunci sebelum melepas; periksa kesimetrisan dan celah antarpanel saat memasang."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Dasar+perbaikan+panel+bodi+kendaraan+hammer+dolly"
            },
            {
                kode: "TP 1.4",
                judul: "Merancang & Membuat Panel (Baja, Fiberglass & CAD)",
                ringkasan: [
                    "Tahapan Perancangan: Identifikasi kebutuhan → sketsa → pemilihan material → gambar teknik/CAD → prototipe → evaluasi.",
                    "Panel Fiberglass: Komposit serat kaca dan resin (ringan, tahan karat, butuh APD pernapasan khusus).",
                    "Aplikasi CAD: AutoCAD, SolidWorks, Fusion 360, atau Inventor untuk presisi dimensi komponen."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Pengenalan+desain+CAD+otomotif+panel+fiberglass"
            },
            {
                kode: "TP 1.5",
                judul: "Mengevaluasi Penggantian & Pengukuran Dimensi Rangka",
                ringkasan: [
                    "Alat Ukur: Mistar baja, jangka sorong, meteran, feeler gauge (celah), frame measuring system, dan laser measuring system.",
                    "Aspek Pemeriksaan: Kelurusan rangka, jarak titik referensi diagonal, celah pintu/kap mesin, serta posisi lubang baut."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Automotive+body+frame+measuring+mengukur+celah+panel"
            }
        ]
    },
    {
        id: "elemen2",
        kode: "ELEMEN 2",
        judul: "Kelistrikan Bodi dan Aksesori",
        cp: "Peserta didik mampu menganalisa gangguan pada sistem lampu otomotif, power window, central lock, wiper, mirror, sunroof, mengevaluasi kinerja kelistrikan bodi, serta pemasangan aksesori trim/body kit sesuai POS dan K3LH.",
        tps: [
            {
                kode: "TP 2.1",
                judul: "Memahami Gangguan Sistem Kelistrikan Bodi & Aksesori",
                ringkasan: [
                    "Komponen Utama: Baterai, Fuse (sekring pengaman arus berlebih), Relay, Switch, Wiring harness, Motor listrik, dan ECU/Control Module.",
                    "Jenis Sistem: Sistem penerangan (lampu), Power Window, Central Lock, Wiper, Electric Mirror, dan Sunroof."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Tutorial+sistem+lampu+kendaraan+kelistrikan+bodi"
            },
            {
                kode: "TP 2.2",
                judul: "Menganalisis Gangguan Kelistrikan Bodi & Aksesori",
                ringkasan: [
                    "Urutan Analisis: Identifikasi keluhan → amati gejala → baca wiring diagram → cek sekring/relay/konektor → ukur tegangan dengan multimeter.",
                    "Catatan Keselamatan: Sistem Airbag (SRS) tidak boleh diukur sembarangan tanpa prosedur khusus pabrikan."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Power+window+and+central+lock+circuit+troubleshooting"
            },
            {
                kode: "TP 2.3",
                judul: "Melaksanakan Pelepasan & Pemasangan Kelistrikan Bodi",
                ringkasan: [
                    "Prosedur Aman: Lepas terminal negatif baterai sebelum membongkar komponen kelistrikan bertegangan.",
                    "Peralatan: Multimeter, scan tool, fuse tester, wiring diagram, dan hand tools."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Wiper+circuit+and+power+door+lock+installation"
            },
            {
                kode: "TP 2.4",
                judul: "Mengevaluasi Kinerja Kelistrikan Bodi & Aksesori",
                ringkasan: [
                    "Kriteria Evaluasi: Intensitas cahaya lampu, kecepatan naik-turun kaca power window, keserentakan central lock, serta posisi parkir wiper.",
                    "Dokumentasi: Mencatat hasil pemeriksaan pada tabel evaluasi fungsi kelistrikan."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Interior+lighting+and+automotive+electrical+inspection"
            }
        ]
    },
    {
        id: "elemen3",
        kode: "ELEMEN 3",
        judul: "Pengecatan Bodi Kendaraan",
        cp: "Peserta didik mampu memahami prosedur persiapan panel, pemakaian bodi sealer, persiapan alat & bahan, metode pendempulan, surfacer, masking, color matching, color mixing, touch up, pengecatan plastik, mengatasi kegagalan pengecatan, serta polishing & coating.",
        tps: [
            {
                kode: "TP 3.1",
                judul: "Memahami Prosedur & Struktur Lapisan Pengecatan Bodi",
                ringkasan: [
                    "Struktur Lapisan Cat: 1. Substrate (panel dasar) → 2. Primer (daya lekat & anti karat) → 3. Surfacer (perata permukaan) → 4. Basecoat (warna) → 5. Clearcoat (pelindung & kilap).",
                    "Jenis Cat: Solid, Metallic (partikel logam), Pearl (pigmen mutiara), dan Matte (doff)."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Pengenalan+proses+pengecatan+bodi+kendaraan+lapisan+cat"
            },
            {
                kode: "TP 3.2",
                judul: "Identifikasi Persiapan Material & Peralatan Pengecatan",
                ringkasan: [
                    "Material: Body filler (dempul), primer, surfacer, basecoat, clearcoat, thinner/reducer, degreaser (pembersih minyak), dan masking tape.",
                    "Peralatan: Spray gun, kompresor udara (dilengkapi air filter/regulator), spray booth, dan viscosity cup.",
                    "Masking: Menutup bagian kaca, ban, lampu, dan trim agar tidak terkena kabut cat (overspray)."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Automotive+masking+process+and+paint+preparation"
            },
            {
                kode: "TP 3.3",
                judul: "Menerapkan Prosedur & Metode Pengecatan Bodi",
                ringkasan: [
                    "Pengecatan Panel Plastik: Wajib menggunakan adhesion promoter agar lapisan cat melekat kuat pada plastik.",
                    "Polishing vs Coating: Polishing menyempurnakan permukaan & menghilangkan cacat ringan; Coating memberi lapisan proteksi jangka panjang."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Proses+pendempulan+surfacer+dan+polishing+bodi+mobil"
            },
            {
                kode: "TP 3.4",
                judul: "Evaluasi Color Matching & Mengatasi Kegagalan Pengecatan",
                ringkasan: [
                    "Color Matching & Mixing: Menyesuaikan warna cat baru berdasarkan kode warna kendaraan dan pencahayaan standar.",
                    "Jenis Cacat Cat: Orange peel (kulit jeruk), Runs/sagging (cat meleleh), Fish eye (cekungan akibat kontaminasi minyak/silikon), Blistering (gelembung), dan Dust contamination."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Color+matching+automotive+paint+and+paint+defects"
            }
        ]
    },
    {
        id: "elemen4",
        kode: "ELEMEN 4",
        judul: "Interior Bodi Kendaraan",
        cp: "Peserta didik mampu melaksanakan pelepasan, pemasangan dan perawatan kaca, kaca film, plafon (headliner), trimming, merancang pembuatan cover jok, dashboard, sabuk pengaman, serta karpet bodi sesuai POS dan K3LH.",
        tps: [
            {
                kode: "TP 4.1",
                judul: "Memahami Prosedur Pelepasan, Pemasangan & Perawatan Interior",
                ringkasan: [
                    "Komponen Interior: Dashboard, door trim, headliner (plafon), seat (jok), carpet, seat belt, windshield, dan console.",
                    "Material Interior: Kain (fabric), kulit asli, kulit sintetis, plastik otomotif, dan busa."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Pengenalan+komponen+dan+perawatan+interior+mobil"
            },
            {
                kode: "TP 4.2",
                judul: "Melaksanakan Bongkar Pasang & Perawatan Interior",
                ringkasan: [
                    "Jenis Kaca: Laminated glass (kaca depan, menahan pecahan agar tidak berhamburan) vs Tempered glass (kaca samping/belakang, pecah menjadi butiran kecil).",
                    "Kaca Film: Mengurangi panas matahari, silau, serta menjaga privasi kabin.",
                    "Keselamatan Dashboard & Seat Belt: Perhatikan konektor airbag pada dashboard dan mekanisme retractor/pretensioner sabuk pengaman."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Pemasangan+kaca+film+dan+perbaikan+plafon+mobil"
            },
            {
                kode: "TP 4.3",
                judul: "Merancang Pembuatan Cover Jok Kendaraan",
                ringkasan: [
                    "Tahapan Desain Cover Jok: Ukur dimensi jok → sketsa desain → pilih bahan (kulit sintetis/kain) → buat pola → menjahit → evaluasi.",
                    "Aspek Keselamatan: Pada jok yang dilengkapi Side Airbag, jahitan dan bahan cover tidak boleh menghalangi pengembangan airbag."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Desain+cover+jok+mobil+dan+pola+upholstery"
            },
            {
                kode: "TP 4.4",
                judul: "Mengevaluasi Penerapan Pelepasan & Pemasangan Interior",
                ringkasan: [
                    "Standar Hasil: Terpasang presisi tanpa bunyi abnormal (rattling), tidak mengganggu kelistrikan/airbag, bersih, dan nyaman."
                ],
                videoUrl: "https://www.youtube.com/results?search_query=Evaluasi+dan+pemeriksaan+komponen+interior+mobil"
            }
        ]
    }
];

// Bank Soal Pilihan Ganda (10 Soal Komprehensif)
const SOAL_PG = [
    {
        q: "1. Alat Pelindung Diri (APD) yang wajib digunakan teknisi saat melakukan penyemprotan cat (spraying) untuk mencegah terhirupnya uap kimia berbahaya adalah...",
        options: ["Ear plug", "Respirator / Masker kimia", "Safety helmet", "Apron kulit las"],
        answer: 1
    },
    {
        q: "2. Konstruksi bodi kendaraan yang menggabungkan bodi dan struktur rangka penopang menjadi satu kesatuan sehingga bobotnya lebih ringan adalah...",
        options: ["Body on Frame", "Ladder Frame", "Monocoque / Unibody", "Tubular Chassis"],
        answer: 2
    },
    {
        q: "3. Alat ukur yang paling tepat digunakan untuk memeriksa kerataan dan lebar celah (gap) antara pintu dan fender kendaraan adalah...",
        options: ["Mistar baja", "Feeler gauge", "Mikrometer sekrup", "Hydrometer"],
        answer: 1
    },
    {
        q: "4. Komponen sistem kelistrikan bodi yang berfungsi melindungi rangkaian dari kerusakan akibat arus berlebih atau hubungan singkat adalah...",
        options: ["Relay", "Fuse (Sekring)", "Actuator", "Wiring harness"],
        answer: 1
    },
    {
        q: "5. Urutan struktur lapisan pengecatan bodi kendaraan dari permukaan logam dasar hingga lapisan paling luar yang benar adalah...",
        options: [
            "Substrate → Primer → Surfacer → Basecoat → Clearcoat",
            "Substrate → Basecoat → Primer → Surfacer → Clearcoat",
            "Primer → Substrate → Clearcoat → Basecoat → Surfacer",
            "Surfacer → Primer → Substrate → Basecoat → Clearcoat"
        ],
        answer: 0
    },
    {
        q: "6. Kegagalan pengecatan berupa munculnya cekungan-cekungan kecil menyerupai mata ikan akibat permukaan panel terkontaminasi minyak atau silikon disebut...",
        options: ["Orange peel", "Runs / Sagging", "Fish eye", "Blistering"],
        answer: 2
    },
    {
        q: "7. Bahan kimia khusus yang wajib diaplikasikan sebelum mengecat panel berbahan plastik agar cat memiliki daya lekat yang kuat adalah...",
        options: ["Degreaser", "Adhesion promoter", "Hardener", "Body sealer"],
        answer: 1
    },
    {
        q: "8. Jenis kaca kendaraan yang terdiri dari dua lapisan kaca dengan lapisan film plastik di tengahnya sehingga pecahan tetap tertahan saat benturan dan umum dipakai pada kaca depan (windshield) adalah...",
        options: ["Tempered glass", "Laminated glass", "Acrylic glass", "Polarized glass"],
        answer: 1
    },
    {
        q: "9. Hal krusial yang wajib diperhatikan saat merancang dan memasang cover jok pada kendaraan modern yang memiliki fitur Side Airbag adalah...",
        options: [
            "Menggunakan bahan kulit paling tebal",
            "Menjahit mati seluruh sisi samping jok",
            "Desain dan jahitan tidak boleh menghalangi pengembangan sistem airbag",
            "Menggunakan warna yang kontras dengan dashboard"
        ],
        answer: 2
    },
    {
        q: "10. Proses menutup bagian kaca, ban, dan trim kendaraan menggunakan kertas dan lakban khusus agar terlindungi dari kabut cat (overspray) disebut...",
        options: ["Polishing", "Masking", "Sanding", "Color mixing"],
        answer: 1
    }
];

// Soal Tertulis / Esai Analisis
const SOAL_ESAI = [
    "1. Jelaskan perbedaan utama antara konstruksi bodi Body on Frame dan Monocoque/Unibody beserta contoh penggunaannya!",
    "2. Sebuah kendaraan datang ke bengkel dengan keluhan kaca power window pintu depan kiri tidak mau bergerak, sedangkan pintu lainnya normal. Tuliskan langkah-langkah analisis gangguan secara sistematis sesuai POS!",
    "3. Jelaskan penyebab terjadinya cacat pengecatan 'Orange Peel' (kulit jeruk) dan 'Runs/Sagging' (cat meleleh), serta bagaimana cara mengatasinya!",
    "4. Mengapa pekerjaan pelepasan dashboard dan pembuatan cover jok harus memperhatikan sistem keselamatan seperti Airbag dan Seat Belt Pretensioner?"
];