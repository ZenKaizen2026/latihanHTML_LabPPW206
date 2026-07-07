const kotak = document.getElementById("kotakInteraktif"); // Mengambil elemen kotak dari HTML

// Event listener 'mouseover' bekerja secara otomatis saat kursor mouse mulai memasuki area elemen kotak
kotak.addEventListener("mouseover", function () {
  kotak.style.backgroundColor = "#e74c3c"; // Mengubah warna latar belakang kotak menjadi merah
  kotak.textContent = "Mousenya Masuk!"; // Mengganti teks di dalam kotak sebagai pertanda mouse ada di dalamnya
});

// Event listener 'mouseout' bekerja saat kursor mouse ditarik keluar dari area elemen kotak
kotak.addEventListener("mouseout", function () {
  kotak.style.backgroundColor = "#3498db"; // Mengembalikan warna latar belakang kotak menjadi biru seperti semula
  kotak.textContent = "Arahkan Mouse Ke Sini"; // Mengembalikan teks di dalam kotak ke instruksi awal
});