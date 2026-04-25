let produk = JSON.parse(localStorage.getItem("produk")) || [];
let cart = [];
let total = 0;
let income = parseInt(localStorage.getItem("income")) || 0;
let expense = parseInt(localStorage.getItem("expense")) || 0;
let trx = parseInt(localStorage.getItem("trx")) || 0;
let history = JSON.parse(localStorage.getItem("history")) || [];

// halaman
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  document.getElementById("title").innerText = id.toUpperCase();
}

// produk
function tambahProduk() {
  let nama = document.getElementById("nama").value;
  let harga = document.getElementById("harga").value;
  let foto = document.getElementById("foto").value;

  if (!nama || !harga) return alert("Isi data!");

  produk.push({ nama, harga, foto });
  localStorage.setItem("produk", JSON.stringify(produk));

  renderProduk();
}

function hapusProduk(i) {
  if (!confirm("Hapus produk?")) return;

  produk.splice(i, 1);
  localStorage.setItem("produk", JSON.stringify(produk));

  renderProduk();
}

function renderProduk() {
  let list = document.getElementById("produkList");
  let kasir = document.getElementById("produkKasir");

  list.innerHTML = "";
  kasir.innerHTML = "";

  produk.forEach((p, i) => {
    list.innerHTML += `
      <div class="produk">
        <img src="${p.foto}">
        <div class="info">
          <h4>${p.nama}</h4>
          <p>Rp ${p.harga}</p>
          <button onclick="addCart(${i})">+ Tambah</button>
          <button class="danger" onclick="hapusProduk(${i})">Hapus</button>
        </div>
      </div>
    `;

    kasir.innerHTML += `
      <div class="produk" onclick="addCart(${i})">
        <img src="${p.foto}">
        <div class="info">
          <h4>${p.nama}</h4>
          <p>Rp ${p.harga}</p>
        </div>
      </div>
    `;
  });
}

// cart
function addCart(i) {
  let p = produk[i];
  cart.push(p);
  total += parseInt(p.harga);
  renderCart();
}

function renderCart() {
  let list = document.getElementById("cartList");
  list.innerHTML = "";

  cart.forEach((p, i) => {
    list.innerHTML += `
      <li>
        ${p.nama} - Rp ${p.harga}
        <button onclick="hapusCart(${i})">x</button>
      </li>
    `;
  });

  document.getElementById("total").innerText = total;
}

function hapusCart(i) {
  total -= parseInt(cart[i].harga);
  cart.splice(i, 1);
  renderCart();
}

function clearCart() {
  cart = [];
  total = 0;
  renderCart();
}

// bayar + struk
function bayar() {
  if (cart.length === 0) return alert("Kosong!");

  let transaksi = {
    tanggal: new Date().toLocaleString(),
    items: [...cart],
    total: total
  };

  history.push(transaksi);
  localStorage.setItem("history", JSON.stringify(history));

  income += total;
  trx++;

  localStorage.setItem("income", income);
  localStorage.setItem("trx", trx);

  tampilStruk(transaksi);

  clearCart();
  updateDashboard();
}

// tampil struk (FIX)
function tampilStruk(data) {
  let content = document.getElementById("strukContent");

  content.innerHTML = `<p>${data.tanggal}</p><hr>`;

  data.items.forEach(item => {
    content.innerHTML += `
      <div class="struk-item">
        <span>${item.nama}</span>
        <span>Rp ${item.harga}</span>
      </div>
    `;
  });

  content.innerHTML += `<hr><h3>Total: Rp ${data.total}</h3>`;

  let s = document.getElementById("struk");
  s.classList.remove("hidden");
  s.style.display = "flex";
}

// print
function printStruk() {
  window.print();
}

// tutup struk (FIX)
function tutupStruk() {
  let s = document.getElementById("struk");
  s.classList.add("hidden");
  s.style.display = "none";
}

// keuangan
function tambahPengeluaran() {
  let val = parseInt(document.getElementById("exp").value);
  expense += val;

  localStorage.setItem("expense", expense);
  updateDashboard();
}

// dashboard
function updateDashboard() {
  document.getElementById("income").innerText = "Rp " + income;
  document.getElementById("expense").innerText = "Rp " + expense;
  document.getElementById("trx").innerText = trx;
}

// init
renderProduk();
updateDashboard();

// shortcut enter
document.addEventListener("keydown", e => {
  if (e.key === "Enter") bayar();
});