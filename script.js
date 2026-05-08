const products = [
  {
    id: 1,
    name: "Tẩy Da Chết Mặt Cocoon Cà Phê Đăk Lăk 150ml",
    brand: "Cocoon",
    price: 120000,
    oldPrice: 174000,
    discount: 31,
    sold: 2450,
    rating: 4.8,
    image:
      "https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m3vni8igiu5dac",
    flash: true,
    bestseller: true,
    new: false,
  },
  {
    id: 2,
    name: "Bông Tẩy Trang Hotso Cao Cấp 150 Miếng",
    brand: "Hotso",
    price: 28000,
    oldPrice: 72000,
    discount: 61,
    sold: 3800,
    rating: 4.9,
    image:
      "https://tse4.mm.bing.net/th/id/OIP.wSnMz_tLLFDJb1lALO-OkwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    flash: true,
    bestseller: true,
    new: false,
  },
  {
    id: 3,
    name: "Nước Tẩy Trang L'Oreal Làm Sạch Sâu 400ml",
    brand: "L'Oreal",
    price: 149000,
    oldPrice: 339000,
    discount: 56,
    sold: 2100,
    rating: 4.7,
    image:
      "https://trungsoncare.com/images/detailed/40/nuoc-tay-trang-loreal-sach-sau-trang-diem-400ml__1_.jpg",
    flash: true,
    bestseller: true,
    new: false,
  },
  {
    id: 4,
    name: "Sữa Rửa Mặt CeraVe Sạch Sâu Cho Da Dầu 473ml",
    brand: "CeraVe",
    price: 341000,
    oldPrice: 490000,
    discount: 30,
    sold: 1512,
    rating: 4.9,
    image:
      "https://th.bing.com/th/id/OIP.-0l_eVuOTHB3Kd51cidGpQHaJJ?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    flash: true,
    bestseller: true,
    new: false,
  },
  {
    id: 5,
    name: "Nước Tẩy Trang Bioderma Sensibio H2O 500ml",
    brand: "Bioderma",
    price: 356000,
    oldPrice: 560000,
    discount: 36,
    sold: 2280,
    rating: 4.9,
    image:
      "https://th.bing.com/th/id/OIP.8jv2k22NL6p3AiTgAv6lqQAAAA?w=152&h=191&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    flash: true,
    bestseller: true,
    new: false,
  },
  {
    id: 6,
    name: "Combo 2 Nước Tẩy Trang Cocoon Bí Đao",
    brand: "Cocoon",
    price: 246000,
    oldPrice: 590000,
    discount: 64,
    sold: 1550,
    rating: 5.0,
    image:
      "https://th.bing.com/th/id/OIP.T8gVVeXS_GO1h_sRslxjiQHaHa?w=199&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    flash: true,
    bestseller: false,
    new: false,
  },
  {
    id: 7,
    name: "Kem Chống Nắng Anessa Perfect UV 60ml",
    brand: "Anessa",
    price: 430000,
    oldPrice: 702000,
    discount: 39,
    sold: 412,
    rating: 4.8,
    image:
      "https://th.bing.com/th/id/OIP.cDitnzOaWoiQLcjiPinvFgHaHa?w=209&h=209&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    flash: true,
    bestseller: false,
    new: true,
  },
  {
    id: 8,
    name: "Serum L'Oreal Hyaluronic Acid 30ml",
    brand: "L'Oreal",
    price: 283000,
    oldPrice: 519000,
    discount: 45,
    sold: 448,
    rating: 4.8,
    image:
      "https://th.bing.com/th/id/OIP.VveZ9eMkY80Zf06G1ELN-gHaHa?w=209&h=209&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    flash: true,
    bestseller: true,
    new: false,
  },
  {
    id: 9,
    name: "Nước Hoa Hồng Klairs Supple Preparation 180ml",
    brand: "Klairs",
    price: 186000,
    oldPrice: 435000,
    discount: 57,
    sold: 1700,
    rating: 4.8,
    image:
      "https://th.bing.com/th/id/OIP.Nl1HDv5YTNm5gp5AqmfBBgHaHa?w=209&h=209&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    flash: false,
    bestseller: true,
    new: false,
  },
  {
    id: 10,
    name: "Kem Chống Nắng La Roche-Posay XL SPF50+",
    brand: "La Roche-Posay",
    price: 384000,
    oldPrice: 590000,
    discount: 35,
    sold: 890,
    rating: 4.9,
    image:
      "https://th.bing.com/th/id/OIP.T81BjGcCVp2sGIt_8x6x1QHaHa?w=220&h=220&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    flash: false,
    bestseller: true,
    new: true,
  },
];

let cartCount = 0;
let currentSort = "bestseller";
let priceFrom = null,
  priceTo = null;
let selectedBrands = [];

function renderFlash() {
  const flashGrid = document.getElementById("flashGrid");
  if (!flashGrid) return;
  const flashProducts = products.filter((p) => p.flash).slice(0, 6);
  flashGrid.innerHTML = flashProducts.map((p) => productCardHTML(p)).join("");
  attachCartEvents();
}

function productCardHTML(p) {
  return `
    <div class="product-card">
      <div class="discount">-${p.discount}%</div>
      <div class="product-img"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
      <div class="product-info">
        <div class="price">
          <span class="price-new">${p.price.toLocaleString()} ₫</span>
          <span class="price-old">${p.oldPrice.toLocaleString()} ₫</span>
        </div>
        <div class="product-title">${p.name}</div>
        <div class="rating"><i class="fas fa-star"></i> ${p.rating} (${p.sold} đã bán)</div>
        <button class="add-cart" data-id="${p.id}">🛒 MUA NGAY</button>
      </div>
    </div>
  `;
}

function renderProductGrid() {
  let filtered = [...products];
  if (priceFrom) filtered = filtered.filter((p) => p.price >= priceFrom);
  if (priceTo) filtered = filtered.filter((p) => p.price <= priceTo);
  if (selectedBrands.length)
    filtered = filtered.filter((p) => selectedBrands.includes(p.brand));
  if (currentSort === "priceAsc") filtered.sort((a, b) => a.price - b.price);
  else if (currentSort === "priceDesc")
    filtered.sort((a, b) => b.price - a.price);
  else if (currentSort === "newest") filtered.sort((a, b) => b.new - a.new);
  else filtered.sort((a, b) => b.bestseller - a.bestseller);

  const grid = document.getElementById("productGrid");
  if (grid) {
    grid.innerHTML = filtered.map((p) => productCardHTML(p)).join("");
    attachCartEvents();
    document.getElementById("productCount").innerText =
      `(${filtered.length} sản phẩm)`;
  }
}

function attachCartEvents() {
  document.querySelectorAll(".add-cart").forEach((btn) => {
    btn.removeEventListener("click", cartHandler);
    btn.addEventListener("click", cartHandler);
  });
}

function cartHandler(e) {
  const btn = e.currentTarget;
  cartCount++;
  document.querySelector(".cart-badge").innerText = cartCount;
  showToast(" Đã thêm vào giỏ hàng!");
  btn.innerText = "✓ ĐÃ THÊM";
  btn.style.background = "#ff6b00";
  setTimeout(() => {
    btn.innerText = "🛒 MUA NGAY";
    btn.style.background = "#006241";
  }, 1000);
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.innerText = msg;
  toast.style.display = "block";
  setTimeout(() => (toast.style.display = "none"), 2000);
}

function buildBrandFilter() {
  const brands = [...new Set(products.map((p) => p.brand))];
  const container = document.getElementById("brandFilter");
  if (container) {
    container.innerHTML = brands
      .map(
        (b) =>
          `<label><input type="checkbox" value="${b}" class="brand-cb"> ${b}</label>`,
      )
      .join("");
    document.querySelectorAll(".brand-cb").forEach((cb) => {
      cb.addEventListener("change", () => {
        selectedBrands = Array.from(
          document.querySelectorAll(".brand-cb:checked"),
        ).map((c) => c.value);
        renderProductGrid();
      });
    });
  }
}

function buildHairFilter() {
  const hairDiv = document.getElementById("hairFilter");
  if (hairDiv) {
    hairDiv.innerHTML = `<label><input type="checkbox"> Tóc dễ gãy rụng (8)</label>
                         <label><input type="checkbox"> Tóc khô xơ (3)</label>
                         <label><input type="checkbox"> Da dầu gàu ngứa (2)</label>`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderFlash();
  renderProductGrid();
  buildBrandFilter();
  buildHairFilter();

  document.getElementById("applyPrice")?.addEventListener("click", () => {
    priceFrom = parseInt(document.getElementById("priceFrom").value) || null;
    priceTo = parseInt(document.getElementById("priceTo").value) || null;
    renderProductGrid();
  });

  document.querySelectorAll(".sort-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".sort-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentSort = btn.getAttribute("data-sort");
      renderProductGrid();
    });
  });

  document.getElementById("searchBtn")?.addEventListener("click", () => {
    const keyword = document.getElementById("searchInput").value.toLowerCase();
    if (keyword) {
      const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(keyword),
      );
      const grid = document.getElementById("productGrid");
      grid.innerHTML = filtered.map((p) => productCardHTML(p)).join("");
      attachCartEvents();
      showToast(` Tìm thấy ${filtered.length} sản phẩm`);
    }
  });
});
