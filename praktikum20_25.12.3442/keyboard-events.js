const inputKetikan = document.getElementById("inputKetikan"); // Mengambil elemen input teks
const outputTombol = document.getElementById("outputTombol"); // Mengambil elemen tempat hasil ketikan akan ditampilkan

// Event listener 'keyup' bekerja saat tombol keyboard selesai ditekan lalu dilepaskan
inputKetikan.addEventListener("keyup", function (event) {
  // Menangkap karakter atau tombol spesifik yang dilepaskan (event.key) 
  // lalu menampilkannya secara langsung sebagai teks di dalam elemen outputTombol
  outputTombol.textContent = event.key; 
});