
// Mengambil elemen form dan input
const form = document.querySelector("#contactForm");

const nama = document.querySelector("#nama");
const email = document.querySelector("#email");
const pesan = document.querySelector("#pesan");

// Mengambil elemen pesan error
const namaError = document.querySelector("#namaError");
const emailError = document.querySelector("#emailError");
const pesanError = document.querySelector("#pesanError");

const successMessage = document.querySelector("#successMessage");

// Event submit pada form
form.addEventListener("submit", function(event) {

    // Mencegah halaman reload
    event.preventDefault();

    // Mengosongkan pesan sebelumnya
    namaError.textContent = "";
    emailError.textContent = "";
    pesanError.textContent = "";
    successMessage.textContent = "";

    let valid = true;

    // Validasi Nama
    if (nama.value.trim() === "") {
        namaError.textContent = "Nama wajib diisi!";
        valid = false;
    }

    // Validasi Email
    if (email.value.trim() === "") {
        emailError.textContent = "Email wajib diisi!";
        valid = false;
    } else if (!email.value.includes("@")) {
        emailError.textContent = "Email harus mengandung karakter @!";
        valid = false;
    }

    // Validasi Pesan
    if (pesan.value.trim() === "") {
        pesanError.textContent = "Pesan wajib diisi!";
        valid = false;
    } else if (pesan.value.trim().length < 10) {
        pesanError.textContent = "Pesan minimal 10 karakter!";
        valid = false;
    }

    // Jika semua valid
    if (valid) {
        successMessage.textContent = "Pesan berhasil dikirim!";

        alert("Pesan berhasil dikirim!");

        // Mengosongkan form
        form.reset();
    }
});

// Event tambahan: validasi saat pengguna meninggalkan field
nama.addEventListener("change", function() {
    if (nama.value.trim() === "") {
        namaError.textContent = "Nama wajib diisi!";
    } else {
        namaError.textContent = "";
    }
});

email.addEventListener("change", function() {
    if (email.value.trim() === "") {
        emailError.textContent = "Email wajib diisi!";
    } else if (!email.value.includes("@")) {
        emailError.textContent = "Email harus mengandung karakter @!";
    } else {
        emailError.textContent = "";
    }
});

pesan.addEventListener("change", function() {
    if (pesan.value.trim() === "") {
        pesanError.textContent = "Pesan wajib diisi!";
    } else if (pesan.value.trim().length < 10) {
        pesanError.textContent = "Pesan minimal 10 karakter!";
    } else {
        pesanError.textContent = "";
    }
});
