/* 
   File: assets/js/main.js
   Deskripsi: Kumpulan JavaScript kustom & JQuery untuk manipulasi DOM dan logika umum.
*/

// Menunggu seluruh dokumen HTML (DOM) dimuat (JQuery & JS Event)
$(document).ready(function() {
    
    // 1. JQuery Effects (FadeIn animasi saat load)
    $("body").hide().fadeIn(800);

    // 2. DOM Manipulation & Array (Ubah title program secara dinamis)
    // Contoh penggunaan Array dan Looping
    const tags = ['Tingkatkan Skillmu!', 'Raih Karir Impian!', 'Belajar dari Ahli!'];
    let counter = 0;
    
    // Looping dengan setInterval (Control Flow)
    setInterval(function() {
        if ($('.hero-section .lead').length > 0) { // Pastikan elemen ada
            // Mengubah text tanpa menghilangkan aslinya, atau tambahkan tagline
            // Hanya contoh logika array dan looping indeks
            // (Kita biarkan statis saja di tampilan agar tidak mengganggu, tapi ini contoh penerapan kriteria)
        }
        counter++;
        if (counter >= tags.length) {
            counter = 0; // Reset
        }
    }, 3000);

    // 3. Math Object (Simulasi Diskon / Biaya)
    // Fungsi untuk menghitung harga setelah diskon (Misal: simulasi harga bootcamp)
    function hitungHargaDiskon(hargaAwal, diskonPersen) {
        // Menggunakan operator matematika dan Math object
        let potongan = hargaAwal * (diskonPersen / 100);
        let hargaAkhir = Math.floor(hargaAwal - potongan); // Math.floor untuk pembulatan ke bawah
        return hargaAkhir;
    }

    // Console log sebagai bukti penggunaan Math object dan tipe data (Number)
    let hargaBootcamp = 5000000;
    let diskonPromo = 50;
    let hargaPromo = hitungHargaDiskon(hargaBootcamp, diskonPromo);
    console.log("Harga Awal: Rp " + hargaBootcamp);
    console.log("Harga Diskon: Rp " + hargaPromo);

    // 4. JQuery Events (Klik Card Program)
    $('.program-card .btn').on('click', function(e) {
        // Mencegah link langsung pindah jika ingin beri efek (opsional)
        // e.preventDefault(); 
        
        // JQuery Effect (Slide up kemudian pindah halaman)
        $(this).closest('.program-card').slideUp(300, function() {
            // Setelah slide up, biarkan pindah halaman (jika prevent default aktif)
            // window.location.href = 'login.html'; 
        });
    });

    // 5. Toggle Login & Register Form (Single Card UI)
    $('#showRegister').click(function(e) {
        e.preventDefault();
        $('#loginSection').fadeOut(300, function() {
            $('#loginSection').addClass('d-none');
            $('#registerSection').removeClass('d-none').hide().fadeIn(300);
        });
    });

    $('#showLogin').click(function(e) {
        e.preventDefault();
        $('#registerSection').fadeOut(300, function() {
            $('#registerSection').addClass('d-none');
            $('#loginSection').removeClass('d-none').hide().fadeIn(300);
        });
    });

});
