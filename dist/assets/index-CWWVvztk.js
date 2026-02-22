(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function t(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(n){if(n.ep)return;n.ep=!0;const o=t(n);fetch(n.href,o)}})();const p={name:"DoozeKuliner",waNumber:"6285830184722",displayPhone:"085830184722",bioLink:"https://lynk.id/rasaaceh"},L=[{id:"utama",label:"Makanan Utama"},{id:"pelengkap",label:"Pelengkap & Sayur"},{id:"minuman",label:"Minuman"}],E=[{id:"utama-1",category:"utama",name:"Mie Aceh Daging",price:38e3,badge:"Top Seller",prepTime:"12-15 menit",heatLevel:"Pedas sedang",image:"./assets/images/asli/mie-aceh-daging.jpg",fallbackImage:"https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=900&q=80",alt:"Mie Aceh daging"},{id:"utama-2",category:"utama",name:"Ayam Tangkap",price:42e3,badge:"Chef Choice",prepTime:"15-18 menit",heatLevel:"Pedas ringan",image:"./assets/images/asli/ayam-tangkap.jpg",fallbackImage:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",alt:"Ayam Tangkap khas Aceh"},{id:"utama-3",category:"utama",name:"Rendang Rempah",price:45e3,badge:"Signature",prepTime:"18-20 menit",heatLevel:"Pedas kuat",image:"./assets/images/asli/rendang-rempah.jpg",fallbackImage:"https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",alt:"Rendang rempah"},{id:"pelengkap-1",category:"pelengkap",name:"Tumis Kangkung",price:18e3,badge:"Fresh",prepTime:"8-10 menit",heatLevel:"Non pedas",image:"./assets/images/asli/tumis-kangkung.jpg",fallbackImage:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",alt:"Tumis kangkung"},{id:"pelengkap-2",category:"pelengkap",name:"Sambal Ganja",price:12e3,badge:"Viral",prepTime:"5 menit",heatLevel:"Pedas kuat",image:"./assets/images/asli/sambal-ganja.jpg",fallbackImage:"https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?auto=format&fit=crop&w=900&q=80",alt:"Sambal ganja khas Aceh"},{id:"pelengkap-3",category:"pelengkap",name:"Acar & Lalapan",price:1e4,badge:"Best Pair",prepTime:"5 menit",heatLevel:"Segar",image:"./assets/images/asli/acar-lalapan.jpg",fallbackImage:"https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80",alt:"Acar dan lalapan segar"},{id:"minuman-1",category:"minuman",name:"Es Timun Serut",price:14e3,badge:"Favorit Bukber",prepTime:"4 menit",heatLevel:"Dingin segar",image:"./assets/images/asli/es-timun-serut.jpg",fallbackImage:"https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=900&q=80",alt:"Es timun serut"},{id:"minuman-2",category:"minuman",name:"Teh Tarik Aceh",price:16e3,badge:"Classic",prepTime:"6 menit",heatLevel:"Hangat",image:"./assets/images/asli/teh-tarik-aceh.jpg",fallbackImage:"https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80",alt:"Teh tarik Aceh"},{id:"minuman-3",category:"minuman",name:"Kopi Sanger",price:18e3,badge:"Premium",prepTime:"6-8 menit",heatLevel:"Strong",image:"./assets/images/asli/kopi-sanger.jpg",fallbackImage:"https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=900&q=80",alt:"Kopi sanger Aceh"}],m=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}),i={activeCategory:L[0]?.id??"utama",orderCount:0,cartItems:{}},S=`
<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
  <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.25 3.5A1 1 0 007 18h12m-9 4a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" />
</svg>
`,$=`
  <span class="hidden sm:inline">Tambah ke Pesanan</span>
  <span class="sm:hidden">Tambah</span>
`,C={utama:`
    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M4 12h16a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6Z" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M8 9h8" />
    </svg>
  `,pelengkap:`
    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 21c-4-2-7-6-7-10 0-3 2-5 5-5 1.5 0 2.7.6 3.5 1.7C14.3 6.6 15.5 6 17 6c3 0 5 2 5 5 0 4-3 8-10 10Z" />
    </svg>
  `,minuman:`
    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M6 3h12l-1.2 14a4 4 0 0 1-4 3h-1.6a4 4 0 0 1-4-3L6 3Z" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 3V1m6 2V1" />
    </svg>
  `};function T(e){return`https://wa.me/${p.waNumber}?text=${encodeURIComponent(e)}`}function B(e){return new Intl.DateTimeFormat("id-ID",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(e)}function M(e){const a=new Date,t=`${String(a.getHours()).padStart(2,"0")}${String(a.getMinutes()).padStart(2,"0")}${String(a.getSeconds()).padStart(2,"0")}`,r=`${String(a.getDate()).padStart(2,"0")}${String(a.getMonth()+1).padStart(2,"0")}${String(a.getFullYear()).slice(-2)}`;return`${e}-${r}-${t}`}function A(){const a=B(new Date),t=M("ORD"),r=Object.values(i.cartItems),n=r.reduce((u,b)=>u+b.price*b.qty,0),o=r.map((u,b)=>`${String(b+1).padStart(2,"0")}. ${u.name}
    ${u.qty} x ${m.format(u.price)} = ${m.format(u.price*u.qty)}`).join(`
`),{customerName:s,tableNumber:c}=y(),d="Dine-in (Scan Barcode Meja)",v=c;return[`*${p.name.toUpperCase()}*`,"*FORM PESAN ANTAR*","--------------------------------",`No. Invoice : ${t}`,`Waktu Kirim : ${a}`,"--------------------------------",`Nama        : ${s}`,`No. Meja    : ${v}`,`Jenis Pesan : ${d}`,"No. HP      : ","Alamat      : ","Detail Menu :",o,"--------------------------------",`Jumlah Item : ${i.orderCount}`,`Total       : ${m.format(n)}`,"Pembayaran  : COD / Transfer","Catatan     : ","--------------------------------","Mohon konfirmasi total, ongkir, dan estimasi kirim.","Terima kasih."].join(`
`)}function D({nama:e,tanggalAcara:a,jumlahOrang:t}){const r=M("RSV"),n=B(new Date);return[`*${p.name.toUpperCase()}*`,"*FORM RESERVASI / BUKBER*","--------------------------------",`No. Request : ${r}`,`Waktu Kirim : ${n}`,"--------------------------------",`Nama        : ${e}`,`Tanggal     : ${a}`,`Jumlah      : ${t}`,"Jenis Acara : Bukber / Keluarga / Kantor","Catatan     : Mohon info paket menu yang tersedia.","--------------------------------","Mohon dibantu cek ketersediaan slot.","Terima kasih."].join(`
`)}function O(e){return E.filter(a=>a.category===e).length}function g(){i.orderCount=Object.values(i.cartItems).reduce((e,a)=>e+a.qty,0)}function y(){const e=document.getElementById("orderCustomerName"),a=document.getElementById("orderTableNumber"),t=e?e.value.trim():"",r=a?a.value.trim().toUpperCase():"";return{customerName:t,tableNumber:r}}function k(){document.getElementById("orderCheckout")?.scrollIntoView({behavior:"smooth",block:"center"})}function P(){if(g(),i.orderCount<1)return l("Tambahkan menu ke keranjang dulu.","error"),k(),!1;const{customerName:e}=y();if(!e)return l("Isi nama pemesan terlebih dahulu.","error"),k(),document.getElementById("orderCustomerName")?.focus(),!1;const{tableNumber:a}=y();return a?!0:(l("Nomor meja wajib diisi.","error"),k(),document.getElementById("orderTableNumber")?.focus(),!1)}function w(){const e=document.querySelector('#checkoutSteps [data-step="1"]'),a=document.querySelector('#checkoutSteps [data-step="2"]');if(!e&&!a)return;const{customerName:t,tableNumber:r}=y(),n=i.orderCount>0,o=!!(t&&r),s=(c,d)=>{if(c){if(c.classList.remove("bg-maroon-600","text-white","border-maroon-600","bg-spice-500","border-spice-500","text-maroon-400","bg-white","border-maroon-100","text-maroon-700"),d==="primary"){c.classList.add("bg-maroon-600","text-white","border-maroon-600");return}if(d==="accent"){c.classList.add("bg-spice-500","text-white","border-spice-500");return}c.classList.add("bg-white","text-maroon-400","border-maroon-100")}};s(e,o?"primary":n?"accent":"idle"),s(a,n&&o?"accent":o?"primary":"idle")}function x(){const e=document.getElementById("miniCartBar"),a=document.getElementById("miniCartCount"),t=document.getElementById("miniCartTotal"),r=document.getElementById("miniCartAction"),n=document.getElementById("miniCartActionLabel");if(!e||!a||!t)return;a.textContent=String(i.orderCount);const o=Object.values(i.cartItems).reduce((s,c)=>s+c.price*c.qty,0);t.textContent=m.format(o),r&&(r.href=i.orderCount>0?"#orderCheckout":"#menu"),n&&(n.textContent=i.orderCount>0?"Lihat Keranjang & Checkout":"Mulai Pilih Menu"),e.classList.remove("hidden")}function f(){const e=document.getElementById("cartSummary"),a=document.getElementById("cartTotal"),t=document.getElementById("cartSubtotal"),r=document.getElementById("cartGrandTotal"),n=document.getElementById("cartItemBadge");if(!e||!a)return;g();const o=Object.entries(i.cartItems),s=o.reduce((c,[,d])=>c+d.price*d.qty,0);if(a.textContent=m.format(s),t&&(t.textContent=m.format(s)),r&&(r.textContent=m.format(s)),n&&(n.textContent=`${i.orderCount} item`),o.length<1){e.innerHTML='<li class="rounded-xl border border-dashed border-maroon-200 bg-cream px-3 py-3 text-sm font-medium text-maroon-500">Keranjang masih kosong.</li>',x(),w();return}e.innerHTML=o.map(([c,d])=>`
        <li class="rounded-xl border border-maroon-100 bg-white px-3 py-3">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <p
                class="text-sm font-bold text-maroon-700"
                style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;"
              >
                ${d.name}
              </p>
              <p class="mt-0.5 text-[11px] font-medium text-maroon-500">${m.format(d.price)} / porsi</p>
            </div>
            <p class="whitespace-nowrap text-sm font-extrabold text-maroon-700">${m.format(d.qty*d.price)}</p>
          </div>
          <div class="mt-2.5 flex items-center justify-between gap-2">
            <div class="inline-flex items-center rounded-full border border-maroon-200 bg-cream p-0.5">
              <button
                type="button"
                data-cart-action="decrease"
                data-item-id="${c}"
                aria-label="Kurangi ${d.name}"
                class="inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-extrabold text-maroon-700 transition hover:bg-maroon-100"
              >
                -
              </button>
              <span class="min-w-[2.1rem] text-center text-xs font-extrabold text-maroon-700">${d.qty}</span>
              <button
                type="button"
                data-cart-action="increase"
                data-item-id="${c}"
                aria-label="Tambah ${d.name}"
                class="inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-extrabold text-maroon-700 transition hover:bg-maroon-100"
              >
                +
              </button>
            </div>
            <button
              type="button"
              data-cart-action="remove"
              data-item-id="${c}"
              class="rounded-full px-2 py-1 text-[11px] font-bold text-maroon-500 transition hover:bg-maroon-50 hover:text-maroon-700"
            >
              Hapus
            </button>
          </div>
        </li>
      `).join(""),x(),w()}function R(){document.querySelectorAll("[data-wa-order]").forEach(e=>{e.addEventListener("click",a=>{a.preventDefault(),P()&&window.open(T(A()),"_blank","noopener,noreferrer")})}),document.querySelectorAll("[data-business-phone-link]").forEach(e=>{e.href=`tel:+${p.waNumber}`,e.textContent=p.displayPhone}),document.querySelectorAll("[data-business-biolink]").forEach(e=>{e.href=p.bioLink})}function j(){const e=document.getElementById("menuTabs");e&&(e.innerHTML=L.map(a=>{const t=a.id===i.activeCategory,r=C[a.id]??C.utama,n=t?"bg-maroon-600 text-white border-maroon-600 shadow-lg shadow-maroon-200 ring-2 ring-spice-300/70 ring-offset-1":"border-maroon-200 bg-white text-maroon-700 hover:bg-maroon-50";return`
      <button
        type="button"
        data-tab="${a.id}"
        role="tab"
        aria-selected="${t?"true":"false"}"
        class="inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-bold transition ${n}"
      >
        <span class="grid h-6 w-6 place-content-center rounded-full ${t?"bg-white/20 text-white":"bg-maroon-50 text-maroon-700"}">
          ${r}
        </span>
        <span class="whitespace-nowrap">${a.label}</span>
        <span class="rounded-full ${t?"bg-white/25 text-white":"bg-maroon-100 text-maroon-700"} px-2 py-0.5 text-xs">
          ${O(a.id)}
        </span>
      </button>
    `}).join(""))}function q(){const e=document.getElementById("menuGrid");if(!e)return;const a=E.filter(t=>t.category===i.activeCategory);e.innerHTML=a.map((t,r)=>{const n=t.fallbackImage??t.image,o=t.price<=2e4?"Hemat":t.heatLevel.toLowerCase().includes("pedas")?"Pedas":"Best Seller";return`
        <article
          class="card-spotlight reveal overflow-hidden rounded-lg border border-maroon-100/70 bg-white shadow-md shadow-maroon-100/40 sm:rounded-2xl sm:shadow-lg"
          style="transition-delay:${r*55}ms"
          data-reveal
        >
          <div class="relative">
            <img src="${t.image}" onerror="this.onerror=null;this.src='${n}'" alt="${t.alt}" class="h-32 w-full object-cover object-center sm:h-56" loading="lazy" />
            <div class="absolute left-2 top-2 rounded-full bg-maroon-700/90 px-2 py-0.5 text-[10px] font-bold text-white sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">${t.badge}</div>
            <div class="absolute right-2 top-2 rounded-full bg-spice-500/95 px-2 py-0.5 text-[10px] font-bold text-white sm:right-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">${o}</div>
          </div>
          <div class="space-y-2.5 p-3 sm:space-y-3 sm:p-5">
            <div class="flex items-start justify-between gap-2">
              <h3
                class="text-sm font-extrabold text-maroon-700 sm:text-lg"
                style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;"
              >
                ${t.name}
              </h3>
              <p class="rounded-full bg-maroon-50 px-2 py-0.5 text-[11px] font-extrabold text-maroon-700 sm:px-3 sm:py-1 sm:text-sm">${m.format(t.price)}</p>
            </div>
            <p class="hidden text-xs font-semibold text-maroon-600 sm:block">${t.prepTime} &middot; ${t.heatLevel}</p>
            <button
              data-add-order
              data-item-id="${t.id}"
              data-item-name="${t.name}"
              class="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-spice-500 px-2.5 py-2 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-spice-600 sm:gap-2 sm:px-4 sm:text-sm"
              type="button"
            >
              ${S}
              ${$}
            </button>
          </div>
        </article>
      `}).join(""),N()}function H(){const e=document.getElementById("menuTabs");e&&e.addEventListener("click",a=>{const t=a.target.closest("[data-tab]");if(!t)return;const r=t.dataset.tab;!r||r===i.activeCategory||(i.activeCategory=r,j(),q())})}function h(){const e=document.getElementById("orderCount");e&&(e.textContent=String(i.orderCount)),x(),w()}function l(e,a="success"){const t=document.getElementById("orderToast");t&&(t.textContent=e,t.classList.remove("bg-maroon-700","bg-red-600"),t.classList.add(a==="error"?"bg-red-600":"bg-maroon-700"),t.classList.remove("translate-y-4","opacity-0","sm:translate-x-8"),t.classList.add("translate-y-0","opacity-100","sm:translate-x-0"),window.clearTimeout(l.timerId),l.timerId=window.setTimeout(()=>{t.classList.add("translate-y-4","opacity-0","sm:translate-x-8"),t.classList.remove("translate-y-0","opacity-100","sm:translate-x-0")},1300))}l.timerId=null;function K(){const e=document.getElementById("menuGrid");e&&e.addEventListener("click",a=>{const t=a.target.closest("[data-add-order]");if(!t)return;const r=t.dataset.itemId,n=t.dataset.itemName??"Item",o=E.find(c=>c.id===r);if(!r||!o)return;const s=i.cartItems[r];s?s.qty+=1:i.cartItems[r]={id:o.id,name:o.name,price:o.price,qty:1},g(),h(),f(),l(`${n} ditambahkan - ${i.orderCount} item`),t.classList.remove("bg-spice-500","hover:bg-spice-600"),t.classList.add("bg-maroon-600"),t.innerHTML="<span>Ditambahkan</span>",window.setTimeout(()=>{t.classList.remove("bg-maroon-600"),t.classList.add("bg-spice-500","hover:bg-spice-600"),t.innerHTML=`${S}${$}`},800)})}function F(){const e=document.getElementById("cartSummary");e&&e.addEventListener("click",a=>{const t=a.target.closest("[data-cart-action]");if(!t)return;const r=t.dataset.cartAction,n=t.dataset.itemId,o=n?i.cartItems[n]:null;if(!(!r||!n||!o)){if(r==="increase"){o.qty+=1,g(),h(),f(),l(`${o.name} ditambah`);return}if(r==="decrease"){o.qty>1?o.qty-=1:delete i.cartItems[n],g(),h(),f(),l(`${o.name} dikurangi`);return}r==="remove"&&(delete i.cartItems[n],g(),h(),f(),l(`${o.name} dihapus`))}})}function U(){const e=document.getElementById("waForm");e&&e.addEventListener("submit",a=>{a.preventDefault();const t=document.getElementById("nama")?.value.trim(),r=document.getElementById("tanggal")?.value,n=document.getElementById("jumlah")?.value;if(!t||!r||!n)return;const o=new Date(`${r}T00:00:00`),s=Number.isNaN(o.getTime())?r:new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(o),c=D({nama:t,tanggalAcara:s,jumlahOrang:n});window.open(T(c),"_blank","noopener,noreferrer")})}function G(){const e=document.getElementById("orderCustomerName"),a=document.getElementById("orderTableNumber");if(!e||!a)return;const t=()=>w();e.addEventListener("input",t),a.addEventListener("input",t)}function V(){const e=document.getElementById("guideModal");if(!e)return;const a=document.querySelectorAll("[data-open-guide]"),t=e.querySelectorAll("[data-close-guide]"),r=e.querySelector("[data-guide-backdrop]"),n=()=>{document.getElementById("quickMenuSheet")?.classList.add("hidden"),e.classList.remove("hidden"),document.body.classList.add("overflow-hidden")},o=()=>{e.classList.add("hidden"),document.body.classList.remove("overflow-hidden")};a.forEach(s=>{s.addEventListener("click",n)}),t.forEach(s=>{s.addEventListener("click",o)}),r?.addEventListener("click",o),document.addEventListener("keydown",s=>{s.key==="Escape"&&!e.classList.contains("hidden")&&o()})}function z(){const e=document.getElementById("quickMenuSheet");if(!e)return;const a=document.querySelectorAll("[data-open-quick-menu]"),t=e.querySelectorAll("[data-close-quick-menu]"),r=e.querySelector("[data-quick-backdrop]"),n=()=>{e.classList.remove("hidden"),document.body.classList.add("overflow-hidden")},o=()=>{e.classList.add("hidden"),document.body.classList.remove("overflow-hidden")};a.forEach(s=>{s.addEventListener("click",n)}),t.forEach(s=>{s.addEventListener("click",o)}),r?.addEventListener("click",o),document.addEventListener("keydown",s=>{s.key==="Escape"&&!e.classList.contains("hidden")&&o()})}function W(){const e=document.getElementById("promoCountdown"),a=document.getElementById("promoSlotCount");if(!e)return;const t=()=>{const r=new Date,n=new Date(r);n.setHours(22,0,0,0),r>=n&&n.setDate(n.getDate()+1);const o=Math.max(0,n.getTime()-r.getTime()),s=Math.floor(o/36e5),c=Math.floor(o%36e5/6e4),d=Math.floor(o%6e4/1e3);if(e.textContent=`${String(s).padStart(2,"0")}:${String(c).padStart(2,"0")}:${String(d).padStart(2,"0")}`,a){const v=Math.max(0,r.getHours()-10),u=Math.max(4,18-v);a.textContent=String(u)}};t(),window.setInterval(t,1e3)}function J(){if(typeof window>"u")return;const e=document.querySelectorAll("[data-install-app]"),a=window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0;let t=null;const r=n=>{e.forEach(o=>{o.classList.toggle("hidden",!n)})};a&&r(!1),window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),t=n,a||r(!0)}),e.forEach(n=>{n.addEventListener("click",async()=>{if(!t)return;t.prompt();const o=await t.userChoice;t=null,r(!1),o?.outcome==="accepted"&&l("Instalasi aplikasi dimulai.")})}),window.addEventListener("appinstalled",()=>{t=null,r(!1),l("Aplikasi DoozeKuliner berhasil dipasang.")}),"serviceWorker"in navigator&&window.addEventListener("load",async()=>{try{await navigator.serviceWorker.register("/sw.js")}catch{}})}const I=typeof window<"u"&&"IntersectionObserver"in window?new IntersectionObserver(e=>{e.forEach(a=>{a.isIntersecting&&(a.target.classList.add("in-view"),I.unobserve(a.target))})},{threshold:.14,rootMargin:"0px 0px -40px 0px"}):null;function N(){document.querySelectorAll("[data-reveal]").forEach(e=>{e.classList.add("reveal"),I?I.observe(e):e.classList.add("in-view")})}function _(){R(),j(),q(),H(),K(),F(),G(),U(),z(),V(),W(),J(),h(),f(),N()}_();
