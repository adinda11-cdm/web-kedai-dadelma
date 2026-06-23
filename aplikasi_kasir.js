// aplikasi_kasir.js
let keranjang = [];

// Fungsi untuk menampilkan menu ke halaman utama secara dinamis
function renderMenu() {
    const gridMenu = document.getElementById('grid-menu');
    gridMenu.innerHTML = '';

    daftarMenu.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <img src="${item.foto}" alt="${item.nama}" class="menu-img" onerror="this.src='https://placehold.co/500x350?text=Gambar+Kosong'">
            <div class="menu-info">
                <span class="badge">${item.kategori}</span>
                <h3 class="menu-title">${item.nama}</h3>
                <p class="menu-price">Rp ${item.harga.toLocaleString('id-ID')}</p>
                <button class="btn btn-primary btn-block" onclick="tambahKeKeranjang(${item.id})">
                    <i class="fas fa-shopping-cart"></i> Tambah ke Keranjang
                </button>
            </div>
        `;
        gridMenu.appendChild(card);
    });
}

function tambahKeKeranjang(id) {
    const produk = daftarMenu.find(item => item.id === id);
    const itemDiKeranjang = keranjang.find(item => item.id === id);

    if (itemDiKeranjang) {
        itemDiKeranjang.jumlah += 1;
    } else {
        keranjang.push({ id: produk.id, nama: produk.nama, harga: produk.harga, jumlah: 1 });
    }
    updateKeranjangUI();
}

function ubahJumlah(id, perubahan) {
    const item = keranjang.find(item => item.id === id);
    if (!item) return;

    item.jumlah += perubahan;
    if (item.jumlah <= 0) {
        keranjang = keranjang.filter(item => item.id !== id);
    }
    updateKeranjangUI();
}

function hapusItem(id) {
    keranjang = keranjang.filter(item => item.id !== id);
    updateKeranjangUI();
}

function updateKeranjangUI() {
    const listKeranjang = document.getElementById('list-keranjang');
    const totalElement = document.getElementById('total-harga');
    const countElement = document.getElementById('cart-count');
    
    listKeranjang.innerHTML = '';
    let totalHarga = 0;
    let totalItem = 0;

    if (keranjang.length === 0) {
        listKeranjang.innerHTML = '<p class="empty-cart">Keranjang belanja kosong.</p>';
    } else {
        keranjang.forEach(item => {
            const subtotal = item.harga * item.jumlah;
            totalHarga += subtotal;
            totalItem += item.jumlah;

            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div class="cart-item-details">
                    <h4>${item.nama}</h4>
                    <p>Rp ${item.harga.toLocaleString('id-ID')} x ${item.jumlah}</p>
                </div>
                <div class="cart-item-actions">
                    <button class="btn-qty" onclick="ubahJumlah(${item.id}, -1)">-</button>
                    <span class="qty-num">${item.jumlah}</span>
                    <button class="btn-qty" onclick="ubahJumlah(${item.id}, 1)">+</button>
                    <button class="btn-delete" onclick="hapusItem(${item.id})"><i class="fas fa-trash"></i></button>
                </div>
            `;
            listKeranjang.appendChild(div);
        });
    }

    totalElement.innerText = `Rp ${totalHarga.toLocaleString('id-ID')}`;
    countElement.innerText = totalItem;
}

function bukaCheckout() {
    if (keranjang.length === 0) {
        alert('Keranjang Anda masih kosong!');
        return;
    }
    
    const modal = document.getElementById('modal-checkout');
    const rincian = document.getElementById('rincian-nota');
    let totalHarga = 0;
    
    rincian.innerHTML = '';
    keranjang.forEach(item => {
        const subtotal = item.harga * item.jumlah;
        totalHarga += subtotal;
        rincian.innerHTML += `
            <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                <span>${item.nama} (x${item.jumlah})</span>
                <span>Rp ${subtotal.toLocaleString('id-ID')}</span>
            </div>
        `;
    });

    document.getElementById('nota-total').innerText = `Rp ${totalHarga.toLocaleString('id-ID')}`;
    document.getElementById('input-bayar').value = '';
    document.getElementById('area-kembalian').style.display = 'none';
    modal.style.display = 'block';
}

function tutupCheckout() {
    document.getElementById('modal-checkout').style.display = 'none';
}

function bayarPesanan() {
    let totalHarga = 0;
    keranjang.forEach(item => totalHarga += (item.harga * item.jumlah));
    const inputBayar = parseInt(document.getElementById('input-bayar').value);
    
    if (isNaN(inputBayar) || inputBayar <= 0) {
        alert('Masukkan nominal uang yang valid!');
        return;
    }
    if (inputBayar < totalHarga) {
        alert(`Uang Anda kurang Rp ${(totalHarga - inputBayar).toLocaleString('id-ID')}!`);
        return;
    }
    
    const kembalian = inputBayar - totalHarga;
    document.getElementById('text-kembalian').innerText = `Rp ${kembalian.toLocaleString('id-ID')}`;
    document.getElementById('area-kembalian').style.display = 'block';
    
    alert('Pembayaran Sukses! Terima kasih atas pesanan Anda.');
    keranjang = [];
    updateKeranjangUI();
    tutupCheckout();
}

window.onload = function() {
    renderMenu();
    updateKeranjangUI();
};

// --- TAMBAHAN KODE UNTUK MENU MULTI-ADMIN WHATSAPP ---
function toggleWaMenu() {
    const waMenu = document.getElementById('waMenu');
    if (waMenu.style.display === 'block') {
        waMenu.style.display = 'none';
    } else {
        waMenu.style.display = 'block';
    }
}

// Menutup menu jika mengklik di luar area tombol WhatsApp
window.addEventListener('click', function(e) {
    const waContainer = document.querySelector('.wa-container');
    const waMenu = document.getElementById('waMenu');
    if (waContainer && !waContainer.contains(e.target)) {
        waMenu.style.display = 'none';
    }
});