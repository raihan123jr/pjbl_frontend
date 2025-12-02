const wisataData = [
    {id:1,nama:"Pantai Lakey",lokasi:"Dompu, Sumbawa",kategori:"Pantai",gambar:"pantai_lakey.jpg",deskripsi:"Pantai selancar kelas dunia."},
    {id:2,nama:"Pulau Moyo",lokasi:"Sumbawa Besar",kategori:"Pantai",gambar:"pulau_moyo.jpg",deskripsi:"Pulau indah air jernih."},
    {id:3,nama:"Air Terjun Mata Jitu",lokasi:"Pulau Moyo",kategori:"Air Terjun",gambar:"air_terjun_mata_jitu.webp",deskripsi:"Air terjun bertingkat indah."},
    {id:4,nama:"Gunung Tambora",lokasi:"Bima",kategori:"Gunung",gambar:"gunung_tambora.jpg",deskripsi:"Gunung bersejarah letusan besar."},
    {id:5,nama:"Pantai Maluk",lokasi:"Sumbawa Barat",kategori:"Pantai",gambar:"pantai_maluk.jpg",deskripsi:"Pantai pasir putih dan indah."},
    {id:6,nama:"Danau Satelit Tambora",lokasi:"Taman Nasional Tambora",kategori:"Gunung",gambar:"danau_satelit.jpg",deskripsi:"Danau alami dari aktivitas vulkanik."}
];

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let loggedInUser = localStorage.getItem("user");


function tampilkanWisata(list) {
    const c = document.getElementById("wisataContainer");
    c.innerHTML = "";

    list.forEach(w => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${w.gambar}">
            <h3>${w.nama}</h3>
            <p>${w.lokasi}</p>
            <button class="btnDetail" data-id="${w.id}">Detail</button>
            <button class="btnFav" data-id="${w.id}">Favorite</button>
        `;
        c.appendChild(card);
    });
}
tampilkanWisata(wisataData);


document.getElementById("searchInput").addEventListener("input", function() {
    const key = this.value.toLowerCase();
    const hasil = wisataData.filter(w => w.nama.toLowerCase().includes(key));

    document.getElementById("wisataContainer").innerHTML =
        hasil.length === 0 ? "<h3>Wisata tidak ditemukan</h3>" : "";

    tampilkanWisata(hasil);
});


document.querySelectorAll(".btn-kategori").forEach(btn => {
    btn.addEventListener("click", function() {
        document.querySelector(".btn-kategori.active").classList.remove("active");
        this.classList.add("active");

        const cat = this.dataset.cat;
        tampilkanWisata(cat === "all" ? wisataData : wisataData.filter(w => w.kategori === cat));
    });
});


document.addEventListener("click", function(e) {
    if (e.target.classList.contains("btnDetail")) {
        const id = e.target.dataset.id;
        const w = wisataData.find(x => x.id == id);

        document.getElementById("detailBody").innerHTML = `
            <img src="${w.gambar}" style="width:100%; border-radius:10px;">
            <h2>${w.nama}</h2>
            <p><b>Lokasi:</b> ${w.lokasi}</p>
            <p>${w.deskripsi}</p>
        `;

        document.getElementById("modalDetail").style.display = "flex";
    }
});

document.getElementById("closeDetail").onclick = () => {
    document.getElementById("modalDetail").style.display = "none";
};


document.getElementById("menu-login").onclick = () => {
    document.getElementById("loginPopup").style.display = "flex";
};

document.getElementById("btnLogin").onclick = () => {
    const user = document.getElementById("loginUser").value;
    const pass = document.getElementById("loginPass").value;

    if (user.trim() !== "" && pass.trim() !== "") {
        localStorage.setItem("user", user);
        loggedInUser = user;
        document.getElementById("loginPopup").style.display = "none";
        alert("Login berhasil!");
    } else {
        alert("Isi username dan password!");
    }
};


document.addEventListener("click", e => {
    if (e.target.classList.contains("btnFav")) {

        if (!loggedInUser) return alert("Login dulu!");

        const id = parseInt(e.target.dataset.id);
        const w = wisataData.find(x => x.id === id);

        if (!favorites.some(f => f.id === id)) {
            favorites.push(w);
            localStorage.setItem("favorites", JSON.stringify(favorites));
            renderFavorite();
        }
    }
});

function renderFavorite() {
    const c = document.getElementById("favoriteContainer");
    c.innerHTML = "";

    favorites.forEach(w => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${w.gambar}">
            <h3>${w.nama}</h3>
            <p>${w.lokasi}</p>
        `;
        c.appendChild(card);
    });
}
renderFavorite();


document.getElementById("menu-kontak").onclick = () => {
    document.getElementById("halamanHome").style.display = "none";
    document.getElementById("halamanKontak").style.display = "block";
};

document.getElementById("menu-home").onclick = () => {
    document.getElementById("halamanKontak").style.display = "none";
    document.getElementById("halamanHome").style.display = "block";
};


document.getElementById("formKontak").addEventListener("submit", function(e) {
    e.preventDefault();

    sessionStorage.setItem("nama", document.getElementById("namaKontak").value);
    sessionStorage.setItem("email", document.getElementById("emailKontak").value);
    sessionStorage.setItem("pesan", document.getElementById("pesanKontak").value);

    alert("Terima kasih atas saran Anda!");
    this.reset();
});