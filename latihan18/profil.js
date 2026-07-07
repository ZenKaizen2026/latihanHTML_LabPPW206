// 1. Definisikan Object yang ingin ditampilkan
const userProfile = {
  nama: "Muhammad Rifky Putra Asisyaefi",
  role: "Mahasiswa SI & Fullstack Dev",
  perusahaan: "Universitas AMIKOM Yogyakarta",
  statusAktif: true,
  avatar: "nicholas.jpg", // Pastikan untuk mengganti ini dengan nama file fotomu yang sebenarnya
  skills: ["Bootstrap", "Kotlin", "Android Studio", "Figma"],
};
// 2. Fungsi untuk menampilkan (render) object ke tampilan Bootstrap
function tampilkanProfil(user) {
  // Ambil elemen container dari HTML
  const container = document.getElementById("user-card-container");
  // Kondisi badge status menggunakan operator ternary
  const statusBadge = user.statusAktif
    ? '<span class="badge bg-success">Aktif</span>'
    : '<span class="badge bg-danger">Nonaktif</span>';

  const skillsBadge = user.skills
    .map((skill) => `<span class="badge bg-secondary me-1">${skill}</span>`)
    .join("");

  // 3. Susun komponen Card Bootstrap dengan data dari Object
  container.innerHTML = `
        <div class="card shadow border-0">
            <div class="card-body text-center pt-4">
                <img src="${user.avatar}" alt="${user.nama}"
                    class="rounded-circle img-thumbnail mb-3"
                    style="width: 100px; height: 100px; object-fit: cover;">
                    <h4 class="card-title mb-1">${user.nama}</h4>
                    <p class="text-muted mb-2">${user.role} @${user.perusahaan}</p>
                    <div class="text-start mb-3 mt-4">
                        <p class="fw-bold mb-2" style="font-size: 0.9rem;">Keahlian:</p>
                        ${skillsBadge}
                    </div>

                    <hr>

                    <a href="https://www.youtube.com/@ZenKaizenLab" target="_blank" class="btn btn-primary w-100 btn-sm">Hubungi Saya</a>
                    
            </div>
     </div>  
     `;
}
//4.Panggil fungsi untuk mengeksekusi perintah diatas
tampilkanProfil(userProfile);
