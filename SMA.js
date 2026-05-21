// --- LOGIN ---
function login() {
    const role = document.getElementById('roleSelect').value;
    const pass = document.getElementById('passwordInput').value;

    if (role === 'user' && pass === 'sma123') {
        document.getElementById('loginPage').classList.add('hidden');
        document.getElementById('userPage').classList.remove('hidden');
    } 
    else if (role === 'admin' && pass === 'admin123') {
        document.getElementById('loginPage').classList.add('hidden');
        document.getElementById('adminPage').classList.remove('hidden');
        loadAbsensi();
    } 
    else {
        alert("Password salah!");
    }
}

// --- SUBMIT ABSENSI (USER) ---
function submitAbsensi() {
    const nama = document.getElementById('inputNama').value;
    const kelas = document.getElementById('inputKelas').value;
    const ket = document.getElementById('inputKeterangan').value;

    if (nama === "" || kelas === "") {
        alert("Mohon lengkapi data!");
        return;
    }

    const waktu = new Date().toLocaleTimeString();
    const tanggal = new Date().toLocaleDateString();

    // Simpan ke Firebase
    db.ref('absensi').push({
        nama: nama,
        kelas: "Kelas " + kelas,
        ket: ket,
        waktu: waktu,
        tanggal: tanggal,
        timestamp: Date.now()
    })
    .then(function() {
        alert("Absensi berhasil dikirim!");
        document.getElementById('inputNama').value = "";
        document.getElementById('inputKelas').value = "";
    })
    .catch(function(error) {
        alert("Gagal mengirim! " + error.message);
    });
}

// --- LOAD DATA (ADMIN) ---
function loadAbsensi() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = "<tr><td colspan='4' style='text-align:center;'>Loading...</td></tr>";

    // Ambil data dari Firebase (real-time)
    db.ref('absensi').orderByChild('timestamp').on('child_added', function(snapshot) {
        const data = snapshot.val();
        
        // Hapus "Loading..."
        if (tbody.querySelector('tr td[colspan="4"]')) {
            tbody.innerHTML = "";
        }
        
        const row = document.createElement('tr');
        row.innerHTML = 
            '<td>' + data.nama + '</td>' +
            '<td>' + data.kelas + '</td>' +
            '<td>' + data.ket + '</td>' +
            '<td>' + data.waktu + '</td>';
        
        tbody.insertBefore(row, tbody.firstChild);
    });
}

// --- DOWNLOAD EXCEL ---
function downloadExcel() {
    let rows = document.querySelectorAll("#tableBody tr");
    let csv = "Nama,Kelas,Keterangan,Waktu\n";

    rows.forEach(function(row) {
        let cols = row.querySelectorAll("td");
        if (cols.length === 4) {
            csv += cols[0].innerText + "," +
                  cols[1].innerText + "," +
                  cols[2].innerText + "," +
                  cols[3].innerText + "\n";
        }
    });

    const link = document.createElement('a');
    link.href = 'data:text/csv;charset=utf-8,' + encodeURI(csv);
    link.download = 'absensi_sma.csv';
    link.click();
}

// --- LOGOUT ---
function logout() {
    location.reload();
}