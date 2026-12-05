// Both presentations use native GET submission and restore the filter from the URL.
const params = new URLSearchParams(location.search);
const search = document.querySelector("#search");
const kind = document.querySelector("#kind");
search.value = params.get("q") || "";
kind.value = params.get("kind") || "";

const term = search.value.trim().toLowerCase();
let count = 0;
for (const row of document.querySelectorAll("#files li")) {
  const title = row.querySelector("span").textContent.toLowerCase();
  row.hidden = !title.includes(term) || Boolean(kind.value && kind.value !== row.dataset.kind);
  if (!row.hidden) count++;
}
document.querySelector("#count").textContent = count === 1 ? "1 file" : `${count} files`;
document.querySelector("#empty").hidden = count !== 0;
