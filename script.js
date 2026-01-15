// ======================
// VEND — Locação e Insumos (v5)
// Atualizações deste pedido:
// - Novas máquinas com variação Solúvel / Grão (ONIX e JADE)
// - Seguro / Valor do equipamento por máquina no contrato (HTML + Word)
// - Fluxo final: cliente deve ENVIAR o contrato no WhatsApp (sem PIX no site)
// ======================

// ======================
// CONFIG
// ======================
const STORAGE_KEY = "vend_store_v5";

// WhatsApp oficial da empresa (somente números, com DDI+DDD)
const COMPANY_WHATSAPP_NUMBER = "5516993129889";
const COMPANY_WHATSAPP_DISPLAY = "+55 16 99312-9889";
const COMPANY_NAME = "MP Coffee Drinks";

// Preço das máquinas por quantidade de dias (PACOTE TOTAL, igual para qualquer máquina)
const MACHINE_PACKAGES = [
  { days: 1, total: 100.00 },
  { days: 2, total: 150.00 },
  { days: 3, total: 210.00 },
  { days: 4, total: 250.00 },
  { days: 5, total: 300.00 },
];

const MIN_MACHINE_DAYS = 1;
const MAX_MACHINE_DAYS = Math.max(...MACHINE_PACKAGES.map(p => p.days));

// Frete (VEND leva e traz) por cidade
const DELIVERY_CITIES = [
  { id: "descalvado", label: "Descalvado", fee: 60.00 },
  { id: "sao_carlos", label: "São Carlos", fee: 150.00 },
  { id: "porto_ferreira", label: "Porto Ferreira", fee: 100.00 },
  { id: "pirassununga", label: "Pirassununga", fee: 150.00 },
  { id: "santa_rita", label: "Santa Rita do Passa Quatro", fee: 150.00 },
];

// ======================
// TABELAS DE DOSES (já estavam prontas)
// ======================
const PRICING_DOSE_CHOCOLATE = {
  type: "doses",
  unitLabel: "dose(s)",
  minQty: 50,
  step: 10,
  quick: [50, 100, 500],
  tiers: [
    { min: 500, unitPrice: 1.10 },
    { min: 100, unitPrice: 1.30 },
    { min: 50,  unitPrice: 1.50 },
  ],
};

const PRICING_DOSE_COFFEE = {
  type: "doses",
  unitLabel: "dose(s)",
  minQty: 100,
  step: 10,
  quick: [100, 250, 500],
  tiers: [
    { min: 500, unitPrice: 0.80 },
    { min: 250, unitPrice: 0.90 },
    { min: 100, unitPrice: 1.00 },
  ],
};

const PRICING_DOSE_MILK = {
  type: "doses",
  unitLabel: "dose(s)",
  minQty: 100,
  step: 10,
  quick: [100, 250, 500],
  tiers: [
    { min: 500, unitPrice: 1.30 },
    { min: 250, unitPrice: 1.50 },
    { min: 100, unitPrice: 1.60 },
  ],
};

// Chá — mantive exatamente a regra que você passou
const PRICING_DOSE_TEA = {
  type: "doses",
  unitLabel: "dose(s)",
  minQty: 100,
  step: 10,
  quick: [100, 250, 500],
  tiers: [
    { min: 500, unitPrice: 0.75 },
    { min: 250, unitPrice: 0.90 },
    { min: 100, unitPrice: 0.80 },
  ],
};

// ======================
// CATÁLOGO
// ======================

// Máquinas (agora com Solúvel / Grão e SEGURO/VALOR DO EQUIPAMENTO)
const MACHINES = [
  {
    id: "rubi_plus",
    name: "Máquina de Bebidas Quentes RUBI+",
    subtitle: "Locação por pacote (1 a 5 dias)",
    image: "assets/img/machines/rubi-plus.png",
    insuranceValue: 9172.00, // SEGURO / VALOR DO EQUIPAMENTO
  },

  {
    id: "onix_plus_soluvel",
    name: "Máquina de Bebidas Quentes ONIX+ (Solúvel)",
    subtitle: "Locação por pacote (1 a 5 dias)",
    image: "assets/img/machines/onix-plus.png", // mesma imagem para ONIX
    insuranceValue: 12392.00,
  },
  {
    id: "onix_plus_grao",
    name: "Máquina de Bebidas Quentes ONIX+ (Grão)",
    subtitle: "Locação por pacote (1 a 5 dias)",
    image: "assets/img/machines/onix-plus.png", // mesma imagem para ONIX
    insuranceValue: 18944.00,
  },

  {
    id: "jade_plus_soluvel",
    name: "Máquina de Bebidas Quentes JADE+ (Solúvel)",
    subtitle: "Locação por pacote (1 a 5 dias)",
    image: "assets/img/machines/jade-plus.png", // mesma imagem para JADE
    insuranceValue: 14232.00,
  },
  {
    id: "jade_plus_grao",
    name: "Máquina de Bebidas Quentes JADE+ (Grão)",
    subtitle: "Locação por pacote (1 a 5 dias)",
    image: "assets/img/machines/jade-plus.png", // mesma imagem para JADE
    insuranceValue: 20784.00,
  },
];

// Insumos (regras já aplicadas no pedido anterior)
const SUPPLIES = [
  // Cafés = tabela do café liofilizado
  {
    id: "cafe_campo_grande_red_1kg",
    name: "Café em Grão Campo Grande Red 1Kg",
    subtitle: "Café • vendido por doses • Açúcar por conta do cliente",
    pricing: PRICING_DOSE_COFFEE,
    image: "assets/img/supplies/cafe-campo-grande-red-1kg.png"
  },
  {
    id: "cafe_liofilizado_510g",
    name: "Café Liofilizado 510g",
    subtitle: "Café solúvel • vendido por doses • Açúcar por conta do cliente",
    pricing: PRICING_DOSE_COFFEE,
    image: "assets/img/supplies/cafe-liofilizado-510g.png"
  },
  {
    id: "cafe_gold_valle_graos_classico_1kg",
    name: "Café Gold Valle em Grãos Clássico 1Kg",
    subtitle: "Café gourmet • vendido por doses • Açúcar por conta do cliente",
    pricing: PRICING_DOSE_COFFEE,
    image: "assets/img/supplies/cafe-gold-valle-graos-classico-1kg.png"
  },

  // Leite = tabela nova
  {
    id: "leite_po_integral_vend_1kg",
    name: "Leite em pó Integral VEND 1Kg",
    subtitle: "Leite instantâneo • vendido por doses",
    pricing: PRICING_DOSE_MILK,
    image: "assets/img/supplies/leite-po-integral-vend-1kg.png"
  },

  // Chocolates = tabela do chocolate
  {
    id: "chocolate_vend_1kg",
    name: "Bebida Chocolate VEND 1Kg",
    subtitle: "Chocolate para bebidas quentes • vendido por doses • Açúcar por conta do cliente",
    pricing: PRICING_DOSE_CHOCOLATE,
    image: "assets/img/supplies/chocolate-vend-1kg.png"
  },
  {
    id: "chocolate_cremoso_vend_105kg",
    name: "Chocolate Cremoso VEND 1,05 Kg",
    subtitle: "Chocolate cremoso • vendido por doses • Açúcar por conta do cliente",
    pricing: PRICING_DOSE_CHOCOLATE,
    image: "assets/img/supplies/chocolate-cremoso-vend-105kg.png"
  },

  // Cappuccinos = mesma tabela do chocolate
  {
    id: "cappuccino_vanilla_vend_1kg",
    name: "Cappuccino Vanilla VEND 1Kg",
    subtitle: "Cappuccino • vendido por doses (mesma tabela do chocolate)",
    pricing: PRICING_DOSE_CHOCOLATE,
    image: "assets/img/supplies/cappuccino-vanilla-vend-1kg.png"
  },
  {
    id: "cappuccino_tradicional_1kg",
    name: "Cappuccino Tradicional 1Kg",
    subtitle: "Exclusivo para máquinas vending • vendido por doses (mesma tabela do chocolate)",
    pricing: PRICING_DOSE_CHOCOLATE,
    image: "assets/img/supplies/cappuccino-tradicional-1kg.png"
  },
  {
    id: "cappuccino_avela_vend_1kg",
    name: "Cappuccino Avelã VEND 1Kg",
    subtitle: "Cappuccino • vendido por doses (mesma tabela do chocolate)",
    pricing: PRICING_DOSE_CHOCOLATE,
    image: "assets/img/supplies/cappuccino-avela-vend-1kg.png"
  },

  // Chá = tabela nova
  {
    id: "cha_mate_limao_vendin_1kg",
    name: "Chá Mate Limão Vendin 1Kg",
    subtitle: "Chá Mate sabor limão • vendido por doses",
    pricing: PRICING_DOSE_TEA,
    image: "assets/img/supplies/cha-mate-limao-vendin-1kg.png"
  },
];

// ======================
// STORAGE / ESTADO
// ======================
function defaultStore(){
  return {
    route: "machines",
    cart: { machines: [], supplies: [] },
    deliveryMode: "cliente",  // "cliente" | "vend"
    deliveryCity: "descalvado"
  };
}

function loadStore(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return defaultStore();
    const parsed = JSON.parse(raw);

    if(!parsed.cart || !Array.isArray(parsed.cart.machines) || !Array.isArray(parsed.cart.supplies)){
      return defaultStore();
    }

    return {
      route: parsed.route || "machines",
      cart: parsed.cart,
      deliveryMode: parsed.deliveryMode === "vend" ? "vend" : "cliente",
      deliveryCity: typeof parsed.deliveryCity === "string" ? parsed.deliveryCity : "descalvado",
    };
  }catch{
    return defaultStore();
  }
}

function saveStore(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    route: state.route,
    cart: state.cart,
    deliveryMode: state.deliveryMode,
    deliveryCity: state.deliveryCity
  }));
}

const state = loadStore();

// ======================
// HELPERS
// ======================
function formatBRL(n){
  return Number(n || 0).toLocaleString("pt-BR", { style:"currency", currency:"BRL" });
}

function clamp(n, min, max){
  return Math.max(min, Math.min(max, n));
}

function getMachineById(id){ return MACHINES.find(m => m.id === id); }
function getSupplyById(id){ return SUPPLIES.find(s => s.id === id); }

function machinePackagePrice(days){
  const d = clamp(days, MIN_MACHINE_DAYS, MAX_MACHINE_DAYS);
  const found = MACHINE_PACKAGES.find(p => p.days === d);
  return found ? found.total : MACHINE_PACKAGES[MACHINE_PACKAGES.length - 1].total;
}

function machineEffectiveDaily(days){
  const total = machinePackagePrice(days);
  return total / Math.max(1, days);
}

function machineInsuranceValue(machineId){
  const def = getMachineById(machineId);
  return def ? Number(def.insuranceValue || 0) : 0;
}

function getDeliveryFee(){
  if(state.deliveryMode !== "vend") return 0;
  const c = DELIVERY_CITIES.find(x => x.id === state.deliveryCity);
  return c ? c.fee : 0;
}

function resolveTierPrice(tiers, qty){
  const sorted = [...tiers].sort((a,b)=> b.min - a.min);
  for(const t of sorted){
    if(qty >= t.min) return t.unitPrice;
  }
  return sorted[sorted.length - 1].unitPrice;
}

function supplyPricing(def, qty){
  if(def.pricing.type === "fixed"){
    const unit = def.pricing.unitPrice;
    return {
      type: "fixed",
      unitLabel: def.pricing.unitLabel || "un",
      unitPrice: unit,
      total: unit * qty,
      minQty: def.pricing.minQty || 1,
      step: def.pricing.step || 1,
    };
  }

  const unit = resolveTierPrice(def.pricing.tiers, qty);
  return {
    type: "doses",
    unitLabel: def.pricing.unitLabel || "dose(s)",
    unitPrice: unit,
    total: unit * qty,
    minQty: def.pricing.minQty || 1,
    step: def.pricing.step || 1,
  };
}

function supplyDisplayPrice(def){
  if(def.pricing.type === "fixed"){
    return `<b>${formatBRL(def.pricing.unitPrice)}</b>`;
  }
  const sorted = [...def.pricing.tiers].sort((a,b)=> a.unitPrice - b.unitPrice);
  const cheapest = sorted[0].unitPrice;
  const priciest = sorted[sorted.length - 1].unitPrice;
  const minQty = def.pricing.minQty;

  return `<b>${formatBRL(cheapest)}</b>–<b>${formatBRL(priciest)}</b> / ${def.pricing.unitLabel} <span class="small">• mín. ${minQty}</span>`;
}

function tierChips(def){
  if(def.pricing.type !== "doses") return "";
  const sorted = [...def.pricing.tiers].sort((a,b)=> a.min - b.min);
  return `
    <div class="chips">
      ${sorted.map(t => `
        <span class="chip">≥ ${t.min} ${def.pricing.unitLabel}: <b>${formatBRL(t.unitPrice)}</b></span>
      `).join("")}
    </div>
  `;
}

function machineChips(){
  return `
    <div class="chips">
      ${MACHINE_PACKAGES.map(p => `
        <span class="chip">${p.days} dia${p.days>1?"s":""}: <b>${formatBRL(p.total)}</b></span>
      `).join("")}
    </div>
  `;
}

function badgeCount(){
  // doses contam como 1 item no badge
  let count = state.cart.machines.length;
  for(const s of state.cart.supplies){
    const def = getSupplyById(s.id);
    if(def && def.pricing.type === "fixed") count += s.qty;
    else count += 1;
  }
  return count;
}

// ======================
// NORMALIZA CARRINHO (evita itens antigos quebrando)
// ======================
function normalizeCart(){
  let changed = false;

  // machines
  state.cart.machines = (state.cart.machines || [])
    .filter(m => getMachineById(m.id))
    .map(m => {
      const days = clamp(Number(m.days || 1), MIN_MACHINE_DAYS, MAX_MACHINE_DAYS);
      if(days !== m.days) changed = true;
      return { id: m.id, days };
    });

  // supplies
  const newSup = [];
  for(const s of (state.cart.supplies || [])){
    const def = getSupplyById(s.id);
    if(!def){ changed = true; continue; }

    let qty = Math.floor(Number(s.qty || 0));
    if(qty <= 0){ changed = true; continue; }

    if(def.pricing.type === "fixed"){
      if(qty < 1){ qty = 1; changed = true; }
    }else{
      const min = def.pricing.minQty || 1;
      const step = def.pricing.step || 1;

      if(qty < min){ qty = min; changed = true; }
      if(step > 1){
        const snapped = Math.ceil(qty / step) * step;
        if(snapped !== qty){ qty = snapped; changed = true; }
      }
    }

    newSup.push({ id: s.id, qty });
  }

  state.cart.supplies = newSup;

  if(changed) saveStore();
}
normalizeCart();

// ======================
// CART MUTATIONS
// ======================
function upsertMachine(id, days){
  const d = clamp(days, MIN_MACHINE_DAYS, MAX_MACHINE_DAYS);
  const it = state.cart.machines.find(x => x.id === id);
  if(it) it.days = d;
  else state.cart.machines.push({ id, days: d });
  saveStore();
}

function removeMachine(id){
  state.cart.machines = state.cart.machines.filter(x => x.id !== id);
  saveStore();
}

function upsertSupply(id, qty){
  const def = getSupplyById(id);
  if(!def) return;

  let q = Math.floor(Number(qty || 0));
  if(q <= 0){
    state.cart.supplies = state.cart.supplies.filter(x => x.id !== id);
    saveStore();
    return;
  }

  if(def.pricing.type === "fixed"){
    q = Math.max(1, q);
  }else{
    const min = def.pricing.minQty || 1;
    const step = def.pricing.step || 1;
    if(q < min) q = min;
    if(step > 1) q = Math.ceil(q / step) * step;
  }

  const it = state.cart.supplies.find(x => x.id === id);
  if(it) it.qty = q;
  else state.cart.supplies.push({ id, qty: q });
  saveStore();
}

function changeSupplyBy(id, delta){
  const def = getSupplyById(id);
  if(!def) return;

  const it = state.cart.supplies.find(x => x.id === id);

  if(!it){
    const start = def.pricing.type === "doses" ? (def.pricing.minQty || 1) : 1;
    upsertSupply(id, start);
    return;
  }

  const q = it.qty + delta;

  if(def.pricing.type === "fixed"){
    if(q <= 0) upsertSupply(id, 0);
    else upsertSupply(id, q);
  }else{
    const min = def.pricing.minQty || 1;
    if(q < min) upsertSupply(id, 0);
    else upsertSupply(id, q);
  }
}

function computeTotals(){
  let machinesTotal = 0;
  for(const m of state.cart.machines){
    machinesTotal += machinePackagePrice(m.days);
  }

  let suppliesTotal = 0;
  for(const s of state.cart.supplies){
    const def = getSupplyById(s.id);
    if(!def) continue;
    const pr = supplyPricing(def, s.qty);
    suppliesTotal += pr.total;
  }

  const deliveryTotal = getDeliveryFee();
  const total = machinesTotal + suppliesTotal + deliveryTotal;

  return { machinesTotal, suppliesTotal, deliveryTotal, total };
}

// ======================
// UI / ROUTER
// ======================
const view = document.getElementById("view");
const screenTitle = document.getElementById("screenTitle");
const cartBadge = document.getElementById("cartBadge");
const backBtn = document.getElementById("backBtn");
const cartBtn = document.getElementById("cartBtn");

document.querySelectorAll(".tab").forEach(btn=>{
  btn.addEventListener("click", ()=> go(btn.dataset.route));
});
cartBtn.addEventListener("click", ()=> go("cart"));
backBtn.addEventListener("click", ()=>{
  if(state.route !== "machines") go("machines");
});

function go(route){
  state.route = route;
  saveStore();
  document.querySelectorAll(".tab").forEach(b=>{
    b.classList.toggle("active", b.dataset.route === route);
  });
  render();
}

function render(){
  cartBadge.textContent = String(badgeCount());

  if(state.route === "machines"){
    screenTitle.textContent = "Máquinas Vend";
    view.innerHTML = renderMachines();
    bindMachines();
    return;
  }

  if(state.route === "supplies"){
    screenTitle.textContent = "Insumos";
    view.innerHTML = renderSupplies();
    bindSupplies();
    return;
  }

  if(state.route === "cart"){
    screenTitle.textContent = "Carrinho";
    view.innerHTML = renderCart();
    bindCart();
    return;
  }

  if(state.route === "contract"){
    screenTitle.textContent = "Contrato";
    view.innerHTML = renderContract();
    bindContract();
    return;
  }
}

// ======================
// RENDERS
// ======================
function renderMachines(){
  return `
    <h2 class="sectionTitle">Máquinas disponíveis</h2>

    <div class="panel" style="margin-bottom:12px;">
      <div style="font-weight:900;">Tabela de locação (qualquer máquina)</div>
      <div class="small">Valores por pacote total (quanto mais dias, menor fica por dia).</div>
      ${machineChips()}
      <div class="small" style="margin-top:10px; opacity:.9;">
        <b>Seguro / Valor do equipamento:</b> aparece no contrato como valor de referência para responsabilidade
        em caso de dano/extravio.
      </div>
    </div>

    <div class="list">
      ${MACHINES.map(m => `
        <div class="card">
          <div class="thumb">
            <img src="${m.image}" alt="${m.name}">
          </div>

          <div class="info">
            <p class="name">${m.name}</p>
            <p class="sub">${m.subtitle}</p>

            <div class="price">
              Locação: <b>${formatBRL(machinePackagePrice(1))}</b> a <b>${formatBRL(machinePackagePrice(5))}</b> (1 a 5 dias)
            </div>

            <div class="small" style="margin-top:6px;">
              Seguro / Valor do equipamento: <b>${formatBRL(m.insuranceValue)}</b>
            </div>
          </div>

          <button class="plusBtn" data-add-machine="${m.id}" title="Adicionar">+</button>
        </div>
      `).join("")}
    </div>
  `;
}

function renderSupplies(){
  return `
    <h2 class="sectionTitle">Insumos</h2>

    <div class="note">
      <b>Aviso:</b> Açúcar é por conta do cliente.
      <br/>Cafés, chocolates, cappuccinos, leite e chá são vendidos por <b>doses</b> (com mínimos e tabela).
    </div>

    <div class="list" style="margin-top:12px;">
      ${SUPPLIES.map(s => `
        <div class="card">
          <div class="thumb">
            <img src="${s.image}" alt="${s.name}">
          </div>

          <div class="info">
            <p class="name">${s.name}</p>
            <p class="sub">${s.subtitle || " "}</p>
            <div class="price">${supplyDisplayPrice(s)}</div>
            ${tierChips(s)}
          </div>

          <button class="plusBtn" data-add-supply="${s.id}" title="Adicionar">+</button>
        </div>
      `).join("")}
    </div>
  `;
}

function renderCart(){
  const totals = computeTotals();

  const machinesHtml = state.cart.machines.length
    ? state.cart.machines.map(m => {
        const def = getMachineById(m.id);
        const total = machinePackagePrice(m.days);
        const eff = machineEffectiveDaily(m.days);
        const ins = def ? Number(def.insuranceValue || 0) : 0;

        return `
          <div class="panel" style="margin-bottom:12px;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
              <div style="min-width:0;">
                <div style="font-weight:900;">${def ? def.name : m.id}</div>
                <div class="small">
                  ${m.days} dia(s) • <b>${formatBRL(total)}</b>
                  <span style="opacity:.8;">(≈ ${formatBRL(eff)}/dia)</span>
                </div>
                <div class="small" style="opacity:.9;">
                  Seguro / Valor do equipamento: <b>${formatBRL(ins)}</b>
                </div>
              </div>
              <button class="iconbtn" data-remove-machine="${m.id}" title="Remover">🗑️</button>
            </div>

            <hr class="sep" />

            <div>
              <div class="small">Dias (máx. ${MAX_MACHINE_DAYS})</div>
              <div class="qty">
                <button data-days-dec="${m.id}">−</button>
                <span>${m.days}</span>
                <button data-days-inc="${m.id}">+</button>
              </div>
            </div>
          </div>
        `;
      }).join("")
    : `<div class="panel">Nenhuma máquina adicionada.</div>`;

  const suppliesHtml = state.cart.supplies.length
    ? state.cart.supplies.map(s => {
        const def = getSupplyById(s.id);
        if(!def) return "";

        const pr = supplyPricing(def, s.qty);
        const lineInfo = `${formatBRL(pr.unitPrice)} / ${pr.unitLabel} • mín. ${pr.minQty} ${pr.unitLabel}`;
        const step = pr.step;

        return `
          <div class="card">
            <div class="thumb"><img src="${def.image}" alt="${def.name}"></div>

            <div class="info">
              <p class="name">${def.name}</p>
              <p class="sub">${lineInfo}</p>

              <div class="small" style="margin-top:6px;">
                Quantidade: <b>${s.qty}</b> ${pr.unitLabel} • Total: <b>${formatBRL(pr.total)}</b>
              </div>

              <div class="qty" style="margin-top:10px;">
                <button data-supply-dec="${def.id}">−</button>
                <span>${s.qty}</span>
                <button data-supply-inc="${def.id}">+</button>
              </div>

              <div class="small" style="margin-top:8px; opacity:.9;">
                (Ajuste em passos de ${step} ${pr.unitLabel}. Se ficar abaixo do mínimo, o item é removido.)
              </div>
            </div>

            <button class="iconbtn" data-remove-supply="${def.id}" title="Remover">🗑️</button>
          </div>
        `;
      }).join("")
    : `<div class="panel">Nenhum insumo adicionado.</div>`;

  const deliveryFee = getDeliveryFee();
  const city = DELIVERY_CITIES.find(c => c.id === state.deliveryCity);

  return `
    <h2 class="sectionTitle">Máquinas</h2>
    ${machinesHtml}

    <h2 class="sectionTitle" style="margin-top:18px;">Insumos</h2>
    <div class="list">${suppliesHtml}</div>

    <h2 class="sectionTitle" style="margin-top:18px;">Leva e traz / Frete</h2>
    <div class="panel">
      <div class="row">
        <div>
          <div style="font-weight:900;">Modo</div>
          <div class="small">Cliente leva e traz (R$ 0) ou VEND leva e traz (frete por cidade)</div>
        </div>
        <select class="input" id="deliveryMode">
          <option value="cliente" ${state.deliveryMode==="cliente"?"selected":""}>Cliente leva e traz</option>
          <option value="vend" ${state.deliveryMode==="vend"?"selected":""}>VEND leva e traz</option>
        </select>
      </div>

      ${state.deliveryMode === "vend" ? `
        <div class="row">
          <div>
            <div style="font-weight:900;">Cidade</div>
            <div class="small">Selecione a cidade para calcular o frete</div>
          </div>
          <select class="input" id="deliveryCity">
            ${DELIVERY_CITIES.map(c => `
              <option value="${c.id}" ${state.deliveryCity===c.id?"selected":""}>${c.label}</option>
            `).join("")}
          </select>
        </div>
      ` : ``}

      <div class="row">
        <div>
          <div style="font-weight:900;">Valor</div>
          <div class="small">
            ${state.deliveryMode === "vend"
              ? `Cidade: <b>${city ? city.label : "-"}</b>`
              : `Sem frete (cliente leva e traz)`
            }
          </div>
        </div>
        <div class="v">${formatBRL(deliveryFee)}</div>
      </div>
    </div>

    <h2 class="sectionTitle" style="margin-top:18px;">Resumo</h2>
    <div class="panel">
      <div class="row"><div class="k">Máquinas</div><div class="v">${formatBRL(totals.machinesTotal)}</div></div>
      <div class="row"><div class="k">Insumos</div><div class="v">${formatBRL(totals.suppliesTotal)}</div></div>
      <div class="row"><div class="k">Leva e traz / Frete</div><div class="v">${formatBRL(totals.deliveryTotal)}</div></div>
      <div class="row"><div class="k">Total</div><div class="v">${formatBRL(totals.total)}</div></div>

      <hr class="sep" />
      <button class="btn" id="goContract">Continuar para contrato</button>
    </div>
  `;
}

// ======================
// BIND: LISTS
// ======================
function bindMachines(){
  document.querySelectorAll("[data-add-machine]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      openAddMachineModal(btn.dataset.addMachine);
    });
  });
}

function bindSupplies(){
  document.querySelectorAll("[data-add-supply]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = btn.dataset.addSupply;
      const def = getSupplyById(id);
      if(!def) return;

      if(def.pricing.type === "doses"){
        openAddDoseSupplyModal(id);
      }else{
        changeSupplyBy(id, 1);
        toast("Insumo adicionado ao carrinho.");
        render();
      }
    });
  });
}

// ======================
// BIND: CART
// ======================
function bindCart(){
  document.querySelectorAll("[data-remove-machine]").forEach(b=>{
    b.addEventListener("click", ()=>{
      removeMachine(b.dataset.removeMachine);
      render();
    });
  });

  document.querySelectorAll("[data-days-inc]").forEach(b=>{
    b.addEventListener("click", ()=>{
      const it = state.cart.machines.find(x=> x.id === b.dataset.daysInc);
      if(!it) return;

      const next = clamp(it.days + 1, MIN_MACHINE_DAYS, MAX_MACHINE_DAYS);
      if(next === it.days){
        toast(`Máximo de ${MAX_MACHINE_DAYS} dias. Para mais dias, consultar.`);
        return;
      }
      it.days = next;
      saveStore();
      render();
    });
  });

  document.querySelectorAll("[data-days-dec]").forEach(b=>{
    b.addEventListener("click", ()=>{
      const it = state.cart.machines.find(x=> x.id === b.dataset.daysDec);
      if(!it) return;

      it.days = clamp(it.days - 1, MIN_MACHINE_DAYS, MAX_MACHINE_DAYS);
      saveStore();
      render();
    });
  });

  document.querySelectorAll("[data-supply-inc]").forEach(b=>{
    b.addEventListener("click", ()=>{
      const def = getSupplyById(b.dataset.supplyInc);
      if(!def) return;
      const step = def.pricing.step || 1;
      changeSupplyBy(def.id, step);
      render();
    });
  });

  document.querySelectorAll("[data-supply-dec]").forEach(b=>{
    b.addEventListener("click", ()=>{
      const def = getSupplyById(b.dataset.supplyDec);
      if(!def) return;
      const step = def.pricing.step || 1;
      changeSupplyBy(def.id, -step);
      render();
    });
  });

  document.querySelectorAll("[data-remove-supply]").forEach(b=>{
    b.addEventListener("click", ()=>{
      upsertSupply(b.dataset.removeSupply, 0);
      render();
    });
  });

  const modeEl = document.getElementById("deliveryMode");
  if(modeEl){
    modeEl.addEventListener("change", (e)=>{
      state.deliveryMode = e.target.value === "vend" ? "vend" : "cliente";
      saveStore();
      render();
    });
  }

  const cityEl = document.getElementById("deliveryCity");
  if(cityEl){
    cityEl.addEventListener("change", (e)=>{
      state.deliveryCity = e.target.value;
      saveStore();
      render();
    });
  }

  document.getElementById("goContract").addEventListener("click", ()=> go("contract"));
}

// ======================
// CONTRACT (HTML)
// ======================
function renderContract(){
  const totals = computeTotals();
  const city = DELIVERY_CITIES.find(c => c.id === state.deliveryCity);

  const machineLines = state.cart.machines.map(m=>{
    const def = getMachineById(m.id);
    const pkg = machinePackagePrice(m.days);
    const ins = def ? Number(def.insuranceValue || 0) : 0;

    return `
      <li>
        <b>${def ? def.name : m.id}</b>
        — ${m.days} dia(s)
        — <b>${formatBRL(pkg)}</b>
        <span style="opacity:.85;">(≈ ${formatBRL(pkg/m.days)}/dia)</span>
        <br/>
        <span class="small">Seguro / Valor do equipamento: <b>${formatBRL(ins)}</b></span>
      </li>
    `;
  }).join("");

  const supplyLines = state.cart.supplies.map(s=>{
    const def = getSupplyById(s.id);
    if(!def) return "";
    const pr = supplyPricing(def, s.qty);

    return `
      <li>
        <b>${def.name}</b> — Qtd: ${s.qty} ${pr.unitLabel}
        — ${formatBRL(pr.unitPrice)} / ${pr.unitLabel}
        — <b>${formatBRL(pr.total)}</b>
      </li>
    `;
  }).join("");

  const deliveryLabel = state.deliveryMode === "vend"
    ? `VEND leva e traz — ${city ? city.label : "-"}`
    : "Cliente leva e traz";

  const insuranceList = state.cart.machines.map(m=>{
    const def = getMachineById(m.id);
    if(!def) return "";
    return `<li><b>${def.name}</b> — Seguro/Valor do equipamento: <b>${formatBRL(def.insuranceValue)}</b></li>`;
  }).join("");

  return `
    <div class="panel">
      <h2 style="margin:0 0 8px 0;">Contrato de Locação e Responsabilidade</h2>
      <div class="small">
        Preencha, baixe em Word e envie o contrato para o WhatsApp da empresa.
      </div>

      <div class="note">
        <b>Envio do contrato:</b> após baixar o Word, envie o arquivo para
        <b>${COMPANY_WHATSAPP_DISPLAY}</b> para confirmação e alinhamento do pedido.
      </div>

      <hr class="sep" />

      <div class="grid2">
        <div>
          <div class="small">Nome do cliente</div>
          <input class="input" id="c_name" placeholder="Nome completo" />
        </div>
        <div>
          <div class="small">CPF/CNPJ</div>
          <input class="input" id="c_doc" placeholder="000.000.000-00" />
        </div>
        <div>
          <div class="small">Telefone</div>
          <input class="input" id="c_phone" placeholder="(00) 00000-0000" />
        </div>
        <div>
          <div class="small">Endereço (se VEND leva e traz)</div>
          <input class="input" id="c_address" placeholder="Rua, número, bairro, cidade" />
        </div>
      </div>

      <div class="note">
        <b>Observação:</b> Açúcar é por conta do cliente (não incluso nos insumos).
      </div>

      <hr class="sep" />

      <div>
        <div style="font-weight:900; margin-bottom:6px;">Itens do pedido</div>

        <div class="small">Máquinas</div>
        <ul>${machineLines || "<li>Nenhuma</li>"}</ul>

        <div class="small">Insumos</div>
        <ul>${supplyLines || "<li>Nenhum</li>"}</ul>
      </div>

      <hr class="sep" />

      <div>
        <div style="font-weight:900; margin-bottom:6px;">Seguro / Valor do equipamento</div>
        <div class="small" style="line-height:1.5;">
          Valores informados para referência de responsabilidade em caso de dano, avaria, extravio ou perda total.
        </div>
        <ul>${insuranceList || "<li>Nenhuma máquina</li>"}</ul>
      </div>

      <hr class="sep" />

      <div>
        <div style="font-weight:900; margin-bottom:6px;">Leva e traz / Frete</div>
        <div class="small" style="line-height:1.5;">
          Modo: <b>${deliveryLabel}</b><br/>
          Frete: <b>${formatBRL(getDeliveryFee())}</b>
        </div>
      </div>

      <hr class="sep" />

      <div>
        <div style="font-weight:900; margin-bottom:6px;">Valores</div>
        <div class="small" style="line-height:1.5;">
          Máquinas: <b>${formatBRL(totals.machinesTotal)}</b><br/>
          Insumos: <b>${formatBRL(totals.suppliesTotal)}</b><br/>
          Frete: <b>${formatBRL(totals.deliveryTotal)}</b><br/>
          Total: <b>${formatBRL(totals.total)}</b><br/>
        </div>
      </div>

      <hr class="sep" />

      <div>
        <div style="font-weight:900; margin-bottom:6px;">Cláusula de responsabilidade</div>
        <div class="small" style="line-height:1.5;">
          O cliente declara estar ciente e concorda que é responsável pela guarda e conservação dos equipamentos
          locados, comprometendo-se a devolvê-los no mesmo estado em que foram entregues (salvo desgaste natural).
          Em caso de avaria, dano, extravio/sumiço ou perda total, o cliente se responsabiliza pelo ressarcimento
          conforme avaliação técnica e/ou conforme o <b>Seguro / Valor do equipamento</b> indicado neste contrato.
        </div>
      </div>

      <hr class="sep" />

      <div class="grid2">
        <div>
          <div class="small">Assinatura (digite seu nome)</div>
          <input class="input" id="c_sign" placeholder="Nome para assinatura" />
        </div>
        <div>
          <div class="small">Data</div>
          <input class="input" id="c_date" />
        </div>
      </div>

      <hr class="sep" />

      <div class="grid2 no-print">
        <button class="btn ghost" id="clearCart">Limpar carrinho</button>
        <button class="btn" id="downloadContractWord">Baixar contrato (Word .docx)</button>
      </div>

      <div class="no-print" style="margin-top:10px;">
        <button class="btn" id="openWhatsApp">Enviar contrato no WhatsApp</button>
      </div>

      <div class="small" style="margin-top:10px; opacity:.9;">
        Dica: clique em “Baixar contrato”, depois clique em “Enviar contrato no WhatsApp” e anexe o arquivo Word.
      </div>
    </div>
  `;
}

function bindContract(){
  const dateInput = document.getElementById("c_date");
  const d = new Date();
  const dd = String(d.getDate()).padStart(2,"0");
  const mm = String(d.getMonth()+1).padStart(2,"0");
  const yyyy = String(d.getFullYear());
  dateInput.value = `${dd}/${mm}/${yyyy}`;

  const btnWord = document.getElementById("downloadContractWord");
  if(btnWord){
    btnWord.addEventListener("click", downloadContractWord);
  }

  const btnWa = document.getElementById("openWhatsApp");
  if(btnWa){
    btnWa.addEventListener("click", openWhatsAppToSendContract);
  }

  document.getElementById("clearCart").addEventListener("click", ()=>{
    state.cart = { machines: [], supplies: [] };
    state.deliveryMode = "cliente";
    state.deliveryCity = "descalvado";
    saveStore();
    toast("Carrinho limpo.");
    go("machines");
  });
}

// ======================
// MODAL
// ======================
const modalBackdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");
const modalCancel = document.getElementById("modalCancel");
const modalOk = document.getElementById("modalOk");

modalClose.addEventListener("click", closeModal);
modalCancel.addEventListener("click", closeModal);

modalBackdrop.addEventListener("click", (e)=>{
  if(e.target === modalBackdrop) closeModal();
});

document.addEventListener("keydown", (e)=>{
  if(e.key === "Escape" && !modalBackdrop.classList.contains("hidden")){
    closeModal();
  }
});

let modalType = null;   // "machine" | "doses"
let modalPayload = null;

function openAddMachineModal(machineId){
  const def = getMachineById(machineId);
  if(!def) return;

  const existing = state.cart.machines.find(x => x.id === machineId);
  let days = existing ? existing.days : 1;

  modalType = "machine";
  modalPayload = { machineId, days };

  function renderBody(){
    const total = machinePackagePrice(modalPayload.days);
    const eff = machineEffectiveDaily(modalPayload.days);
    const ins = Number(def.insuranceValue || 0);

    modalBody.innerHTML = `
      <div style="font-weight:900; margin-bottom:6px;">${def.name}</div>
      <div class="small">Escolha o pacote de dias (máx. ${MAX_MACHINE_DAYS}).</div>

      <hr class="sep" />

      <div>
        <div class="small">Dias de locação</div>
        <div class="qty">
          <button id="m_days_dec">−</button>
          <span id="m_days_val">${modalPayload.days}</span>
          <button id="m_days_inc">+</button>
        </div>
      </div>

      <div class="note">
        <div><b>Valor do pacote:</b> ${formatBRL(total)}</div>
        <div>Equivalente: ≈ ${formatBRL(eff)}/dia</div>
        <div style="margin-top:8px;"><b>Seguro / Valor do equipamento:</b> ${formatBRL(ins)}</div>
        <div class="small" style="margin-top:6px;">
          Tabela: 1d ${formatBRL(100)} • 2d ${formatBRL(150)} • 3d ${formatBRL(210)} • 4d ${formatBRL(250)} • 5d ${formatBRL(300)}
        </div>
      </div>
    `;

    document.getElementById("m_days_inc").onclick = ()=>{
      const next = clamp(modalPayload.days + 1, MIN_MACHINE_DAYS, MAX_MACHINE_DAYS);
      if(next === modalPayload.days){
        toast(`Máximo de ${MAX_MACHINE_DAYS} dias. Para mais dias, consultar.`);
        return;
      }
      modalPayload.days = next;
      renderBody();
    };
    document.getElementById("m_days_dec").onclick = ()=>{
      modalPayload.days = clamp(modalPayload.days - 1, MIN_MACHINE_DAYS, MAX_MACHINE_DAYS);
      renderBody();
    };
  }

  modalTitle.textContent = existing ? "Editar máquina" : "Adicionar máquina";
  renderBody();

  modalOk.onclick = ()=>{
    upsertMachine(machineId, modalPayload.days);
    toast(existing ? "Máquina atualizada no carrinho." : "Máquina adicionada ao carrinho.");
    closeModal();
    render();
  };

  modalBackdrop.classList.remove("hidden");
}

function openAddDoseSupplyModal(supplyId){
  const def = getSupplyById(supplyId);
  if(!def || def.pricing.type !== "doses") return;

  const existing = state.cart.supplies.find(x => x.id === supplyId);
  let qty = existing ? existing.qty : def.pricing.minQty;

  modalType = "doses";
  modalPayload = { supplyId, qty };

  function renderBody(){
    const q = modalPayload.qty;
    const pr = supplyPricing(def, q);

    modalBody.innerHTML = `
      <div style="font-weight:900; margin-bottom:6px;">${def.name}</div>
      <div class="small">${def.subtitle || ""}</div>

      <hr class="sep" />

      <div class="small">Quantidade em doses (mínimo: <b>${def.pricing.minQty}</b>)</div>

      <div style="display:flex; gap:10px; margin-top:10px; align-items:center;">
        <div class="qty" style="flex:0 0 auto;">
          <button id="d_dec">−</button>
          <span id="d_val">${q}</span>
          <button id="d_inc">+</button>
        </div>

        <input class="input" id="d_input" inputmode="numeric" value="${q}" style="flex:1;" />
      </div>

      <div class="quickBtns">
        ${(def.pricing.quick || []).map(v => `<button type="button" data-quick="${v}">${v} doses</button>`).join("")}
      </div>

      <div class="note">
        <div><b>Preço por dose:</b> ${formatBRL(pr.unitPrice)}</div>
        <div><b>Total:</b> ${formatBRL(pr.total)}</div>
        <div class="small" style="margin-top:6px;">
          ${def.pricing.tiers
            .slice()
            .sort((a,b)=> a.min - b.min)
            .map(t => `≥ ${t.min}: ${formatBRL(t.unitPrice)}`)
            .join(" • ")
          }
        </div>
      </div>

      <div class="small" style="opacity:.9; margin-top:10px;">
        (Açúcar por conta do cliente.)
      </div>
    `;

    document.getElementById("d_inc").onclick = ()=>{
      modalPayload.qty = modalPayload.qty + (def.pricing.step || 1);
      renderBody();
    };

    document.getElementById("d_dec").onclick = ()=>{
      const next = modalPayload.qty - (def.pricing.step || 1);
      modalPayload.qty = Math.max(0, next);
      renderBody();
    };

    document.getElementById("d_input").oninput = (e)=>{
      const raw = String(e.target.value || "").replace(/[^\d]/g,"");
      const num = raw ? Number(raw) : 0;
      modalPayload.qty = Math.floor(num);
      renderBody();
    };

    document.querySelectorAll("[data-quick]").forEach(b=>{
      b.onclick = ()=>{
        modalPayload.qty = Number(b.dataset.quick);
        renderBody();
      };
    });
  }

  modalTitle.textContent = existing ? "Editar doses" : "Adicionar doses";
  renderBody();

  modalOk.onclick = ()=>{
    const q = Math.floor(Number(modalPayload.qty || 0));
    if(q <= 0){
      toast("Informe uma quantidade válida.");
      return;
    }
    if(q < def.pricing.minQty){
      toast(`Mínimo de ${def.pricing.minQty} doses.`);
      return;
    }

    upsertSupply(supplyId, q);
    toast(existing ? "Quantidade atualizada no carrinho." : "Insumo (doses) adicionado ao carrinho.");
    closeModal();
    render();
  };

  modalBackdrop.classList.remove("hidden");
}

function closeModal(){
  modalBackdrop.classList.add("hidden");
  modalType = null;
  modalPayload = null;
  modalOk.onclick = null;
  modalBody.innerHTML = "";
}

// ======================
// TOAST
// ======================
let toastTimer = null;
function toast(msg){
  let el = document.getElementById("toast");
  if(!el){
    el = document.createElement("div");
    el.id = "toast";
    el.style.position = "fixed";
    el.style.left = "50%";
    el.style.bottom = "86px";
    el.style.transform = "translateX(-50%)";
    el.style.background = "rgba(0,0,0,.75)";
    el.style.color = "white";
    el.style.padding = "10px 12px";
    el.style.borderRadius = "12px";
    el.style.border = "1px solid rgba(255,255,255,.12)";
    el.style.backdropFilter = "blur(8px)";
    el.style.zIndex = "999";
    el.style.maxWidth = "90%";
    el.style.textAlign = "center";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{ el.style.display = "none"; }, 1800);
}

// ======================
// WHATSAPP (ENVIO DO CONTRATO)
// ======================
function getContractFormData(){
  const get = (id) => (document.getElementById(id)?.value || "").trim();

  return {
    name: get("c_name"),
    doc: get("c_doc"),
    phone: get("c_phone"),
    address: get("c_address"),
    sign: get("c_sign"),
    date: get("c_date"),
  };
}

function buildWhatsAppMessage(){
  const form = getContractFormData();
  const totals = computeTotals();

  const city = DELIVERY_CITIES.find(c => c.id === state.deliveryCity);
  const deliveryLabel = state.deliveryMode === "vend"
    ? `VEND leva e traz — ${city ? city.label : "-"}`
    : "Cliente leva e traz";

  const lines = [];
  lines.push(`Olá! Quero enviar o contrato do meu pedido (${COMPANY_NAME}).`);
  lines.push("");
  if(form.name) lines.push(`Nome: ${form.name}`);
  if(form.doc) lines.push(`CPF/CNPJ: ${form.doc}`);
  if(form.phone) lines.push(`Telefone: ${form.phone}`);
  lines.push(`Modo: ${deliveryLabel}`);
  lines.push(`Total estimado: ${formatBRL(totals.total)}`);
  lines.push("");
  lines.push("Vou anexar o contrato Word gerado pelo site nesta conversa.");

  return lines.join("\n");
}

function openWhatsAppToSendContract(){
  const msg = buildWhatsAppMessage();
  const url = `https://wa.me/${COMPANY_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// ======================
// WORD (.docx) — CONTRATO PROFISSIONAL + SEGURO/VALOR EQUIPAMENTO
// ======================
function sanitizeFilename(str){
  return String(str || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/[^a-zA-Z0-9-_ ]/g,"")
    .trim()
    .replace(/\s+/g,"_")
    .slice(0, 60) || "cliente";
}

function downloadContractWord(){
  if(typeof window.docx === "undefined"){
    alert("Biblioteca de Word não carregou. Verifique o <script> do docx no index.html.");
    return;
  }

  const form = getContractFormData();
  const totals = computeTotals();

  const city = DELIVERY_CITIES.find(c => c.id === state.deliveryCity);
  const deliveryLabel = state.deliveryMode === "vend"
    ? `VEND leva e traz — ${city ? city.label : "-"}`
    : "Cliente leva e traz";

  const machineRows = state.cart.machines.map(m => {
    const def = getMachineById(m.id);
    const pkg = machinePackagePrice(m.days);
    const eff = pkg / Math.max(1, m.days);
    const ins = def ? Number(def.insuranceValue || 0) : 0;

    return {
      item: def ? def.name : m.id,
      detalhe: `${m.days} dia(s) (pacote)`,
      unit: `≈ ${formatBRL(eff)}/dia`,
      total: formatBRL(pkg),
      insurance: formatBRL(ins),
    };
  });

  const supplyRows = state.cart.supplies.map(s => {
    const def = getSupplyById(s.id);
    if(!def) return null;
    const pr = supplyPricing(def, s.qty);

    return {
      item: def.name,
      detalhe: `Qtd: ${s.qty} ${pr.unitLabel}`,
      unit: `${formatBRL(pr.unitPrice)} / ${pr.unitLabel}`,
      total: formatBRL(pr.total),
    };
  }).filter(Boolean);

  const insuranceRows = state.cart.machines.map(m => {
    const def = getMachineById(m.id);
    if(!def) return null;
    return { name: def.name, value: formatBRL(def.insuranceValue) };
  }).filter(Boolean);

  const {
    Document, Packer, Paragraph, TextRun, HeadingLevel,
    AlignmentType, Table, TableRow, TableCell, WidthType,
    BorderStyle
  } = window.docx;

  const borders = {
    top:    { style: BorderStyle.SINGLE, size: 1, color: "D9D9D9" },
    bottom: { style: BorderStyle.SINGLE, size: 1, color: "D9D9D9" },
    left:   { style: BorderStyle.SINGLE, size: 1, color: "D9D9D9" },
    right:  { style: BorderStyle.SINGLE, size: 1, color: "D9D9D9" },
  };

  const P = (text, opts={}) => new Paragraph({
    children: [new TextRun({ text, ...opts })],
    spacing: { after: 140, ...opts.spacing },
    alignment: opts.alignment,
  });

  const H = (text) => new Paragraph({
    text,
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 220, after: 120 }
  });

  const cell = (children, opt={}) => new TableCell({
    borders,
    width: opt.width ? { size: opt.width, type: WidthType.PERCENTAGE } : undefined,
    margins: { top: 120, bottom: 120, left: 160, right: 160 },
    children: Array.isArray(children) ? children : [children],
    shading: opt.shading ? { fill: opt.shading } : undefined
  });

  const headerRow4 = (a,b,c,d) => new TableRow({
    tableHeader: true,
    children: [
      cell(P(a, { bold:true }), { width: 44, shading:"F5F5F5" }),
      cell(P(b, { bold:true }), { width: 22, shading:"F5F5F5" }),
      cell(P(c, { bold:true }), { width: 18, shading:"F5F5F5" }),
      cell(P(d, { bold:true }), { width: 16, shading:"F5F5F5" }),
    ]
  });

  const itemRow4 = (r) => new TableRow({
    children: [
      cell([
        P(r.item, { bold:true, spacing:{after:60} }),
        new Paragraph({ children:[ new TextRun({ text: r.detalhe, size: 20, color: "555555" }) ], spacing:{after:0} })
      ], { width: 44 }),
      cell(P(r.detalhe, { size: 22 }), { width: 22 }),
      cell(P(r.unit, { size: 22 }), { width: 18 }),
      cell(P(r.total, { bold:true }), { width: 16 }),
    ]
  });

  const itemsTable4 = (title, rows) => {
    const safeRows = rows.length ? rows : [{
      item: "Nenhum",
      detalhe: "-",
      unit: "-",
      total: formatBRL(0)
    }];

    return [
      H(title),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          headerRow4("Item", "Detalhe", "Unitário", "Total"),
          ...safeRows.map(itemRow4)
        ]
      })
    ];
  };

  const insuranceTable = () => {
    const safe = insuranceRows.length ? insuranceRows : [{ name: "Nenhuma máquina", value: "—" }];

    return [
      H("Seguro / Valor do Equipamento"),
      new Paragraph({
        children: [new TextRun({ text: "Valores informados para referência de responsabilidade em caso de dano/extravio.", color:"555555" })],
        spacing: { after: 140 }
      }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              cell(P("Máquina", { bold:true }), { width: 70, shading:"F5F5F5" }),
              cell(P("Valor do equipamento (seguro)", { bold:true }), { width: 30, shading:"F5F5F5" }),
            ]
          }),
          ...safe.map(r => new TableRow({
            children: [
              cell(P(r.name, { bold:true }), { width: 70 }),
              cell(P(r.value, { bold:true }), { width: 30 }),
            ]
          }))
        ]
      })
    ];
  };

  const clauseText =
    "O cliente declara estar ciente e concorda que é responsável pela guarda e conservação dos equipamentos locados, " +
    "comprometendo-se a devolvê-los no mesmo estado em que foram entregues (salvo desgaste natural). Em caso de avaria, " +
    "dano, extravio/sumiço ou perda total, o cliente se responsabiliza pelo ressarcimento conforme avaliação técnica e/ou " +
    "conforme o Seguro / Valor do equipamento indicado neste contrato.";

  const doc = new Document({
    sections: [
      {
        properties: {
          page: { margin: { top: 900, right: 900, bottom: 900, left: 900 } }
        },
        children: [
          new Paragraph({
            children: [
              new TextRun({ text: "VEND", bold:true, size: 36 }),
              new TextRun({ text: " — Contrato de Locação e Responsabilidade", bold:true, size: 28 })
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 220 }
          }),

          new Paragraph({
            children: [new TextRun({ text: `Para confirmação, enviar este contrato para WhatsApp: ${COMPANY_WHATSAPP_DISPLAY}`, color:"555555" })],
            alignment: AlignmentType.CENTER,
            spacing: { after: 320 }
          }),

          H("Dados do Cliente"),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  cell([P("Nome do cliente", { bold:true, spacing:{after:60} }), P(form.name || "—")], { width: 50 }),
                  cell([P("CPF/CNPJ", { bold:true, spacing:{after:60} }), P(form.doc || "—")], { width: 50 }),
                ]
              }),
              new TableRow({
                children: [
                  cell([P("Telefone", { bold:true, spacing:{after:60} }), P(form.phone || "—")], { width: 50 }),
                  cell([P("Endereço (se VEND leva e traz)", { bold:true, spacing:{after:60} }), P(form.address || "—")], { width: 50 }),
                ]
              }),
            ]
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Observação: ", bold:true }),
              new TextRun({ text: "Açúcar é por conta do cliente (não incluso nos insumos)." })
            ],
            spacing: { before: 220, after: 160 }
          }),

          ...itemsTable4("Itens — Máquinas", machineRows),
          ...itemsTable4("Itens — Insumos", supplyRows),

          ...insuranceTable(),

          H("Leva e traz / Frete"),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  cell([P("Modo", { bold:true, spacing:{after:60} }), P(deliveryLabel)], { width: 70 }),
                  cell([P("Frete", { bold:true, spacing:{after:60} }), P(formatBRL(getDeliveryFee()))], { width: 30 })
                ]
              })
            ]
          }),

          H("Resumo de Valores"),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  cell(P("Máquinas", { bold:true }), { width: 70 }),
                  cell(P(formatBRL(totals.machinesTotal), { bold:true }), { width: 30 })
                ]
              }),
              new TableRow({
                children: [
                  cell(P("Insumos", { bold:true }), { width: 70 }),
                  cell(P(formatBRL(totals.suppliesTotal), { bold:true }), { width: 30 })
                ]
              }),
              new TableRow({
                children: [
                  cell(P("Leva e traz / Frete", { bold:true }), { width: 70 }),
                  cell(P(formatBRL(totals.deliveryTotal), { bold:true }), { width: 30 })
                ]
              }),
              new TableRow({
                children: [
                  cell(P("TOTAL", { bold:true }), { width: 70, shading:"FFF2CC" }),
                  cell(P(formatBRL(totals.total), { bold:true }), { width: 30, shading:"FFF2CC" })
                ]
              }),
            ]
          }),

          H("Cláusula de Responsabilidade"),
          new Paragraph({
            children: [new TextRun({ text: clauseText })],
            spacing: { after: 220 }
          }),

          H("Assinaturas"),
          new Paragraph({
            children: [
              new TextRun({ text: "Assinatura do Cliente: ", bold:true }),
              new TextRun({ text: form.sign || "________________________________________" })
            ],
            spacing: { after: 180 }
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Data: ", bold:true }),
              new TextRun({ text: form.date || "____/____/________" })
            ],
            spacing: { after: 180 }
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Envio do contrato: ", bold:true }),
              new TextRun({ text: `Enviar este arquivo para ${COMPANY_WHATSAPP_DISPLAY}.` })
            ],
            spacing: { after: 0 }
          }),
        ]
      }
    ]
  });

  Packer.toBlob(doc).then((blob) => {
    const name = sanitizeFilename(form.name);
    const date = sanitizeFilename(form.date || "data");
    const filename = `Contrato_${sanitizeFilename(COMPANY_NAME)}_${name}_${date}.docx`;

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    toast("Contrato Word gerado e baixado.");
  }).catch((err) => {
    console.error(err);
    alert("Não foi possível gerar o Word. Veja o console para detalhes.");
  });
}

// init
render();
