import { BUSINESS } from "./config.js";
import { MENU_CATEGORIES, MENU_ITEMS } from "./menu-data.js";

const formatRupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const state = {
  activeCategory: MENU_CATEGORIES[0]?.id ?? "utama",
  orderCount: 0,
  cartItems: {},
};

const cartIcon = `
<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
  <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.25 3.5A1 1 0 007 18h12m-9 4a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" />
</svg>
`;
const addButtonLabel = `
  <span class="hidden sm:inline">Tambah ke Pesanan</span>
  <span class="sm:hidden">Tambah</span>
`;

const categoryIconMap = {
  utama: `
    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M4 12h16a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6Z" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M8 9h8" />
    </svg>
  `,
  pelengkap: `
    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 21c-4-2-7-6-7-10 0-3 2-5 5-5 1.5 0 2.7.6 3.5 1.7C14.3 6.6 15.5 6 17 6c3 0 5 2 5 5 0 4-3 8-10 10Z" />
    </svg>
  `,
  minuman: `
    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M6 3h12l-1.2 14a4 4 0 0 1-4 3h-1.6a4 4 0 0 1-4-3L6 3Z" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 3V1m6 2V1" />
    </svg>
  `,
};

function toWaUrl(message) {
  return `https://wa.me/${BUSINESS.waNumber}?text=${encodeURIComponent(message)}`;
}

function formatDateTime(date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function createReceiptCode(prefix) {
  const now = new Date();
  const part = `${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}${String(now.getSeconds()).padStart(2, "0")}`;
  const datePart = `${String(now.getDate()).padStart(2, "0")}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getFullYear()).slice(-2)}`;
  return `${prefix}-${datePart}-${part}`;
}

function buildDeliveryReceiptMessage() {
  const now = new Date();
  const submittedAt = formatDateTime(now);
  const orderCode = createReceiptCode("ORD");
  const entries = Object.values(state.cartItems);
  const total = entries.reduce((sum, entry) => sum + entry.price * entry.qty, 0);
  const menuLines = entries
    .map(
      (entry, index) =>
        `${String(index + 1).padStart(2, "0")}. ${entry.name}\n    ${entry.qty} x ${formatRupiah.format(entry.price)} = ${formatRupiah.format(entry.price * entry.qty)}`,
    )
    .join("\n");
  const { customerName, tableNumber } = getOrderCustomerData();
  const orderType = "Dine-in (Scan Barcode Meja)";
  const safeTableNumber = tableNumber;

  return [
    `*${BUSINESS.name.toUpperCase()}*`,
    "*FORM PESAN ANTAR*",
    "--------------------------------",
    `No. Invoice : ${orderCode}`,
    `Waktu Kirim : ${submittedAt}`,
    "--------------------------------",
    `Nama        : ${customerName}`,
    `No. Meja    : ${safeTableNumber}`,
    `Jenis Pesan : ${orderType}`,
    "No. HP      : ",
    "Alamat      : ",
    "Detail Menu :",
    menuLines,
    "--------------------------------",
    `Jumlah Item : ${state.orderCount}`,
    `Total       : ${formatRupiah.format(total)}`,
    "Pembayaran  : COD / Transfer",
    "Catatan     : ",
    "--------------------------------",
    "Mohon konfirmasi total, ongkir, dan estimasi kirim.",
    "Terima kasih.",
  ].join("\n");
}

function buildReservationReceiptMessage({ nama, tanggalAcara, jumlahOrang }) {
  const requestCode = createReceiptCode("RSV");
  const submittedAt = formatDateTime(new Date());

  return [
    `*${BUSINESS.name.toUpperCase()}*`,
    "*FORM RESERVASI / BUKBER*",
    "--------------------------------",
    `No. Request : ${requestCode}`,
    `Waktu Kirim : ${submittedAt}`,
    "--------------------------------",
    `Nama        : ${nama}`,
    `Tanggal     : ${tanggalAcara}`,
    `Jumlah      : ${jumlahOrang}`,
    "Jenis Acara : Bukber / Keluarga / Kantor",
    "Catatan     : Mohon info paket menu yang tersedia.",
    "--------------------------------",
    "Mohon dibantu cek ketersediaan slot.",
    "Terima kasih.",
  ].join("\n");
}

function getCategoryCount(categoryId) {
  return MENU_ITEMS.filter((item) => item.category === categoryId).length;
}

function recalculateOrderCount() {
  state.orderCount = Object.values(state.cartItems).reduce(
    (sum, entry) => sum + entry.qty,
    0,
  );
}

function getOrderCustomerData() {
  const customerNameInput = document.getElementById("orderCustomerName");
  const tableNumberInput = document.getElementById("orderTableNumber");

  const customerName = customerNameInput
    ? customerNameInput.value.trim()
    : "";
  const tableNumber = tableNumberInput
    ? tableNumberInput.value.trim().toUpperCase()
    : "";

  return { customerName, tableNumber };
}

function focusCheckoutSection() {
  const checkout = document.getElementById("orderCheckout");
  checkout?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function validateOrderBeforeSend() {
  recalculateOrderCount();

  if (state.orderCount < 1) {
    showOrderToast("Tambahkan menu ke keranjang dulu.", "error");
    focusCheckoutSection();
    return false;
  }

  const { customerName } = getOrderCustomerData();
  if (!customerName) {
    showOrderToast("Isi nama pemesan terlebih dahulu.", "error");
    focusCheckoutSection();
    document.getElementById("orderCustomerName")?.focus();
    return false;
  }

  const { tableNumber } = getOrderCustomerData();
  if (!tableNumber) {
    showOrderToast("Nomor meja wajib diisi.", "error");
    focusCheckoutSection();
    document.getElementById("orderTableNumber")?.focus();
    return false;
  }

  return true;
}

function updateCheckoutSteps() {
  const stepOne = document.querySelector('#checkoutSteps [data-step="1"]');
  const stepTwo = document.querySelector('#checkoutSteps [data-step="2"]');
  if (!stepOne && !stepTwo) return;
  const { customerName, tableNumber } = getOrderCustomerData();
  const hasItems = state.orderCount > 0;
  const hasIdentity = Boolean(customerName && tableNumber);

  const paintStep = (element, variant) => {
    if (!element) return;
    element.classList.remove(
      "bg-maroon-600",
      "text-white",
      "border-maroon-600",
      "bg-spice-500",
      "border-spice-500",
      "text-maroon-400",
      "bg-white",
      "border-maroon-100",
      "text-maroon-700",
    );

    if (variant === "primary") {
      element.classList.add("bg-maroon-600", "text-white", "border-maroon-600");
      return;
    }

    if (variant === "accent") {
      element.classList.add("bg-spice-500", "text-white", "border-spice-500");
      return;
    }

    element.classList.add("bg-white", "text-maroon-400", "border-maroon-100");
  };

  paintStep(stepOne, hasIdentity ? "primary" : hasItems ? "accent" : "idle");
  paintStep(stepTwo, hasItems && hasIdentity ? "accent" : hasIdentity ? "primary" : "idle");
}

function renderMiniCartBar() {
  const miniCart = document.getElementById("miniCartBar");
  const miniCount = document.getElementById("miniCartCount");
  const miniTotal = document.getElementById("miniCartTotal");
  const miniAction = document.getElementById("miniCartAction");
  const miniActionLabel = document.getElementById("miniCartActionLabel");
  if (!miniCart || !miniCount || !miniTotal) return;

  miniCount.textContent = String(state.orderCount);
  const total = Object.values(state.cartItems).reduce(
    (sum, entry) => sum + entry.price * entry.qty,
    0,
  );
  miniTotal.textContent = formatRupiah.format(total);

  if (miniAction) {
    miniAction.href = state.orderCount > 0 ? "#orderCheckout" : "#menu";
  }
  if (miniActionLabel) {
    miniActionLabel.textContent = state.orderCount > 0
      ? "Lihat Keranjang & Checkout"
      : "Mulai Pilih Menu";
  }
  miniCart.classList.remove("hidden");
}

function renderCartSummary() {
  const summaryElement = document.getElementById("cartSummary");
  const totalElement = document.getElementById("cartTotal");
  const subtotalElement = document.getElementById("cartSubtotal");
  const grandTotalElement = document.getElementById("cartGrandTotal");
  const itemBadgeElement = document.getElementById("cartItemBadge");
  if (!summaryElement || !totalElement) return;

  recalculateOrderCount();

  const entries = Object.entries(state.cartItems);
  const total = entries.reduce((sum, [, entry]) => sum + entry.price * entry.qty, 0);

  totalElement.textContent = formatRupiah.format(total);
  if (subtotalElement) subtotalElement.textContent = formatRupiah.format(total);
  if (grandTotalElement) grandTotalElement.textContent = formatRupiah.format(total);
  if (itemBadgeElement) itemBadgeElement.textContent = `${state.orderCount} item`;

  if (entries.length < 1) {
    summaryElement.innerHTML =
      '<li class="rounded-xl border border-dashed border-maroon-200 bg-cream px-3 py-3 text-sm font-medium text-maroon-500">Keranjang masih kosong.</li>';
    renderMiniCartBar();
    updateCheckoutSteps();
    return;
  }

  summaryElement.innerHTML = entries
    .map(
      ([itemId, entry]) => `
        <li class="rounded-xl border border-maroon-100 bg-white px-3 py-3">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <p
                class="text-sm font-bold text-maroon-700"
                style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;"
              >
                ${entry.name}
              </p>
              <p class="mt-0.5 text-[11px] font-medium text-maroon-500">${formatRupiah.format(entry.price)} / porsi</p>
            </div>
            <p class="whitespace-nowrap text-sm font-extrabold text-maroon-700">${formatRupiah.format(entry.qty * entry.price)}</p>
          </div>
          <div class="mt-2.5 flex items-center justify-between gap-2">
            <div class="inline-flex items-center rounded-full border border-maroon-200 bg-cream p-0.5">
              <button
                type="button"
                data-cart-action="decrease"
                data-item-id="${itemId}"
                aria-label="Kurangi ${entry.name}"
                class="inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-extrabold text-maroon-700 transition hover:bg-maroon-100"
              >
                -
              </button>
              <span class="min-w-[2.1rem] text-center text-xs font-extrabold text-maroon-700">${entry.qty}</span>
              <button
                type="button"
                data-cart-action="increase"
                data-item-id="${itemId}"
                aria-label="Tambah ${entry.name}"
                class="inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-extrabold text-maroon-700 transition hover:bg-maroon-100"
              >
                +
              </button>
            </div>
            <button
              type="button"
              data-cart-action="remove"
              data-item-id="${itemId}"
              class="rounded-full px-2 py-1 text-[11px] font-bold text-maroon-500 transition hover:bg-maroon-50 hover:text-maroon-700"
            >
              Hapus
            </button>
          </div>
        </li>
      `,
    )
    .join("");

  renderMiniCartBar();
  updateCheckoutSteps();
}

function setupBusinessLinks() {
  document.querySelectorAll("[data-wa-order]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (!validateOrderBeforeSend()) return;
      window.open(toWaUrl(buildDeliveryReceiptMessage()), "_blank", "noopener,noreferrer");
    });
  });

  document.querySelectorAll("[data-business-phone-link]").forEach((link) => {
    link.href = `tel:+${BUSINESS.waNumber}`;
    link.textContent = BUSINESS.displayPhone;
  });

  document.querySelectorAll("[data-business-biolink]").forEach((link) => {
    link.href = BUSINESS.bioLink;
  });
}

function renderMenuTabs() {
  const tabsRoot = document.getElementById("menuTabs");
  if (!tabsRoot) return;

  tabsRoot.innerHTML = MENU_CATEGORIES.map((category) => {
    const isActive = category.id === state.activeCategory;
    const categoryIcon = categoryIconMap[category.id] ?? categoryIconMap.utama;
    const activeClass = isActive
      ? "bg-maroon-600 text-white border-maroon-600 shadow-lg shadow-maroon-200 ring-2 ring-spice-300/70 ring-offset-1"
      : "border-maroon-200 bg-white text-maroon-700 hover:bg-maroon-50";

    return `
      <button
        type="button"
        data-tab="${category.id}"
        role="tab"
        aria-selected="${isActive ? "true" : "false"}"
        class="inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-bold transition ${activeClass}"
      >
        <span class="grid h-6 w-6 place-content-center rounded-full ${isActive ? "bg-white/20 text-white" : "bg-maroon-50 text-maroon-700"}">
          ${categoryIcon}
        </span>
        <span class="whitespace-nowrap">${category.label}</span>
        <span class="rounded-full ${isActive ? "bg-white/25 text-white" : "bg-maroon-100 text-maroon-700"} px-2 py-0.5 text-xs">
          ${getCategoryCount(category.id)}
        </span>
      </button>
    `;
  }).join("");
}

function renderMenuCards() {
  const menuGrid = document.getElementById("menuGrid");
  if (!menuGrid) return;

  const filteredItems = MENU_ITEMS.filter((item) => item.category === state.activeCategory);

  menuGrid.innerHTML = filteredItems
    .map(
      (item, index) => {
        const fallbackSrc = item.fallbackImage ?? item.image;
        const quickTag = item.price <= 20000
          ? "Hemat"
          : item.heatLevel.toLowerCase().includes("pedas")
            ? "Pedas"
            : "Best Seller";
        return `
        <article
          class="card-spotlight reveal overflow-hidden rounded-lg border border-maroon-100/70 bg-white shadow-md shadow-maroon-100/40 sm:rounded-2xl sm:shadow-lg"
          style="transition-delay:${index * 55}ms"
          data-reveal
        >
          <div class="relative">
            <img src="${item.image}" onerror="this.onerror=null;this.src='${fallbackSrc}'" alt="${item.alt}" class="h-32 w-full object-cover object-center sm:h-56" loading="lazy" />
            <div class="absolute left-2 top-2 rounded-full bg-maroon-700/90 px-2 py-0.5 text-[10px] font-bold text-white sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">${item.badge}</div>
            <div class="absolute right-2 top-2 rounded-full bg-spice-500/95 px-2 py-0.5 text-[10px] font-bold text-white sm:right-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">${quickTag}</div>
          </div>
          <div class="space-y-2.5 p-3 sm:space-y-3 sm:p-5">
            <div class="flex items-start justify-between gap-2">
              <h3
                class="text-sm font-extrabold text-maroon-700 sm:text-lg"
                style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;"
              >
                ${item.name}
              </h3>
              <p class="rounded-full bg-maroon-50 px-2 py-0.5 text-[11px] font-extrabold text-maroon-700 sm:px-3 sm:py-1 sm:text-sm">${formatRupiah.format(item.price)}</p>
            </div>
            <p class="hidden text-xs font-semibold text-maroon-600 sm:block">${item.prepTime} &middot; ${item.heatLevel}</p>
            <button
              data-add-order
              data-item-id="${item.id}"
              data-item-name="${item.name}"
              class="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-spice-500 px-2.5 py-2 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-spice-600 sm:gap-2 sm:px-4 sm:text-sm"
              type="button"
            >
              ${cartIcon}
              ${addButtonLabel}
            </button>
          </div>
        </article>
      `;
      },
    )
    .join("");

  refreshRevealTargets();
}

function setupTabs() {
  const tabsRoot = document.getElementById("menuTabs");
  if (!tabsRoot) return;

  tabsRoot.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tab]");
    if (!button) return;

    const selectedTab = button.dataset.tab;
    if (!selectedTab || selectedTab === state.activeCategory) return;

    state.activeCategory = selectedTab;
    renderMenuTabs();
    renderMenuCards();
  });
}

function setOrderCount() {
  const counter = document.getElementById("orderCount");
  if (counter) counter.textContent = String(state.orderCount);
  renderMiniCartBar();
  updateCheckoutSteps();
}

function showOrderToast(message, type = "success") {
  const toast = document.getElementById("orderToast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.remove("bg-maroon-700", "bg-red-600");
  toast.classList.add(type === "error" ? "bg-red-600" : "bg-maroon-700");
  toast.classList.remove("translate-y-4", "opacity-0", "sm:translate-x-8");
  toast.classList.add("translate-y-0", "opacity-100", "sm:translate-x-0");

  window.clearTimeout(showOrderToast.timerId);
  showOrderToast.timerId = window.setTimeout(() => {
    toast.classList.add("translate-y-4", "opacity-0", "sm:translate-x-8");
    toast.classList.remove("translate-y-0", "opacity-100", "sm:translate-x-0");
  }, 1300);
}
showOrderToast.timerId = null;

function setupAddToOrder() {
  const menuGrid = document.getElementById("menuGrid");
  if (!menuGrid) return;

  menuGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add-order]");
    if (!button) return;

    const itemId = button.dataset.itemId;
    const itemName = button.dataset.itemName ?? "Item";
    const itemData = MENU_ITEMS.find((menuItem) => menuItem.id === itemId);
    if (!itemId || !itemData) return;

    const existingEntry = state.cartItems[itemId];
    if (existingEntry) {
      existingEntry.qty += 1;
    } else {
      state.cartItems[itemId] = {
        id: itemData.id,
        name: itemData.name,
        price: itemData.price,
        qty: 1,
      };
    }

    recalculateOrderCount();
    setOrderCount();
    renderCartSummary();
    showOrderToast(`${itemName} ditambahkan - ${state.orderCount} item`);

    button.classList.remove("bg-spice-500", "hover:bg-spice-600");
    button.classList.add("bg-maroon-600");
    button.innerHTML = "<span>Ditambahkan</span>";

    window.setTimeout(() => {
      button.classList.remove("bg-maroon-600");
      button.classList.add("bg-spice-500", "hover:bg-spice-600");
      button.innerHTML = `${cartIcon}${addButtonLabel}`;
    }, 800);
  });
}

function setupCartSummaryActions() {
  const summaryElement = document.getElementById("cartSummary");
  if (!summaryElement) return;

  summaryElement.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-cart-action]");
    if (!actionButton) return;

    const action = actionButton.dataset.cartAction;
    const itemId = actionButton.dataset.itemId;
    const currentEntry = itemId ? state.cartItems[itemId] : null;
    if (!action || !itemId || !currentEntry) return;

    if (action === "increase") {
      currentEntry.qty += 1;
      recalculateOrderCount();
      setOrderCount();
      renderCartSummary();
      showOrderToast(`${currentEntry.name} ditambah`);
      return;
    }

    if (action === "decrease") {
      if (currentEntry.qty > 1) {
        currentEntry.qty -= 1;
      } else {
        delete state.cartItems[itemId];
      }
      recalculateOrderCount();
      setOrderCount();
      renderCartSummary();
      showOrderToast(`${currentEntry.name} dikurangi`);
      return;
    }

    if (action === "remove") {
      delete state.cartItems[itemId];
      recalculateOrderCount();
      setOrderCount();
      renderCartSummary();
      showOrderToast(`${currentEntry.name} dihapus`);
    }
  });
}

function setupReservationForm() {
  const form = document.getElementById("waForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nama = document.getElementById("nama")?.value.trim();
    const tanggal = document.getElementById("tanggal")?.value;
    const jumlah = document.getElementById("jumlah")?.value;
    if (!nama || !tanggal || !jumlah) return;

    const eventDate = new Date(`${tanggal}T00:00:00`);
    const formattedDate = Number.isNaN(eventDate.getTime())
      ? tanggal
      : new Intl.DateTimeFormat("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(eventDate);

    const message = buildReservationReceiptMessage({
      nama,
      tanggalAcara: formattedDate,
      jumlahOrang: jumlah,
    });

    window.open(toWaUrl(message), "_blank", "noopener,noreferrer");
  });
}

function setupCheckoutInputs() {
  const customerNameInput = document.getElementById("orderCustomerName");
  const tableNumberInput = document.getElementById("orderTableNumber");
  if (!customerNameInput || !tableNumberInput) return;

  const onInputChange = () => updateCheckoutSteps();
  customerNameInput.addEventListener("input", onInputChange);
  tableNumberInput.addEventListener("input", onInputChange);
}

function setupGuideModal() {
  const guideModal = document.getElementById("guideModal");
  if (!guideModal) return;

  const openButtons = document.querySelectorAll("[data-open-guide]");
  const closeButtons = guideModal.querySelectorAll("[data-close-guide]");
  const backdrop = guideModal.querySelector("[data-guide-backdrop]");

  const openModal = () => {
    const quickSheet = document.getElementById("quickMenuSheet");
    quickSheet?.classList.add("hidden");
    guideModal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  };

  const closeModal = () => {
    guideModal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  };

  openButtons.forEach((button) => {
    button.addEventListener("click", openModal);
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  backdrop?.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !guideModal.classList.contains("hidden")) {
      closeModal();
    }
  });
}

function setupQuickMenuSheet() {
  const sheet = document.getElementById("quickMenuSheet");
  if (!sheet) return;

  const openButtons = document.querySelectorAll("[data-open-quick-menu]");
  const closeButtons = sheet.querySelectorAll("[data-close-quick-menu]");
  const backdrop = sheet.querySelector("[data-quick-backdrop]");

  const openSheet = () => {
    sheet.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  };

  const closeSheet = () => {
    sheet.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  };

  openButtons.forEach((button) => {
    button.addEventListener("click", openSheet);
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeSheet);
  });

  backdrop?.addEventListener("click", closeSheet);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !sheet.classList.contains("hidden")) {
      closeSheet();
    }
  });
}

function setupPromoCountdown() {
  const countdownElement = document.getElementById("promoCountdown");
  const slotCountElement = document.getElementById("promoSlotCount");
  if (!countdownElement) return;

  const updateCountdown = () => {
    const now = new Date();
    const resetTime = new Date(now);
    resetTime.setHours(22, 0, 0, 0);
    if (now >= resetTime) {
      resetTime.setDate(resetTime.getDate() + 1);
    }

    const diffMs = Math.max(0, resetTime.getTime() - now.getTime());
    const hours = Math.floor(diffMs / 3600000);
    const minutes = Math.floor((diffMs % 3600000) / 60000);
    const seconds = Math.floor((diffMs % 60000) / 1000);
    countdownElement.textContent = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (slotCountElement) {
      const hourlyDrop = Math.max(0, now.getHours() - 10);
      const dynamicSlots = Math.max(4, 18 - hourlyDrop);
      slotCountElement.textContent = String(dynamicSlots);
    }
  };

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
}

function setupPwa() {
  if (typeof window === "undefined") return;

  const installButtons = document.querySelectorAll("[data-install-app]");
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches
    || window.navigator.standalone === true;
  let deferredPrompt = null;

  const setInstallButtonsVisible = (visible) => {
    installButtons.forEach((button) => {
      button.classList.toggle("hidden", !visible);
    });
  };

  if (isStandalone) {
    setInstallButtonsVisible(false);
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    if (!isStandalone) {
      setInstallButtonsVisible(true);
    }
  });

  installButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      deferredPrompt = null;
      setInstallButtonsVisible(false);

      if (choice?.outcome === "accepted") {
        showOrderToast("Instalasi aplikasi dimulai.");
      }
    });
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    setInstallButtonsVisible(false);
    showOrderToast("Aplikasi DoozeKuliner berhasil dipasang.");
  });

  if (!("serviceWorker" in navigator)) return;

  if (import.meta.env.DEV) {
    // Keep dev server free from stale caches.
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      registrations.forEach((registration) => registration.unregister());
    });
    return;
  }

  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("/sw.js");
    } catch (error) {
      // no-op
    }
  });
}

const revealObserver =
  typeof window !== "undefined" && "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.14,
          rootMargin: "0px 0px -40px 0px",
        },
      )
    : null;

function refreshRevealTargets() {
  document.querySelectorAll("[data-reveal]").forEach((element) => {
    element.classList.add("reveal");
    if (revealObserver) {
      revealObserver.observe(element);
    } else {
      element.classList.add("in-view");
    }
  });
}

function init() {
  setupBusinessLinks();
  renderMenuTabs();
  renderMenuCards();
  setupTabs();
  setupAddToOrder();
  setupCartSummaryActions();
  setupCheckoutInputs();
  setupReservationForm();
  setupQuickMenuSheet();
  setupGuideModal();
  setupPromoCountdown();
  setupPwa();
  setOrderCount();
  renderCartSummary();
  refreshRevealTargets();
}

init();
