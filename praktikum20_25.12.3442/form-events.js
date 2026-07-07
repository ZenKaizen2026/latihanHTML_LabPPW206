const form = document.getElementById("formPendaftaran"); // Mengambil elemen form dari HTML berdasarkan ID
const pilihanJurusan = document.getElementById("pilihan Jurusan"); // Mengambil elemen pilihan (dropdown) berdasarkan ID

// Event listener 'change' bekerja ketika pengguna mengubah pilihan pada dropdown jurusan
pilihanJurusan.addEventListener("change", function () {
  // Mengecek nilai yang dipilih. Catatan: Di sini menggunakan '=== ""', 
  // yang berarti alert hanya muncul jika pilihan benar-benar kosong
  if (pilihanJurusan.value === "") {
    alert("Anda memilih jurusan: " + pilihanJurusan.value); // Menampilkan pesan pop-up (alert) ke layar
  }
});

// Event listener 'submit' bekerja saat tombol submit (kirim) pada form ditekan
form.addEventListener("submit", function (event) {
  event.preventDefault(); // Mencegah halaman memuat ulang (refresh) secara otomatis setelah form dikirim
  const nama = document.getElementById("inputNama").value; // Menyimpan teks yang diketik pengguna di kolom nama
  
  // Menampilkan pesan sukses dengan menyebutkan nama yang diinput
  // Catatan dari Erynd: Tanda kutip di sini sudah diperbaiki agar variabel 'nama' terbaca dengan benar.
  alert("Pendaftaran atas nama " + nama + " berhasil diproses!"); 
});