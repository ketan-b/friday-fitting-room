"use strict";

const initial = new URLSearchParams(location.search);
const isHim = initial.get("edit") === "him";
const edit = isHim ? "him" : "her";
const editName = isHim ? "Him" : "Her";
const catalogue = isHim ? mensProducts : products;
const preferenceKey = isHim ? "friday-fitting.room.him.votes.v1" : "friday-fitting.room.votes.v1";
const productIds = new Set(catalogue.map(product => product.id));
const readSharedList = () => new URLSearchParams(location.hash.slice(1)).get("list");
const sharedProducts = value => new Set((value || "").split(",").filter(id => productIds.has(id)));
let sharedParam = readSharedList();
let sharedIds = sharedProducts(sharedParam);
const filterKeys = ["brand", "retailer", "size", "price", "discount"];
const controls = Object.fromEntries(
  ["items", "filters", ...filterKeys, "sort", "empty", "notice"].map(id => [id, document.getElementById(id)])
);
const byId = id => document.getElementById(id);
const batchSize = 36;
let visibleLimit = batchSize;
const requestedView = initial.get("view");
const defaultView = ["liked", "new", "updates"].includes(requestedView) ? requestedView : "all";
let view = sharedParam !== null ? "shared" : defaultView;
let category = "all";
let lastAction = null;
let noticeTimer;
let persistent = true;
let votes = loadVotes();
const searchableText = new Map(catalogue.map(p => [p.id, [p.name, p.brand, p.seller, p.why, p.detail].join(" ").toLowerCase()]));

function loadVotes() {
  try {
    const value = JSON.parse(localStorage.getItem(preferenceKey) || "{}");
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value).filter(([id, vote]) =>
      productIds.has(id) && (vote === "liked" || vote === "disliked")));
  } catch {
    return {};
  }
}

function setVote(id, vote) {
  if (persistent) votes = loadVotes();
  if (vote) votes[id] = vote;
  else delete votes[id];
  try {
    localStorage.setItem(preferenceKey, JSON.stringify(votes));
  } catch {
    persistent = false;
    byId("storage-note").hidden = false;
  }
}

const money = value => "₹" + value.toLocaleString("en-IN");
const statusLabels = {
  available: "Verified on sale",
  out: "Size sold out",
  fit: "Outside waist range",
  ended: "Discount ended",
  removed: "Product page unavailable",
  unverified: "Stock unconfirmed"
};
const hasSale = product => product.status === "available";
const isNewPick = product => product.batch === "dec-07-2026";
const voteIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M7 10H3v11h4zM7 10l5-7c1-1 3 0 2.5 2l-1 5h6c1.3 0 2 1.1 1.7 2.3l-1.5 6.4c-.3 1.4-1.3 2.3-2.8 2.3H11l-4-1"/></svg>';

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function retailerLink(url, className) {
  const link = element("a", className);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function voteButton(product, type) {
  const active = votes[product.id] === type;
  const label = type === "liked" ? (active ? "Liked" : "Like") : (active ? "Restore" : "Dislike");
  const button = element("button", "vote");
  button.type = "button";
  button.dataset.vote = type;
  button.dataset.id = product.id;
  button.setAttribute("aria-pressed", String(active));
  button.setAttribute("aria-label", label + " " + product.name);
  button.title = active && type === "disliked" ? "Restore item" : label;
  if (type === "disliked" && active) {
    button.textContent = "Restore";
  } else {
    button.innerHTML = voteIcon;
    if (type === "disliked") button.firstChild.style.transform = "rotate(180deg)";
    button.append(element("span", "vote-label", label));
  }
  return button;
}

function card(product, position) {
  const article = element("article", "product");
  article.dataset.product = product.id;
  const shopUrl = product.sizeUrls?.[controls.size.value] || product.url;
  const photo = retailerLink(shopUrl, "picture");
  photo.setAttribute("aria-label", "View " + product.name + " at " + product.seller);
  const img = element("img");
  img.src = "assets/" + product.id + ".webp";
  img.alt = product.brand + " " + product.name;
  img.loading = position < 4 ? "eager" : "lazy";
  img.decoding = "async";
  const badge = hasSale(product) ? product.off + "% off" : statusLabels[product.status];
  photo.append(img, element("span", hasSale(product) ? "discount" : "discount stock-badge", badge));
  const brand = element("div", "brand");
  brand.append(element("strong", "", product.brand));
  if (product.seller !== product.brand) brand.append(element("span", "", "· " + product.seller));
  if (isNewPick(product)) brand.append(element("span", "new-label", "New pick"));
  const title = element("h2");
  const titleLink = retailerLink(shopUrl);
  titleLink.textContent = product.name;
  title.append(titleLink);
  const price = element("p", "price");
  if (hasSale(product)) {
    price.append(element("strong", "", money(product.price)), element("del", "", money(product.mrp)));
  } else {
    const priceText = ["ended", "fit"].includes(product.status) ? "Retailer price " : "Last listed price ";
    price.append(element("span", "stock-price", priceText + money(product.price)));
  }
  const size = element("p", "size", product.size);
  const why = element("p", "why", product.why);
  const details = element("details");
  details.append(element("summary", "", "Fabric & fit"), element("p", "", product.detail));
  const actions = element("div", "actions");
  const shop = retailerLink(shopUrl, "shop");
  shop.textContent = hasSale(product) ? "Shop item" : "Retailer page";
  shop.setAttribute("aria-label", shop.textContent + " for " + product.name + " at " + product.seller);
  actions.append(voteButton(product, "liked"), voteButton(product, "disliked"), shop);
  article.append(photo, brand, title, price, size, why, details, actions);
  return article;
}

function inView(product) {
  if (view === "shared") return sharedIds.has(product.id);
  if (view === "liked" || view === "disliked") return votes[product.id] === view;
  if (votes[product.id] === "disliked") return false;
  if (view === "updates") return !hasSale(product);
  return hasSale(product) && (view === "all" || isNewPick(product));
}

function matchesFilters(product) {
  return (category === "all" || product.categories.includes(category)) &&
    searchTerms.every(term => searchableText.get(product.id).includes(term)) &&
    (!controls.brand.value || product.brand === controls.brand.value) &&
    (!controls.retailer.value || product.seller === controls.retailer.value) &&
    (!isHim || !controls.size.value || product.sizes.includes(controls.size.value)) &&
    (!controls.price.value || product.price <= Number(controls.price.value)) &&
    (!controls.discount.value || (hasSale(product) && product.off >= Number(controls.discount.value)));
}

let searchTerms = [];
function render() {
  searchTerms = byId("search").value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const counts = { all: 0, new: 0, liked: 0, disliked: 0, updates: 0 };
  for (const product of catalogue) {
    const vote = votes[product.id];
    if (vote) counts[vote]++;
    if (vote === "disliked") continue;
    if (hasSale(product)) {
      counts.all++;
      if (isNewPick(product)) counts.new++;
    } else counts.updates++;
  }
  Object.entries(counts).forEach(([key, count]) => { byId("n-" + key).textContent = count; });
  document.querySelectorAll("[data-view]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.view === view)));
  byId("n-shared").textContent = sharedIds.size;
  document.querySelector('[data-view="shared"]').hidden = sharedParam === null;
  const listCount = view === "shared" ? sharedIds.size : counts.liked;
  byId("list-tools").hidden = !["liked", "shared"].includes(view) || !listCount;
  byId("list-name").textContent = view === "shared" ? editName + " · Shared shopping list" : editName + " · Liked shopping list";
  byId("list-description").textContent = "Share or download all " + listCount + (listCount === 1 ? " piece." : " pieces.");
  byId("copy-fallback").hidden = true;
  byId("list-status").textContent = "";
  for (const audience of ["her", "him"]) {
    byId(audience + "-edit").href = "?edit=" + audience + (["liked", "new", "updates"].includes(view) ? "&view=" + view : "");
  }
  document.querySelectorAll("[data-category]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.category === category)));
  const activeFilters = filterKeys.filter(id => controls[id].value).length;
  byId("filter-number").textContent = activeFilters ? "(" + activeFilters + ")" : "";
  const visible = catalogue.filter(product => inView(product) && matchesFilters(product));
  const comparisons = {
    cheap: (a,b) => a.price - b.price,
    dear: (a,b) => b.price - a.price,
    saving: (a,b) => b.off - a.off
  };
  if (comparisons[controls.sort.value]) visible.sort(comparisons[controls.sort.value]);
  controls.items.replaceChildren(...visible.slice(0, visibleLimit).map(card));
  const more = byId("show-more");
  more.hidden = visible.length <= visibleLimit;
  if (!more.hidden) more.textContent = "Show " + Math.min(batchSize, visible.length - visibleLimit) + " more · " + (visible.length - visibleLimit) + " remaining";
  byId("result-count").textContent = visible.length + (visible.length === 1 ? " piece" : " pieces");
  controls.empty.hidden = !!visible.length;
  if (!visible.length) {
    const filtered = Boolean(activeFilters || category !== "all" || searchTerms.length);
    const emptyContent = {
      all: ["No verified sale picks here", "Open Stock updates for the previously listed pieces."],
      new: ["No new picks here", "Browse all items for the current sale list."],
      liked: ["Your favourites go here", "Tap Like on any piece to keep it here."],
      disliked: ["No dislikes yet", "Pieces you dislike can be restored here."],
      updates: ["No stock updates here", "Browse all items for the current sale list."],
      shared: ["No current items in this shared list", "Browse the catalogue or use the retailer links in a downloaded list."]
    };
    const [title, copy] = filtered ? ["No matches here", "Clear the filters to see more pieces."] : emptyContent[view];
    byId("empty-title").textContent = title;
    byId("empty-copy").textContent = copy;
    byId("empty-action").textContent = filtered ? "Clear filters" : view === "all" ? "See stock updates" : "Browse all items";
  }
}

function resetFilters() {
  category = "all";
  visibleLimit = batchSize;
  byId("search").value = "";
  for (const key of filterKeys) controls[key].value = "";
}

function showNotice(message, action) {
  clearTimeout(noticeTimer);
  lastAction = action;
  byId("notice-text").textContent = message;
  controls.notice.hidden = false;
  noticeTimer = setTimeout(() => { controls.notice.hidden = true; lastAction = null; }, 6500);
}

controls.items.addEventListener("click", event => {
  const button = event.target.closest("[data-vote]");
  if (!button) return;
  const { id, vote } = button.dataset;
  const prior = votes[id] || null;
  const next = prior === vote ? null : vote;
  const index = [...controls.items.children].indexOf(button.closest("article"));
  setVote(id, next);
  render();
  const replacement = controls.items.querySelector('[data-product="' + id + '"]') || controls.items.children[Math.min(index, controls.items.children.length - 1)];
  const focusTarget = replacement?.querySelector('[data-vote="' + vote + '"]') || byId("empty-action");
  if (event.detail === 0) focusTarget.focus({preventScroll:true});
  const message = next === "disliked" ? "Moved to Disliked." : next === "liked" ? "Saved to Liked." : prior === "disliked" ? "Item restored." : "Removed from Liked.";
  showNotice(message, { id, prior, next });
});

byId("undo").addEventListener("click", () => {
  if (!lastAction) return;
  if (persistent) votes = loadVotes();
  if ((votes[lastAction.id] || null) === lastAction.next) setVote(lastAction.id, lastAction.prior);
  controls.notice.hidden = true;
  lastAction = null;
  render();
});

document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => {
  view = button.dataset.view;
  resetFilters();
  render();
}));
document.querySelectorAll("[data-category]").forEach(button => button.addEventListener("click", () => {
  category = button.dataset.category;
  visibleLimit = batchSize;
  render();
}));
byId("open-filters").addEventListener("click", event => {
  controls.filters.hidden = !controls.filters.hidden;
  event.currentTarget.setAttribute("aria-expanded", String(!controls.filters.hidden));
});
byId("clear-filters").addEventListener("click", () => { resetFilters(); render(); });
byId("empty-action").addEventListener("click", () => {
  const hasFilters = searchTerms.length || category !== "all" || filterKeys.some(id => controls[id].value);
  if (!hasFilters) view = view === "all" ? "updates" : "all";
  resetFilters();
  render();
});
for (const [id, key] of [["brand","brand"], ["retailer","seller"]]) {
  [...new Set(catalogue.map(p => p[key]))].sort((a,b) => a.localeCompare(b)).forEach(value =>
    controls[id].append(new Option(value, value)));
}
function restartResults() {
  visibleLimit = batchSize;
  render();
}
for (const id of [...filterKeys, "sort"]) controls[id].addEventListener("change", restartResults);
byId("search").addEventListener("input", restartResults);
byId("show-more").addEventListener("click", () => {
  const start = visibleLimit;
  visibleLimit += batchSize;
  render();
  controls.items.children[start]?.querySelector("h2 a")?.focus({preventScroll:true});
});
const requestedCategory = initial.get("occasion");
if ([...document.querySelectorAll("[data-category]")].some(button => button.dataset.category === requestedCategory)) category = requestedCategory;
for (const key of [...filterKeys, "sort"]) {
  if (key === "size" && !isHim) continue;
  if ([...controls[key].options].some(option => option.value === initial.get(key))) controls[key].value = initial.get(key);
}
byId("search").value = initial.get("q") || "";
const onSale = catalogue.filter(hasSale);
byId("coverage").textContent = onSale.length + " verified sale finds across " + new Set(onSale.map(p => p.brand)).size + " brands. " +
  (isHim ? "Outings, smart-casual Fridays and sport in M, L or a 32″ waist." : "Outing dresses, Friday office looks and activewear.");
byId(edit + "-edit").setAttribute("aria-current", "page");
document.body.dataset.edit = edit;
byId("size-filter").hidden = !isHim;
if (isHim) {
  byId("outings-label").textContent = "Outings";
  byId("search").placeholder = "Search linen, polo, olive…";
  byId("research-scope").textContent = "The December refresh covers M or L tops and 32″ waist bottoms, including Under Armour and New Balance training wear and shirts, tees and polos for work. Numbered shirts show the retailer’s letter-size equivalent where available.";
  byId("research-fit").textContent = "For shirts and tees, compare chest and shoulder measurements with a piece you own. For sports bottoms with letter sizes, the fit note gives the retailer’s equivalent for a 32″ waist.";
}
window.addEventListener("hashchange", () => {
  if (location.hash === "#collection") return;
  const nextList = readSharedList();
  if (nextList === sharedParam) return;
  sharedParam = nextList;
  sharedIds = sharedProducts(sharedParam);
  view = sharedParam === null ? defaultView : "shared";
  resetFilters();
  render();
});
window.addEventListener("storage", event => {
  if (event.key === preferenceKey || event.key === null) { votes = loadVotes(); render(); }
});

function listItems() {
  return catalogue.filter(p => view === "shared" ? sharedIds.has(p.id) : votes[p.id] === "liked");
}

byId("share-list").addEventListener("click", async () => {
  const items = listItems();
  if (!items.length) return;
  const url = new URL(location.pathname, location.origin);
  url.searchParams.set("edit", edit);
  url.hash = new URLSearchParams({list: items.map(p => p.id).join(",")}).toString();
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({title: "Friday Fitting Room · " + editName, url: url.href});
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(url.href);
    byId("list-status").textContent = "Shopping-list link copied.";
  } catch {
    byId("copy-fallback").hidden = false;
    const input = byId("share-url");
    input.value = url.href;
    input.focus();
    input.select();
  }
});

function csvCell(value) {
  const text = String(value ?? "");
  const safe = /^[=+@\-\t\r]/.test(text) ? "'" + text : text;
  return '"' + safe.replaceAll('"', '""') + '"';
}

byId("export-list").addEventListener("click", () => {
  const items = listItems();
  if (!items.length) return;
  const rows = [["Product", "Brand", "Retailer", "Listed price (INR)", "Reference price (INR)", "Discount (%)", "Size", "Retailer link", "Price checked", "Availability"]];
  const exportSizes = isHim ? ["M", "L", "32"] : [];
  rows[0].push(...exportSizes.map(size => "Order link · " + (size === "32" ? "32-inch waist" : size)));
  for (const p of items) {
    const links = exportSizes.map(size => p.sizeUrls?.[size] || (hasSale(p) && p.sizes.includes(size) ? p.url : ""));
    rows.push([p.name, p.brand, p.seller, p.price, p.mrp, p.off, p.size, p.url, p.priceChecked, statusLabels[p.status], ...links]);
  }
  const csv = "\uFEFF" + rows.map(row => row.map(csvCell).join(",")).join("\r\n") + "\r\n";
  const blobUrl = URL.createObjectURL(new Blob([csv], {type:"text/csv;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = "friday-fitting-room-" + edit + "-" + new Date().toISOString().slice(0,10) + ".csv";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
  byId("list-status").textContent = "CSV prepared with " + items.length + (items.length === 1 ? " product link." : " product links.");
});
render();
