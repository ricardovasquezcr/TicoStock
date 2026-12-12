const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const money = (n) =>
  new Intl.NumberFormat("es-CR", {
    style: "currency",
    currency: "CRC",
    maximumFractionDigits: 0,
  }).format(n);
const today = () =>
  new Date().toLocaleDateString("es-CR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
const initial = {
  clients: [
    {
      id: 1,
      doc: "DEMO-001",
      name: "Cliente Demo Uno",
      phone: "0000-0001",
      email: "cliente1@example.com",
      active: true,
    },
    {
      id: 2,
      doc: "DEMO-002",
      name: "Cliente Demo Dos",
      phone: "0000-0002",
      email: "cliente2@example.com",
      active: true,
    },
    {
      id: 3,
      doc: "DEMO-003",
      name: "Cliente Demo Tres",
      phone: "0000-0003",
      email: "cliente3@example.com",
      active: true,
    },
  ],
  products: [
    {
      id: 1,
      code: "P-001",
      name: "Café 500 g",
      category: "Abarrotes",
      price: 4200,
      stock: 18,
      min: 5,
    },
    {
      id: 2,
      code: "P-002",
      name: "Arroz 2 kg",
      category: "Abarrotes",
      price: 3100,
      stock: 4,
      min: 6,
    },
    {
      id: 3,
      code: "P-003",
      name: "Aceite 1 L",
      category: "Abarrotes",
      price: 2350,
      stock: 12,
      min: 4,
    },
    {
      id: 4,
      code: "P-004",
      name: "Jabón líquido",
      category: "Limpieza",
      price: 2800,
      stock: 3,
      min: 5,
    },
    {
      id: 5,
      code: "P-005",
      name: "Galletas",
      category: "Snacks",
      price: 1250,
      stock: 20,
      min: 5,
    },
  ],
  sales: [
    {
      id: 1,
      date: today(),
      client: "Cliente Demo Uno",
      items: [{ name: "Café 500 g", qty: 2, price: 4200 }],
      total: 8400,
    },
    {
      id: 2,
      date: today(),
      client: "Cliente Demo Dos",
      items: [
        { name: "Aceite 1 L", qty: 1, price: 2350 },
        { name: "Galletas", qty: 2, price: 1250 },
      ],
      total: 4850,
    },
  ],
};
let data =
    JSON.parse(localStorage.getItem("ticostockData") || "null") ||
    structuredClone(initial),
  user = null,
  cart = [],
  editing = null;
const save = () => localStorage.setItem("ticostockData", JSON.stringify(data));
function toast(msg) {
  $("#toast").textContent = msg;
  $("#toast").classList.remove("hidden");
  setTimeout(() => $("#toast").classList.add("hidden"), 2400);
}
function showPage(id) {
  $$(".section").forEach((x) => x.classList.toggle("active", x.id === id));
  $$("#nav button").forEach((x) =>
    x.classList.toggle("active", x.dataset.page === id),
  );
  const titles = {
    dashboard: "Panel principal",
    clientes: "Clientes",
    productos: "Productos",
    ventas: "Registro de ventas",
    reportes: "Reportes",
  };
  $("#pageTitle").textContent = titles[id];
  renderAll();
}
$("#loginForm").onsubmit = (e) => {
  e.preventDefault();
  const u = $("#username").value.trim(),
    p = $("#password").value;
  const users = {
    admin: {
      pass: "admin123",
      name: "Administrador Demo",
      role: "Administrador",
    },
    vendedor: { pass: "venta123", name: "Usuario Vendedor", role: "Vendedor" },
  };
  if (!users[u] || users[u].pass !== p) {
    $("#loginError").textContent = "Usuario o contraseña incorrectos.";
    return;
  }
  user = users[u];
  $("#loginView").classList.add("hidden");
  $("#appView").classList.remove("hidden");
  $("#sideUser").textContent = user.name;
  $("#sideRole").textContent = user.role;
  $("#roleBadge").textContent = user.role;
  $$(".admin-only").forEach((x) =>
    x.classList.toggle("hidden", user.role !== "Administrador"),
  );
  renderAll();
};
$("#logoutBtn").onclick = () => {
  user = null;
  $("#appView").classList.add("hidden");
  $("#loginView").classList.remove("hidden");
  $("#password").value = "";
  $("#loginError").textContent = "";
};
$$("#nav button").forEach((b) => (b.onclick = () => showPage(b.dataset.page)));
$$("[data-go]").forEach((b) => (b.onclick = () => showPage(b.dataset.go)));
function renderAll() {
  renderDashboard();
  renderClients();
  renderProducts();
  renderSale();
  renderReports();
}
function renderDashboard() {
  const total = data.sales.reduce((s, x) => s + x.total, 0),
    low = data.products.filter((x) => x.stock <= x.min);
  $("#mSales").textContent = money(total);
  $("#mProducts").textContent = data.products.length;
  $("#mClients").textContent = data.clients.filter((x) => x.active).length;
  $("#mLow").textContent = low.length;
  $("#alertBadge").textContent =
    `${low.length} alerta${low.length === 1 ? "" : "s"}`;
  $("#today").textContent = "Fecha: " + today();
  $("#recentSales").innerHTML =
    data.sales
      .slice(-5)
      .reverse()
      .map(
        (x) =>
          `<tr><td>${x.date}</td><td>${x.client}</td><td>${x.items.reduce((s, i) => s + i.qty, 0)}</td><td><b>${money(x.total)}</b></td></tr>`,
      )
      .join("") || '<tr><td colspan="4" class="empty">No hay ventas.</td></tr>';
  $("#alerts").innerHTML =
    low
      .map(
        (x) =>
          `<div class="alert-item"><div><b>${x.name}</b><br><small>Existencia mínima: ${x.min}</small></div><span class="badge badge-red">${x.stock} unidades</span></div>`,
      )
      .join("") || '<div class="empty">Inventario en niveles adecuados.</div>';
}
function renderClients() {
  const q = $("#clientSearch").value.toLowerCase();
  $("#clientsBody").innerHTML = data.clients
    .filter((x) => (x.name + " " + x.doc).toLowerCase().includes(q))
    .map(
      (x) =>
        `<tr><td>${x.doc}</td><td><b>${x.name}</b></td><td>${x.phone}</td><td>${x.email}</td><td><span class="badge ${x.active ? "badge-green" : "badge-red"}">${x.active ? "Activo" : "Inactivo"}</span></td><td><div class="actions"><button class="icon-btn" onclick="editClient(${x.id})">Editar</button><button class="icon-btn" onclick="toggleClient(${x.id})">${x.active ? "Inactivar" : "Activar"}</button></div></td></tr>`,
    )
    .join("");
}
function renderProducts() {
  const q = $("#productSearch").value.toLowerCase();
  $("#productsBody").innerHTML = data.products
    .filter((x) => (x.name + " " + x.code).toLowerCase().includes(q))
    .map(
      (x) =>
        `<tr><td>${x.code}</td><td><b>${x.name}</b></td><td>${x.category}</td><td>${money(x.price)}</td><td class="${x.stock <= x.min ? "stock-low" : ""}">${x.stock}</td><td>${x.min}</td><td><span class="badge ${x.stock <= x.min ? "badge-red" : "badge-green"}">${x.stock <= x.min ? "Stock bajo" : "Disponible"}</span></td><td><button class="icon-btn admin-only ${user && user.role !== "Administrador" ? "hidden" : ""}" onclick="editProduct(${x.id})">Editar</button></td></tr>`,
    )
    .join("");
}
function renderSale() {
  const selectedClient = $("#saleClient").value,
    selectedProduct = $("#saleProduct").value,
    clients = data.clients.filter((x) => x.active);
  $("#saleClient").innerHTML =
    '<option value="">Seleccione un cliente</option>' +
    clients.map((x) => `<option>${x.name}</option>`).join("");
  $("#saleProduct").innerHTML =
    '<option value="">Seleccione un producto</option>' +
    data.products
      .filter((x) => x.stock > 0)
      .map(
        (x) =>
          `<option value="${x.id}">${x.name} — ${x.stock} disponibles</option>`,
      )
      .join("");
  if (selectedClient) $("#saleClient").value = selectedClient;
  if (selectedProduct) $("#saleProduct").value = selectedProduct;
  $("#cartBody").innerHTML =
    cart
      .map(
        (x, i) =>
          `<tr><td>${x.name}</td><td>${x.qty}</td><td>${money(x.price)}</td><td>${money(x.qty * x.price)}</td><td><button class="icon-btn" onclick="removeCart(${i})">Quitar</button></td></tr>`,
      )
      .join("") ||
    '<tr><td colspan="5" class="empty">Agregue productos a la venta.</td></tr>';
  $("#cartTotal").textContent = money(
    cart.reduce((s, x) => s + x.price * x.qty, 0),
  );
}
function renderReports() {
  const total = data.sales.reduce((s, x) => s + x.total, 0),
    stock = data.products.reduce((s, x) => s + x.stock, 0),
    value = data.products.reduce((s, x) => s + x.stock * x.price, 0),
    max = Math.max(...data.products.map((x) => x.stock), 1);
  $("#rSales").textContent = money(total);
  $("#rCount").textContent = data.sales.length;
  $("#rStock").textContent = stock;
  $("#rValue").textContent = money(value);
  $("#salesReport").innerHTML = data.sales
    .slice()
    .reverse()
    .map(
      (x) =>
        `<tr><td>${String(x.id).padStart(4, "0")}</td><td>${x.date}</td><td>${x.client}</td><td>${x.items.map((i) => i.qty + " × " + i.name).join(", ")}</td><td><b>${money(x.total)}</b></td></tr>`,
    )
    .join("");
  $("#stockBars").innerHTML = data.products
    .map(
      (x) =>
        `<div class="bar-row"><span>${x.name}</span><div class="bar"><span style="width:${(x.stock / max) * 100}%"></span></div><b>${x.stock}</b></div>`,
    )
    .join("");
}
$("#clientSearch").oninput = renderClients;
$("#productSearch").oninput = renderProducts;
function openModal(type, obj = {}) {
  editing = { type, id: obj.id };
  $("#modalTitle").textContent =
    (obj.id ? "Editar " : "Agregar ") +
    (type === "client" ? "cliente" : "producto");
  const fields =
    type === "client"
      ? [
          ["doc", "Identificación", "text"],
          ["name", "Nombre completo", "text"],
          ["phone", "Teléfono", "text"],
          ["email", "Correo electrónico", "email"],
        ]
      : [
          ["code", "Código", "text"],
          ["name", "Nombre del producto", "text"],
          ["category", "Categoría", "text"],
          ["price", "Precio", "number"],
          ["stock", "Existencia", "number"],
          ["min", "Existencia mínima", "number"],
        ];
  $("#modalFields").innerHTML = fields
    .map(
      ([k, l, t]) =>
        `<div class="field"><label>${l}</label><input name="${k}" type="${t}" value="${obj[k] ?? ""}" ${t === "number" ? 'min="0"' : ""} required></div>`,
    )
    .join("");
  $("#modalBack").classList.remove("hidden");
}
$("#newClient").onclick = () => openModal("client");
$("#newProduct").onclick = () => openModal("product");
$("#closeModal").onclick = () => $("#modalBack").classList.add("hidden");
window.editClient = (id) =>
  openModal(
    "client",
    data.clients.find((x) => x.id === id),
  );
window.editProduct = (id) =>
  openModal(
    "product",
    data.products.find((x) => x.id === id),
  );
window.toggleClient = (id) => {
  const x = data.clients.find((x) => x.id === id);
  x.active = !x.active;
  save();
  renderAll();
  toast("Estado del cliente actualizado.");
};
$("#modalForm").onsubmit = (e) => {
  e.preventDefault();
  const values = Object.fromEntries(new FormData(e.target));
  if (editing.type === "product") {
    ["price", "stock", "min"].forEach((k) => (values[k] = Number(values[k])));
  }
  const arr = editing.type === "client" ? data.clients : data.products;
  if (editing.id) {
    Object.assign(
      arr.find((x) => x.id === editing.id),
      values,
    );
  } else {
    values.id = Math.max(0, ...arr.map((x) => x.id)) + 1;
    if (editing.type === "client") values.active = true;
    arr.push(values);
  }
  save();
  $("#modalBack").classList.add("hidden");
  renderAll();
  toast("Información guardada correctamente.");
};
$("#addCart").onclick = () => {
  const id = Number($("#saleProduct").value),
    qty = Number($("#saleQty").value),
    p = data.products.find((x) => x.id === id);
  if (!p) return toast("Seleccione un producto.");
  const existing = cart.find((x) => x.id === id),
    newQty = (existing?.qty || 0) + qty;
  if (qty < 1 || newQty > p.stock)
    return toast("Cantidad no disponible en inventario.");
  if (existing) existing.qty = newQty;
  else cart.push({ id: p.id, name: p.name, price: p.price, qty });
  renderSale();
};
window.removeCart = (i) => {
  cart.splice(i, 1);
  renderSale();
};
$("#clearCart").onclick = () => {
  cart = [];
  renderSale();
};
$("#saveSale").onclick = () => {
  const client = $("#saleClient").value;
  if (!client) return toast("Seleccione un cliente.");
  if (!cart.length) return toast("Agregue al menos un producto.");
  for (const item of cart) {
    const p = data.products.find((x) => x.id === item.id);
    if (item.qty > p.stock)
      return toast("Inventario insuficiente para " + item.name);
    p.stock -= item.qty;
  }
  const total = cart.reduce((s, x) => s + x.qty * x.price, 0);
  data.sales.push({
    id: Math.max(0, ...data.sales.map((x) => x.id)) + 1,
    date: today(),
    client,
    items: cart.map((x) => ({ ...x })),
    total,
  });
  cart = [];
  save();
  renderAll();
  toast("Venta registrada correctamente.");
};
renderAll();
