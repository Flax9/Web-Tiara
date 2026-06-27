/* 
   File: assets/js/validasi.html.js
   Deskripsi: Kumpulan skrip untuk memvalidasi input formulir dengan Regular Expression (Regex),
              menampilkan pesan kesalahan, dan konfirmasi.
*/

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Ambil elemen form
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    // Pola Regular Expression (Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nameRegex = /^[a-zA-Z\s]{3,50}$/; // Hanya huruf dan spasi, min 3 maks 50 char
    
    // 2. Fungsi Helper untuk menampilkan/menyembunyikan pesan error
    function showError(inputId, message) {
        const errorEl = document.getElementById(inputId + 'Error');
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.classList.remove('d-none');
            document.getElementById(inputId).classList.add('is-invalid');
        }
    }

    function hideError(inputId) {
        const errorEl = document.getElementById(inputId + 'Error');
        if (errorEl) {
            errorEl.classList.add('d-none');
            document.getElementById(inputId).classList.remove('is-invalid');
        }
    }

    // 3. Validasi Form Login (Method GET di HTML)
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            let isValid = true;
            
            // Konversi tipe data dan ambil nilai
            let emailValue = document.getElementById('loginEmail').value.trim();
            
            // Validasi Email dengan Regex
            if (!emailRegex.test(emailValue)) {
                showError('loginEmail', 'Format email tidak valid.');
                isValid = false;
            } else {
                hideError('loginEmail');
            }

            // Jika ada yang tidak valid, hentikan pengiriman form
            if (!isValid) {
                e.preventDefault();
                alert('Terdapat kesalahan pada input login Anda. Silakan periksa kembali!');
            }
            // Jika valid, form akan di-submit (GET) secara otomatis
        });
    }

    // 4. Validasi Form Pendaftaran (Method POST di HTML)
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            // Mencegah submit default sementara untuk validasi
            e.preventDefault();
            
            let isValid = true;
            
            // Ambil nilai input
            let nameVal = document.getElementById('regName').value.trim();
            let emailVal = document.getElementById('regEmail').value.trim();
            let passVal = document.getElementById('regPassword').value;
            let progVal = document.getElementById('regProgram').value;
            let termsCheck = document.getElementById('termsCheck').checked;

            // Validasi Nama (Regex)
            if (!nameRegex.test(nameVal)) {
                showError('regName', 'Nama hanya boleh berisi huruf dan minimal 3 karakter.');
                isValid = false;
            } else {
                hideError('regName');
            }

            // Validasi Email (Regex)
            if (!emailRegex.test(emailVal)) {
                showError('regEmail', 'Format email salah (contoh: user@mail.com).');
                isValid = false;
            } else {
                hideError('regEmail');
            }

            // Validasi Password (Control flow length)
            if (passVal.length < 8) {
                showError('regPassword', 'Password harus minimal 8 karakter.');
                isValid = false;
            } else {
                hideError('regPassword');
            }
            
            // Validasi Pilihan Program
            if (progVal === "") {
                isValid = false;
                alert('Silakan pilih program bootcamp terlebih dahulu.');
            }

            // Jika validasi lolos
            if (isValid) {
                // Konfirmasi Pengiriman (Confirm Dialog)
                let konfirmasi = confirm("Apakah Anda yakin data yang dimasukkan sudah benar?\nNama: " + nameVal + "\nEmail: " + emailVal);
                
                if (konfirmasi) {
                    // Alert Sukses
                    alert("Pendaftaran Berhasil! Silakan cek email Anda untuk instruksi selanjutnya.");
                    // Lanjutkan submit form (secara programatis)
                    registerForm.submit();
                } else {
                    // Jika dibatalkan
                    console.log("Pengguna membatalkan pendaftaran.");
                }
            }
        });
    }

});
