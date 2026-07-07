// 1. Seleksi Elemen DOM
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoCount = document.getElementById("todo-count");
const clearAllBtn = document.getElementById("clear-all");

// 2. Event Listener saat Form di-Submit
todoForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Mencegah reload halaman
  const taskText = todoInput.value.trim();

  // Validasi jika input kosong
  if (taskText === "") {
    alert("Tugas tidak boleh kosong!");
    return; // Hentikan eksekusi
  }

  // Validasi mencegah duplikasi tugas
  const existingTasks = Array.from(todoList.querySelectorAll("span")).map(
    (label) => label.innerText.toLowerCase()
  );
  
  if (existingTasks.includes(taskText.toLowerCase())) {
    alert("Tugas ini sudah ada di dalam daftar!");
    return; // Hentikan eksekusi jika duplikat
  }

  // Jika lolos validasi, buat tugas baru
  createTodoItem(taskText);
  todoInput.value = ""; // Kosongkan input setelah submit
  updateSummary();
});

// 3. Fungsi untuk Membuat Elemen To-Do Baru (DOM Manipulation)
function createTodoItem(text) {

    // Membuat elemen <li> baru
    const li = document.createElement("li");
    li.className = 
    "list-group-item d-flex justify-content-between align-items-center animate_animated animate_fadeIn";

    // Membuat container untuk teks dan checkbox
    const taskContainer = document.createElement("div");
    taskContainer.className = "form-check d-flex align-items-center gap-2";

    // Membuat Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input me-2 mt-0"; 


    // Membuat Label Teks
    const label = document.createElement("span");
    label.innerText = text;

    // --- TAMBAHAN KODE UNTUK FITUR EDIT (TUGAS 5A) ---
  label.addEventListener("dblclick", function () {
    // Membuat elemen input teks baru
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "form-control form-control-sm"; // Memakai styling bootstrap
    editInput.value = label.innerText;

    // Mengganti label dengan input
    taskContainer.replaceChild(editInput, label);
    editInput.focus();

    // Fungsi untuk menyimpan perubahan teks
    function saveEdit() {
      const newText = editInput.value.trim();
      if (newText !== "") {
        label.innerText = newText;
      }
      // Mengembalikan input menjadi label (span) kembali
      if (taskContainer.contains(editInput)) {
        taskContainer.replaceChild(label, editInput);
      }
    }

    // Menyimpan saat menekan tombol Enter
    editInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        saveEdit();
      }
    });

    // Menyimpan saat input kehilangan fokus (klik di luar area input)
    editInput.addEventListener("blur", function () {
      saveEdit();
    });
  });

    // Menggabungkan checkbox dan label ke container
    taskContainer.appendChild(checkbox);
    taskContainer.appendChild(label);

    // Membuat Tombol Hapus (Delete)
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-sm btn-link text-danger p-e border-0";
    deleteBtn.innerHTML = '<i class="bi bi-trash3-fill"></i>';

    // Menggabungkan semuanya ke dalam elemen <li>
    li.appendChild(taskContainer);
    li.appendChild(deleteBtn);

    // Menambahkan <L1> ke dalam <ul> di HTML
    todoList.appendChild(li);

    //---Event Listener Internal untuk Setiap Item---

    // Event saat Checkbox dicentang (Coret Tugas)
    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            label.classList.add("completed");
        } else {
            label.classList.remove("completed");
        }

        updateSummary();
    });

    // Event saat Tombol Hapus diklik
    deleteBtn.addEventListener("click", function () {
        li.remove(); // Menghapus elemen li dari DOM
        updateSummary();
    });
}
    //4. Event Listener untük Tombol "Hapus Semua
    clearAllBtn.addEventListener("click", function () {
        if (confirm("Apakah Anda yakin ingin menghapus semua tugas?")) {
            todolist.innerHTML = ""; // Mengosongkan seluruh isi list
        }
    });
    updateSummary();

    // 5. Fungsi untuk Memperbarui Summary (Jumlah Tugas & Tombol Clear)
    function updateSummary() {
        const totalItems = todoList.children.length;

        // Menghitung berapa yang belum dicentang
        const activeItems = Array.from(
            todoList.querySelectorAll(".form-check-input"),
        ).filter((checkbox) => !checkbox.checked).length;
        todoCount.innerText = `${activeItems} tugas tersisa`;

        // Tampilkan tombol "Hapus Semua" jika ada minimal 1 tugas
        if (totalItems > 0) {
            clearAllBtn.classList.remove("d-none");
        } else {
            clearAllBtn.classList.add("d-none");
        }
    }
