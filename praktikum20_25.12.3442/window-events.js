const statusWindow = document.getElementById("statusWindow"); // Mengambil elemen yang akan menampilkan status

// Event listener 'DOMContentLoaded' berjalan satu kali di awal, 
// tepat setelah seluruh struktur HTML selesai dimuat oleh browser tanpa menunggu gambar/CSS
document.addEventListener("DOMContentLoaded", function () {
  console.log("Sistem: Struktur HTML sudah siap digunakan."); // Memberikan pesan konfirmasi secara internal di fitur Console browser
});

// Event listener 'resize' bekerja secara dinamis setiap kali ukuran jendela browser diubah (diperbesar atau diperkecil)
window.addEventListener("resize", function () {
  const lebar = window.innerWidth; // Mendapatkan nilai ukuran lebar jendela browser bagian dalam yang sedang aktif
  const tinggi = window.innerHeight; // Mendapatkan nilai ukuran tinggi jendela browser bagian dalam yang sedang aktif
  
  // Menggabungkan nilai lebar dan tinggi, lalu menampilkannya sebagai pembaruan teks secara langsung di layar
  statusWindow.textContent = "Ukuran layar:" + lebar + "px x" + tinggi + "px"; 
});