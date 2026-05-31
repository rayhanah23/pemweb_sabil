const btnAspirasi = document.getElementById("btnAspirasi");

if(btnAspirasi){

    btnAspirasi.addEventListener("click", function(){

        document.body.style.background =
        "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200')";

        document.body.style.backgroundSize = "cover";

        document.getElementById("judul").style.color = "yellow";

        document.getElementById("pesan").innerHTML =
        "Sampaikan aspirasimu para warga..";

        document.getElementById("pesan").style.color =
        "yellow";

        document.getElementById("pesan").style.fontSize =
        "25px";
    });

}

const form = document.getElementById("formLaporan");

if(form){

form.addEventListener("submit", function(e){

    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const nik = document.getElementById("nik").value;
    const hp = document.getElementById("hp").value;
    const alamat = document.getElementById("alamat").value;
    const jenis = document.getElementById("jenis").value;
    const isi = document.getElementById("isi").value;
    const tanggal = document.getElementById("tanggal").value;
    const foto = document.getElementById("foto");

    const error = document.getElementById("error");

    error.innerHTML = "";

    if(
        nama === "" ||
        nik === "" ||
        hp === "" ||
        alamat === "" ||
        jenis === "" ||
        isi === "" ||
        tanggal === "" ||
        foto.files.length === 0
    ){
        error.innerHTML = "Semua field wajib diisi!";
        return;
    }

    if(isNaN(nik)){
        error.innerHTML = "NIK harus berupa angka!";
        return;
    }

    if(isNaN(hp)){
        error.innerHTML = "No HP harus berupa angka!";
        return;
    }

    const file = foto.files[0];

const hasil = document.getElementById("hasil");

const reader = new FileReader();

reader.onload = function(e){

    document.body.style.background = "#d4edda";

    hasil.innerHTML = `
        <div class="card">
            <h2>Laporan Berhasil Dikirim</h2>

            <p><b>Nama:</b> ${nama}</p>

            <p><b>Jenis Laporan:</b> ${jenis}</p>

            <p><b>Isi Laporan:</b> ${isi}</p>

            <p><b>Tanggal:</b> ${tanggal}</p>

            <h3>Foto Bukti:</h3>

            <img src="${e.target.result}" alt="Foto Bukti">
        </div>
    `;
};

reader.readAsDataURL(file);

}); 

}