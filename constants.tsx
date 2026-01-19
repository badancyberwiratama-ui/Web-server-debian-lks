
import React from 'react';
import { Network, HardDrive, Settings, Folder, Home, Zap, AlertCircle, ShieldCheck, Globe } from 'lucide-react';
import { Level } from './types';

export const GAME_LEVELS: Level[] = [
  {
    id: 1,
    title: "Misi 1: Menghidupkan Server",
    mission: "NETWORK CHECK 🌐",
    story: "Server Linux baru saja dinyalakan. Sebelum instalasi web server, kamu harus memastikan jaringan aktif.",
    question: "Perintah yang benar untuk mengecek IP address di Linux adalah?",
    options: ["ifconfig", "ip a", "ping apache", "ls /etc"],
    correctAnswer: 1,
    correctFeedback: "Server terhubung ke jaringan! Misi berhasil.",
    wrongFeedback: "Server tidak memiliki IP address. Periksa jaringan!",
    icon: "Network"
  },
  {
    id: 2,
    title: "Misi 2: Memasang Mesin Web Server",
    mission: "INSTALL APACHE 🧱",
    story: "Server sudah online. Sekarang kamu harus memasang Apache sebagai web server.",
    question: "Command yang benar untuk menginstall Apache di Debian?",
    options: ["apt install apache", "apt install apache2 -y", "yum install apache", "service apache install"],
    correctAnswer: 1,
    correctFeedback: "Instalasi dimulai... Apache berhasil dipasang!",
    wrongFeedback: "Command tidak dikenali atau salah package name!",
    icon: "HardDrive"
  },
  {
    id: 3,
    title: "Misi 3: Pastikan Apache Berjalan",
    mission: "CEK STATUS APACHE ⚙️",
    story: "Software sudah terinstall. Sekarang pastikan service-nya aktif dan berjalan normal.",
    question: "Command untuk mengecek status Apache?",
    options: ["apache status", "systemctl status apache2", "apache2 reload", "service status web"],
    correctAnswer: 1,
    correctFeedback: "Active: running (well done)!",
    wrongFeedback: "Gagal mengecek service. Perhatikan command systemd.",
    icon: "Settings"
  },
  {
    id: 4,
    title: "Misi 4: Menyiapkan Folder Website",
    mission: "FOLDER WEBSITE 📁",
    story: "Apache sudah terpasang. Sekarang kamu harus menentukan lokasi website.",
    question: "Folder yang benar untuk DocumentRoot website adalah?",
    options: ["/home/wonosobo", "/etc/apache2", "/var/www/wonosobo.id", "/usr/share/apache"],
    correctAnswer: 2,
    correctFeedback: "Direktori website siap digunakan.",
    wrongFeedback: "Bukan itu lokasi standar untuk file publik Apache!",
    icon: "Folder"
  },
  {
    id: 5,
    title: "Misi 5: Memberi Alamat Website",
    mission: "VIRTUAL HOST 🏠",
    story: "Website butuh alamat domain agar bisa diakses. Rule Apache: Buat di sites-available, aktifkan ke sites-enabled.",
    question: "File Virtual Host harus dibuat di direktori mana?",
    options: ["sites-enabled", "sites-available", "conf.d", "www"],
    correctAnswer: 1,
    correctFeedback: "Konfigurasi Virtual Host disimpan!",
    wrongFeedback: "Salah direktori! Ingat aturan Apache.",
    icon: "Home"
  },
  {
    id: 6,
    title: "Misi 6: Mengaktifkan Website",
    mission: "AKTIFKAN DOMAIN ⚡",
    story: "File konfig sudah ada, sekarang saatnya 'menyalakan' domain tersebut.",
    question: "Command untuk mengaktifkan Virtual Host?",
    options: ["apache reload", "systemctl enable web", "a2ensite wonosobo.id.conf", "enable apache site"],
    correctAnswer: 2,
    correctFeedback: "Site enabled! Jangan lupa reload apache.",
    wrongFeedback: "Command a2ensite (Apache 2 Enable Site) adalah kuncinya!",
    icon: "Zap"
  },
  {
    id: 7,
    title: "Misi 7: Domain Tidak Dikenal",
    mission: "DOMAIN TIDAK BISA DIAKSES 😱",
    story: "Website bisa dibuka lewat IP, tapi tidak bisa lewat domain di browser client.",
    question: "Solusi yang benar agar domain bisa diakses di komputer client tanpa DNS server?",
    options: ["Install ulang Apache", "Restart komputer", "Edit file hosts", "Ganti browser"],
    correctAnswer: 2,
    correctFeedback: "Mapping manual berhasil! Domain sekarang terhubung.",
    wrongFeedback: "Domain butuh resolusi nama. Periksa file hosts lokal.",
    icon: "AlertCircle"
  },
  {
    id: 8,
    title: "Misi 8: Mengamankan Website",
    mission: "HTTPS & SSL 🔒",
    story: "Terakhir, amankan website menggunakan sertifikat SSL/TLS agar terenkripsi.",
    question: "Port default untuk HTTPS adalah?",
    options: ["21", "80", "443", "8080"],
    correctAnswer: 2,
    correctFeedback: "Gembok hijau menyala! Website aman.",
    wrongFeedback: "Itu port untuk servis lain. Coba lagi!",
    icon: "ShieldCheck"
  },
  {
    id: 9,
    title: "Misi 9: Publish ke Internet",
    mission: "GO PUBLIC 🌍",
    story: "Server lokal sudah siap. Agar bisa diakses dari seluruh dunia, kita harus mempublikasikan IP-nya ke DNS publik.",
    question: "DNS Record tipe apa yang digunakan untuk menghubungkan Nama Domain ke Alamat IPv4 Server?",
    options: ["CNAME", "MX Record", "A Record", "TXT Record"],
    correctAnswer: 2,
    correctFeedback: "Tepat! A Record (Address) memetakan domain ke IP Publik server.",
    wrongFeedback: "Bukan itu. Record ini khusus untuk alamat IPv4.",
    icon: "Globe",
    bonus: {
      question: "Apa nama modul Apache untuk melakukan rewrite URL (SEO friendly)?",
      answer: "rewrite"
    }
  }
];

export const getIcon = (name: string) => {
  const props = { className: "w-8 h-8", strokeWidth: 2 };
  switch (name) {
    case 'Network': return <Network {...props} className="text-green-400" />;
    case 'HardDrive': return <HardDrive {...props} className="text-blue-400" />;
    case 'Settings': return <Settings {...props} className="text-yellow-400" />;
    case 'Folder': return <Folder {...props} className="text-orange-400" />;
    case 'Home': return <Home {...props} className="text-purple-400" />;
    case 'Zap': return <Zap {...props} className="text-cyan-400" />;
    case 'AlertCircle': return <AlertCircle {...props} className="text-red-400" />;
    case 'ShieldCheck': return <ShieldCheck {...props} className="text-green-500" />;
    case 'Globe': return <Globe {...props} className="text-blue-500" />;
    default: return <Settings {...props} />;
  }
};
