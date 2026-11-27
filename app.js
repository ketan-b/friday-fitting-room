"use strict";

const preferenceKey = "friday-fitting.room.votes.v1";
const productIds = new Set(products.map(product => product.id));
const controls = Object.fromEntries(
  ["items", "filters", "brand", "retailer", "price", "discount", "sort", "empty", "notice"].map(id => [id, document.getElementById(id)])
);
const byId = id => document.getElementById(id);
const batchSize = 36;
let visibleLimit = batchSize;
let view = "all";
let category = "all";
let lastAction = null;
let noticeTimer;
let persistent = true;
let votes = loadVotes();
const searchableText = new Map(products.map(p => [p.id, [p.name, p.brand, p.seller, p.why, p.detail].join(" ").toLowerCase()]));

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
const labels = { all: "All items", liked: "Liked", disliked: "Disliked" };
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
  button.title = active && type === "disliked" ? "Restore to All items" : label;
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
  const photo = retailerLink(product.url, "picture");
  photo.setAttribute("aria-label", "View " + product.name + " at " + product.seller);
  const img = element("img");
  img.src = "assets/" + product.id + ".webp";
  img.alt = product.brand + " " + product.name;
  img.loading = position < 4 ? "eager" : "lazy";
  img.decoding = "async";
  photo.append(img, element("span", "discount", product.off + "% off"));
  const brand = element("div", "brand");
  brand.append(element("strong", "", product.brand));
  if (product.seller !== product.brand) brand.append(element("span", "", "· " + product.seller));
  const title = element("h2");
  const titleLink = retailerLink(product.url);
  titleLink.textContent = product.name;
  title.append(titleLink);
  const price = element("p", "price");
  price.append(element("strong", "", money(product.price)), element("del", "", money(product.mrp)));
  const size = element("p", "size", product.size);
  const why = element("p", "why", product.why);
  const details = element("details");
  details.append(element("summary", "", "Fabric & fit"), element("p", "", product.detail));
  const actions = element("div", "actions");
  const shop = retailerLink(product.url, "shop");
  shop.textContent = "Shop item";
  shop.setAttribute("aria-label", "Shop " + product.name + " at " + product.seller);
  actions.append(voteButton(product, "liked"), voteButton(product, "disliked"), shop);
  article.append(photo, brand, title, price, size, why, details, actions);
  return article;
}

function inView(product) {
  return view === "all" ? votes[product.id] !== "disliked" : votes[product.id] === view;
}

function matchesFilters(product) {
  return (category === "all" || product.categories.includes(category)) &&
    searchTerms.every(term => searchableText.get(product.id).includes(term)) &&
    (!controls.brand.value || product.brand === controls.brand.value) &&
    (!controls.retailer.value || product.seller === controls.retailer.value) &&
    (!controls.price.value || product.price <= Number(controls.price.value)) &&
    (!controls.discount.value || product.off >= Number(controls.discount.value));
}

let searchTerms = [];
function render() {
  searchTerms = byId("search").value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const counts = { liked: 0, disliked: 0 };
  Object.values(votes).forEach(vote => counts[vote]++);
  counts.all = products.length - counts.disliked;
  Object.keys(labels).forEach(key => { byId("n-" + key).textContent = counts[key]; });
  document.querySelectorAll("[data-view]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.view === view)));
  document.querySelectorAll("[data-category]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.category === category)));
  const activeFilters = ["brand", "retailer", "price", "discount"].filter(id => controls[id].value).length;
  byId("filter-number").textContent = activeFilters ? "(" + activeFilters + ")" : "";
  const visible = products.filter(product => inView(product) && matchesFilters(product));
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
    byId("empty-title").textContent = filtered ? "No matches here" : view === "liked" ? "Your favourites go here" : view === "disliked" ? "No dislikes yet" : "All pieces are in Disliked";
    byId("empty-copy").textContent = filtered ? "Clear the filters to see more pieces." : view === "liked" ? "Tap Like on any piece to keep it here." : view === "disliked" ? "Pieces you dislike can be restored here." : "Open Disliked to restore a piece.";
    byId("empty-action").textContent = filtered ? "Clear filters" : view === "all" ? "View disliked" : "Browse all items";
  }
}

function resetFilters() {
  category = "all";
  visibleLimit = batchSize;
  byId("search").value = "";
  for (const key of ["brand", "retailer", "price", "discount"]) controls[key].value = "";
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
  const message = next === "disliked" ? "Moved to Disliked." : next === "liked" ? "Saved to Liked." : prior === "disliked" ? "Restored to All items." : "Removed from Liked.";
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
  const hasFilters = searchTerms.length || category !== "all" || ["brand","retailer","price","discount"].some(id => controls[id].value);
  if (!hasFilters) view = view === "all" ? "disliked" : "all";
  resetFilters();
  render();
});
for (const [id, key] of [["brand","brand"], ["retailer","seller"]]) {
  [...new Set(products.map(p => p[key]))].sort((a,b) => a.localeCompare(b)).forEach(value =>
    controls[id].append(new Option(value, value)));
}
function restartResults() {
  visibleLimit = batchSize;
  render();
}
for (const id of ["brand", "retailer", "price", "discount", "sort"]) controls[id].addEventListener("change", restartResults);
byId("search").addEventListener("input", restartResults);
byId("show-more").addEventListener("click", () => {
  const start = visibleLimit;
  visibleLimit += batchSize;
  render();
  controls.items.children[start]?.querySelector("h2 a")?.focus({preventScroll:true});
});
const initial = new URLSearchParams(location.search);
const requestedCategory = initial.get("occasion");
if ([...document.querySelectorAll("[data-category]")].some(button => button.dataset.category === requestedCategory)) category = requestedCategory;
for (const key of ["brand", "retailer", "price", "discount", "sort"]) {
  if ([...controls[key].options].some(option => option.value === initial.get(key))) controls[key].value = initial.get(key);
}
byId("search").value = initial.get("q") || "";
byId("coverage").textContent = products.length + " sale finds across " + new Set(products.map(p => p.brand)).size + " brands. Outing dresses, Friday office looks and activewear.";
window.addEventListener("storage", event => {
  if (event.key === preferenceKey || event.key === null) { votes = loadVotes(); render(); }
});
render();
