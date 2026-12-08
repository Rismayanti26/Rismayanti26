function createDefaultState() {
  return {
    store: {
      name: 'Cabder',
      tagline: 'CabaiOrder • Segar Langsung dari Kebun',
      pickupLocation: 'Sugitangnga 2 desa Pabbentengang',
      pickupHours: '07.00 - 17.00 WIB',
      lastStockUpdate: new Date().toISOString()
    },
    products: [
      {
        id: 'cmk-grade-a-1kg',
        name: 'Cabai Merah Keriting Grade A',
        description: 'Petik pagi warna merah cerah, tangkai hijau segar, cocok untuk stok warung dan masakan harian.',
        unit: '1 kg',
        unitShort: 'kg',
        price: 46000,
        stock: 18,
        showExactStock: true,
        available: true,
        image: 'cabai-merah-grade-a.jpg',
        badge: 'Terlaris'
      },
      {
        id: 'cmk-hemat-500g',
        name: 'Cabai Merah Keriting Kemasan Hemat',
        description: 'Dikemas rapi dalam tray kraft bersih, praktis untuk kebutuhan dapur rumah tangga.',
        unit: '500 gr',
        unitShort: 'pack',
        price: 24000,
        stock: 24,
        showExactStock: true,
        available: true,
        image: 'cabai-keriting-paket.jpg',
        badge: 'Favorit Rumah'
      },
      {
        id: 'chk-segar-500g',
        name: 'Cabai Keriting Hijau Segar',
        description: 'Cabai keriting hijau muda renyah dengan aroma khas untuk tumisan dan sambal ijo.',
        unit: '500 gr',
        unitShort: 'pack',
        price: 21000,
        stock: 9,
        showExactStock: true,
        available: true,
        image: 'cabai-hijau-keriting.jpg',
        badge: 'Stok Terbatas'
      },
      {
        id: 'cmk-super-1kg',
        name: 'Cabai Merah Keriting Super Sortir',
        description: 'Ukuran panjang seragam dan tingkat kepedasan stabil, khusus pesanan katering & resto.',
        unit: '1 kg',
        unitShort: 'kg',
        price: 52000,
        stock: 0,
        showExactStock: true,
        available: false,
        image: 'cabai-merah-grade-a.jpg',
        badge: 'Panen Besok'
      }
    ],
    orders: [
      {
        id: 'CBD-2026-001',
        customerName: 'Rina S.',
        productId: 'cmk-grade-a-1kg',
        productName: 'Cabai Merah Keriting Grade A',
        unit: '1 kg',
        unitPrice: 46000,
        quantity: 2,
        totalPrice: 92000,
        pickupDate: getTodayDateString(),
        pickupSlot: 'Sore (15.00 - 17.00)',
        pickupTimeDetail: '15:30',
        notes: 'Pilih yang tangkainya masih segar.',
        status: 'accepted',
        statusLabel: 'Pesanan Diterima',
        confirmationNote: 'Pesanan siap disiapkan dan dapat diambil sesuai jadwal di Sugitangnga 2 desa Pabbentengang.',
        createdAt: new Date().toISOString()
      },
      {
        id: 'CBD-2026-002',
        customerName: 'Warung Pak D.',
        productId: 'chk-segar-500g',
        productName: 'Cabai Keriting Hijau Segar',
        unit: '500 gr',
        unitPrice: 21000,
        quantity: 12,
        totalPrice: 252000,
        pickupDate: getTodayDateString(),
        pickupSlot: 'Pagi (08.00 - 10.00)',
        pickupTimeDetail: '08:30',
        notes: 'Untuk kebutuhan sambal ijo siang.',
        status: 'needs_adjustment',
        statusLabel: 'Perlu Penyesuaian',
        confirmationNote: 'Stok cabai hijau tersisa 9 pack (4,5 kg). Penjual menyarankan penyesuaian jumlah menjadi 9 pack atau kombinasi dengan cabai merah.',
        createdAt: new Date().toISOString()
      }
    ]
  };
}

const STORAGE_KEY = 'cabder_static_state_v2';

const state = {
  store: null,
  products: [],
  orders: [],
  filter: 'all',
  selectedOrderId: null,
  searchQuery: ''
};

const els = {
  storeHoursText: document.getElementById('storeHoursText'),
  storeLocationText: document.getElementById('storeLocationText'),
  footerPickupInfo: document.getElementById('footerPickupInfo'),
  heroAvailableCount: document.getElementById('heroAvailableCount'),
  heroTotalUnits: document.getElementById('heroTotalUnits'),
  lastUpdatedBadge: document.getElementById('lastUpdatedBadge'),
  stockSummaryGrid: document.getElementById('stockSummaryGrid'),
  catalogGrid: document.getElementById('catalogGrid'),
  filterButtons: document.querySelectorAll('.filter-btn'),
  orderForm: document.getElementById('orderForm'),
  customerName: document.getElementById('customerName'),
  productSelect: document.getElementById('productSelect'),
  selectedProductStockHint: document.getElementById('selectedProductStockHint'),
  quantityInput: document.getElementById('quantityInput'),
  qtyMinus: document.getElementById('qtyMinus'),
  qtyPlus: document.getElementById('qtyPlus'),
  quantityUnitLabel: document.getElementById('quantityUnitLabel'),
  pickupDate: document.getElementById('pickupDate'),
  pickupSlot: document.getElementById('pickupSlot'),
  pickupTimeDetail: document.getElementById('pickupTimeDetail'),
  orderNotes: document.getElementById('orderNotes'),
  orderTotalPreview: document.getElementById('orderTotalPreview'),
  orderCapacityPreview: document.getElementById('orderCapacityPreview'),
  formErrorBox: document.getElementById('formErrorBox'),
  submitOrderBtn: document.getElementById('submitOrderBtn'),
  confirmationBody: document.getElementById('confirmationBody'),
  orderSearchInput: document.getElementById('orderSearchInput'),
  orderHistoryList: document.getElementById('orderHistoryList'),
  toastContainer: document.getElementById('toastContainer')
};

function formatRupiah(amount) {
  return 'Rp ' + Number(amount || 0).toLocaleString('id-ID');
}

function formatDateTime(isoString) {
  if (!isoString) return 'Hari ini';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Hari ini';
  return date.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        store: state.store,
        products: state.products,
        orders: state.orders
      })
    );
  } catch (err) {
    // Abaikan jika browser memblokir storage
  }
}

function loadInitialState() {
  let loaded = null;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      loaded = JSON.parse(saved);
    }
  } catch (err) {
    loaded = null;
  }

  const data = loaded && Array.isArray(loaded.products) && Array.isArray(loaded.orders)
    ? loaded
    : createDefaultState();

  state.store = data.store;
  state.products = data.products;
  state.orders = data.orders;

  if (!state.selectedOrderId && state.orders.length > 0) {
    state.selectedOrderId = state.orders[0].id;
  }

  const today = getTodayDateString();
  els.pickupDate.value = today;
  els.pickupDate.min = today;
  renderAll();
}

function getStockLabel(product) {
  if (!product.available || product.stock <= 0) {
    return {
      text: 'Habis',
      detail: product.showExactStock ? '0 ' + product.unitShort : 'Stok kosong',
      badgeClass: 'badge-danger'
    };
  }
  if (product.stock <= 10) {
    return {
      text: 'Tersedia (Terbatas)',
      detail: product.showExactStock ? `${product.stock} ${product.unitShort} tersisa` : 'Tersedia hari ini',
      badgeClass: 'badge-warning'
    };
  }
  return {
    text: 'Tersedia',
    detail: product.showExactStock ? `${product.stock} ${product.unitShort} siap ambil` : 'Siap diambil',
    badgeClass: 'badge-success'
  };
}

function renderStoreInfo() {
  if (!state.store) return;
  els.storeHoursText.textContent = state.store.pickupHours;
  els.storeLocationText.textContent = state.store.pickupLocation;
  els.footerPickupInfo.textContent = `${state.store.pickupLocation} • ${state.store.pickupHours}`;
  els.lastUpdatedBadge.textContent = `Diperbarui ${formatDateTime(state.store.lastStockUpdate)}`;

  const availableProducts = state.products.filter((p) => p.available && p.stock > 0);
  const totalUnits = availableProducts.reduce((sum, p) => sum + p.stock, 0);

  els.heroAvailableCount.textContent = `${availableProducts.length} / ${state.products.length}`;
  els.heroTotalUnits.textContent = `${totalUnits} unit`;
}

function renderStockSummary() {
  els.stockSummaryGrid.innerHTML = state.products
    .map((product) => {
      const stockInfo = getStockLabel(product);
      const isOut = !product.available || product.stock <= 0;
      const qtyDisplay = isOut
        ? 'Habis (0)'
        : product.showExactStock
          ? `${product.stock} ${product.unitShort}`
          : 'Tersedia';

      return `
        <div class="stock-item ${isOut ? 'is-out' : ''}">
          <div class="stock-item-title">${escapeHtml(product.name)}</div>
          <span class="muted-text">Satuan ${escapeHtml(product.unit)} • ${formatRupiah(product.price)}</span>
          <div class="stock-item-row">
            <span class="badge ${stockInfo.badgeClass}">${isOut ? 'Habis' : 'Tersedia'}</span>
            <span class="stock-qty">${escapeHtml(qtyDisplay)}</span>
          </div>
        </div>
      `;
    })
    .join('');
}

function renderCatalog() {
  const filtered = state.products.filter((product) => {
    const isAvailable = product.available && product.stock > 0;
    if (state.filter === 'available') return isAvailable;
    if (state.filter === 'out') return !isAvailable;
    return true;
  });

  if (filtered.length === 0) {
    els.catalogGrid.innerHTML = '<p class="muted-text">Tidak ada produk cabai keriting pada filter ini.</p>';
    return;
  }

  els.catalogGrid.innerHTML = filtered
    .map((product) => {
      const stockInfo = getStockLabel(product);
      const isOut = !product.available || product.stock <= 0;

      return `
        <article class="product-card">
          <div class="product-media">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />
            <span class="product-tag">${escapeHtml(product.badge || 'Segar')}</span>
          </div>
          <div class="product-body">
            <h3>${escapeHtml(product.name)}</h3>
            <p class="product-desc">${escapeHtml(product.description)}</p>

            <div class="product-meta-grid">
              <div>
                <span class="meta-label">Satuan</span>
                <span class="meta-val">${escapeHtml(product.unit)}</span>
              </div>
              <div>
                <span class="meta-label">Harga</span>
                <span class="meta-val">${formatRupiah(product.price)}</span>
              </div>
            </div>

            <div class="product-stock-line">
              <span class="badge ${stockInfo.badgeClass}">${stockInfo.text}</span>
              <span class="muted-text">${escapeHtml(stockInfo.detail)}</span>
            </div>

            <button
              type="button"
              class="btn ${isOut ? 'btn-secondary' : 'btn-primary'} btn-block select-product-btn"
              data-product-id="${escapeHtml(product.id)}"
            >
              ${isOut ? 'Ajukan Penyesuaian' : 'Pesan Sekarang'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  document.querySelectorAll('.select-product-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-product-id');
      els.productSelect.value = id;
      updateOrderPreview();
      document.getElementById('pesan').scrollIntoView({ behavior: 'smooth' });
      els.customerName.focus();
    });
  });
}

function renderProductOptions() {
  const currentValue = els.productSelect.value;
  els.productSelect.innerHTML = state.products
    .map((product) => {
      const statusText = !product.available || product.stock <= 0
        ? 'Habis'
        : product.showExactStock
          ? `Tersedia: ${product.stock} ${product.unitShort}`
          : 'Tersedia';
      return `<option value="${escapeHtml(product.id)}">${escapeHtml(product.name)} (${escapeHtml(product.unit)} — ${formatRupiah(product.price)} • ${statusText})</option>`;
    })
    .join('');

  if (currentValue && state.products.some((p) => p.id === currentValue)) {
    els.productSelect.value = currentValue;
  }
}

function updateOrderPreview() {
  const product = state.products.find((p) => p.id === els.productSelect.value) || state.products[0];
  if (!product) return;

  const qty = Math.max(1, parseInt(els.quantityInput.value || '1', 10));
  els.quantityUnitLabel.textContent = product.unitShort;
  els.orderTotalPreview.textContent = formatRupiah(product.price * qty);

  if (!product.available || product.stock <= 0) {
    els.selectedProductStockHint.innerHTML = '<span class="badge badge-danger">Stok Habis</span> Varian ini sedang kosong. Mengirim pesanan akan masuk status <strong>Perlu Penyesuaian</strong>.';
    els.orderCapacityPreview.innerHTML = '<span class="badge badge-warning">Perlu Penyesuaian</span>';
  } else if (product.showExactStock && qty > product.stock) {
    els.selectedProductStockHint.innerHTML = `<span class="badge badge-warning">Stok tersisa ${product.stock} ${escapeHtml(product.unitShort)}</span> Jumlah melebihi stok tersedia.`;
    els.orderCapacityPreview.innerHTML = '<span class="badge badge-warning">Perlu Penyesuaian</span>';
  } else {
    const qtyNote = product.showExactStock ? `Tersedia ${product.stock} ${escapeHtml(product.unitShort)}` : 'Stok tersedia';
    els.selectedProductStockHint.innerHTML = `<span class="badge badge-success">${qtyNote}</span> Siap diambil sesuai jadwal.`;
    els.orderCapacityPreview.innerHTML = '<span class="badge badge-success">Siap Diterima</span>';
  }
}

function renderConfirmationPanel() {
  const order = state.orders.find((o) => o.id === state.selectedOrderId) || state.orders[0];
  if (!order) {
    els.confirmationBody.innerHTML = `
      <div class="receipt-details">
        <p class="muted-text">Belum ada pesanan dipilih. Isi formulir di samping untuk langsung menerima konfirmasi pesanan Anda.</p>
      </div>
    `;
    return;
  }

  const product = state.products.find((p) => p.id === order.productId);
  const canQuickAdjustQty =
    order.status === 'needs_adjustment' &&
    product &&
    product.available &&
    product.stock > 0 &&
    order.quantity > product.stock;

  const isAccepted = order.status === 'accepted';

  els.confirmationBody.innerHTML = `
    <div class="confirmation-status-banner ${escapeHtml(order.status)}">
      <div class="status-banner-top">
        <span class="status-banner-title">${isAccepted ? '✓ Pesanan Diterima' : '⚠ Perlu Penyesuaian'}</span>
        <span class="order-code">${escapeHtml(order.id)}</span>
      </div>
      <p style="margin:0;font-size:0.9rem;">${escapeHtml(order.confirmationNote)}</p>
    </div>

    <div class="receipt-details">
      <div class="receipt-row">
        <span>Nama / Inisial</span>
        <strong>${escapeHtml(order.customerName)}</strong>
      </div>
      <div class="receipt-row">
        <span>Varian Cabai</span>
        <strong>${escapeHtml(order.productName)} (${escapeHtml(order.unit)})</strong>
      </div>
      <div class="receipt-row">
        <span>Jumlah Pesanan</span>
        <strong>${order.quantity} × ${escapeHtml(order.unit)}</strong>
      </div>
      <div class="receipt-row">
        <span>Estimasi Total</span>
        <strong>${formatRupiah(order.totalPrice)}</strong>
      </div>
      <div class="receipt-row">
        <span>Waktu Pengambilan</span>
        <strong>${escapeHtml(order.pickupDate)} • ${escapeHtml(order.pickupSlot)} ${order.pickupTimeDetail && order.pickupTimeDetail !== '-' ? `(${escapeHtml(order.pickupTimeDetail)} WIB)` : ''}</strong>
      </div>
      <div class="receipt-row">
        <span>Lokasi Ambil</span>
        <strong>${escapeHtml(state.store?.pickupLocation || 'Sugitangnga 2 desa Pabbentengang')}</strong>
      </div>
      ${order.notes ? `<div class="receipt-row"><span>Catatan</span><strong>${escapeHtml(order.notes)}</strong></div>` : ''}
    </div>

    ${order.status === 'needs_adjustment'
      ? `
      <div class="adjustment-actions">
        ${canQuickAdjustQty
        ? `<button type="button" class="btn btn-primary btn-sm" id="quickAdjustQtyBtn">Sesuaikan Jumlah ke ${product.stock} ${escapeHtml(product.unitShort)}</button>`
        : ''
      }
        <button type="button" class="btn btn-secondary btn-sm" id="prefillFormFromOrderBtn">Buat Pesanan Ulang di Formulir</button>
      </div>
    `
      : ''
    }
  `;

  const quickAdjustBtn = document.getElementById('quickAdjustQtyBtn');
  if (quickAdjustBtn) {
    quickAdjustBtn.addEventListener('click', () => handleQuickAdjustOrder(order));
  }

  const prefillBtn = document.getElementById('prefillFormFromOrderBtn');
  if (prefillBtn) {
    prefillBtn.addEventListener('click', () => {
      els.customerName.value = order.customerName;
      els.productSelect.value = order.productId;
      els.quantityInput.value = Math.max(1, product?.stock || 1);
      els.pickupDate.value = order.pickupDate;
      els.pickupSlot.value = order.pickupSlot;
      updateOrderPreview();
      document.getElementById('pesan').scrollIntoView({ behavior: 'smooth' });
    });
  }
}

function renderOrderHistory() {
  const q = state.searchQuery.trim().toLowerCase();
  const list = state.orders.filter((order) => {
    if (!q) return true;
    return (
      order.id.toLowerCase().includes(q) ||
      order.customerName.toLowerCase().includes(q) ||
      order.productName.toLowerCase().includes(q)
    );
  });

  if (list.length === 0) {
    els.orderHistoryList.innerHTML = '<p class="muted-text">Belum ada pesanan yang sesuai pencarian.</p>';
    return;
  }

  els.orderHistoryList.innerHTML = list
    .map((order) => {
      const badgeClass = order.status === 'accepted' ? 'badge-success' : 'badge-warning';
      const activeClass = order.id === state.selectedOrderId ? 'active' : '';
      return `
        <div class="history-item ${activeClass}" data-order-id="${escapeHtml(order.id)}">
          <div class="history-item-top">
            <strong>${escapeHtml(order.customerName)} <span class="muted-text">(${escapeHtml(order.id)})</span></strong>
            <span class="badge ${badgeClass}">${escapeHtml(order.statusLabel)}</span>
          </div>
          <div class="history-item-meta">
            ${escapeHtml(order.productName)} • ${order.quantity} × ${escapeHtml(order.unit)} • Ambil: ${escapeHtml(order.pickupDate)} (${escapeHtml(order.pickupSlot)})
          </div>
        </div>
      `;
    })
    .join('');

  document.querySelectorAll('.history-item').forEach((item) => {
    item.addEventListener('click', () => {
      state.selectedOrderId = item.getAttribute('data-order-id');
      renderConfirmationPanel();
      renderOrderHistory();
    });
  });
}

function renderAll() {
  renderStoreInfo();
  renderStockSummary();
  renderCatalog();
  renderProductOptions();
  updateOrderPreview();
  renderConfirmationPanel();
  renderOrderHistory();
}

function handleOrderSubmit(event) {
  event.preventDefault();
  els.formErrorBox.classList.add('hidden');

  const payload = {
    customerName: els.customerName.value.trim(),
    productId: els.productSelect.value,
    quantity: parseInt(els.quantityInput.value || '0', 10),
    pickupDate: els.pickupDate.value,
    pickupSlot: els.pickupSlot.value,
    pickupTimeDetail: els.pickupTimeDetail.value,
    notes: els.orderNotes.value.trim()
  };

  if (!payload.customerName || payload.customerName.length < 2) {
    els.formErrorBox.textContent = 'Mohon isi nama atau inisial pemesan minimal 2 karakter.';
    els.formErrorBox.classList.remove('hidden');
    return;
  }
  if (!Number.isInteger(payload.quantity) || payload.quantity < 1) {
    els.formErrorBox.textContent = 'Jumlah pesanan minimal 1.';
    els.formErrorBox.classList.remove('hidden');
    return;
  }
  if (!payload.pickupDate || !payload.pickupSlot) {
    els.formErrorBox.textContent = 'Tanggal dan waktu pengambilan wajib dipilih.';
    els.formErrorBox.classList.remove('hidden');
    return;
  }

  const product = state.products.find((p) => p.id === payload.productId);
  if (!product) return;

  let status = 'accepted';
  let statusLabel = 'Pesanan Diterima';
  let confirmationNote = 'Pesanan Anda telah dicatat dan stok telah disisihkan. Silakan datang sesuai waktu pengambilan yang dipilih.';

  if (!product.available || product.stock <= 0) {
    status = 'needs_adjustment';
    statusLabel = 'Perlu Penyesuaian';
    confirmationNote = `Stok ${product.name} saat ini sedang habis. Silakan pilih varian lain atau tunggu panen berikutnya.`;
  } else if (product.showExactStock && payload.quantity > product.stock) {
    status = 'needs_adjustment';
    statusLabel = 'Perlu Penyesuaian';
    confirmationNote = `Jumlah pesanan (${payload.quantity} × ${product.unit}) melebihi stok tersedia (${product.stock} ${product.unitShort}). Sesuaikan jumlah atau konfirmasi dengan penjual.`;
  } else if (product.stock > 0) {
    product.stock = Math.max(0, product.stock - payload.quantity);
    if (product.stock === 0) product.available = false;
  }

  const order = {
    id: `CBD-2026-${String(state.orders.length + 1).padStart(3, '0')}`,
    customerName: payload.customerName,
    productId: product.id,
    productName: product.name,
    unit: product.unit,
    unitPrice: product.price,
    quantity: payload.quantity,
    totalPrice: product.price * payload.quantity,
    pickupDate: payload.pickupDate,
    pickupSlot: payload.pickupSlot,
    pickupTimeDetail: payload.pickupTimeDetail || '-',
    notes: payload.notes,
    status,
    statusLabel,
    confirmationNote,
    createdAt: new Date().toISOString()
  };

  state.orders.unshift(order);
  state.store.lastStockUpdate = new Date().toISOString();
  state.selectedOrderId = order.id;
  saveState();

  els.orderNotes.value = '';
  renderAll();
  showToast(`${order.id}: ${order.statusLabel}`);
  document.getElementById('konfirmasi').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function handleQuickAdjustOrder(order) {
  const product = state.products.find((p) => p.id === order.productId);
  if (!product || product.stock <= 0) return;

  const newQty = product.stock;
  order.quantity = newQty;
  order.totalPrice = order.unitPrice * newQty;
  order.status = 'accepted';
  order.statusLabel = 'Pesanan Diterima';
  order.confirmationNote = `Jumlah disesuaikan menjadi ${newQty} × ${product.unit} sesuai stok tersedia. Pesanan diterima dan siap diambil.`;
  product.stock = 0;
  product.available = false;
  state.store.lastStockUpdate = new Date().toISOString();
  saveState();

  renderAll();
  showToast(`Pesanan ${order.id} disesuaikan & diterima!`);
}

function bindEvents() {
  els.filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      els.filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.filter = btn.getAttribute('data-filter');
      renderCatalog();
    });
  });

  els.productSelect.addEventListener('change', updateOrderPreview);
  els.quantityInput.addEventListener('input', updateOrderPreview);

  els.qtyMinus.addEventListener('click', () => {
    const current = parseInt(els.quantityInput.value || '1', 10);
    els.quantityInput.value = Math.max(1, current - 1);
    updateOrderPreview();
  });

  els.qtyPlus.addEventListener('click', () => {
    const current = parseInt(els.quantityInput.value || '1', 10);
    els.quantityInput.value = Math.min(500, current + 1);
    updateOrderPreview();
  });

  els.orderForm.addEventListener('submit', handleOrderSubmit);

  els.orderSearchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderOrderHistory();
  });
}

bindEvents();
loadInitialState();
