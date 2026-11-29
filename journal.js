const controls = document.getElementById("journal-tools");
const list = document.getElementById("journal-list");
const tagSelect = document.getElementById("journal-tag");
const sortSelect = document.getElementById("journal-sort");
const results = document.getElementById("journal-results");

const entries = Array.from(list.children, (element) => ({
  element,
  title: element.querySelector("h3").textContent.trim(),
  tags: Array.from(element.querySelectorAll(".tags li"), (tag) => tag.textContent.trim()),
}));
const alphabetical = new Intl.Collator("en", { sensitivity: "base" });
const tags = [...new Set(entries.flatMap((entry) => entry.tags))].sort(alphabetical.compare);

for (const tag of tags) {
  tagSelect.add(new Option(tag, tag));
}

function updateJournal() {
  const chosenTag = tagSelect.value;
  const ordered = [...entries];

  if (sortSelect.value === "tag") {
    ordered.sort((a, b) => alphabetical.compare(a.tags[0] ?? "", b.tags[0] ?? "")
      || alphabetical.compare(a.title, b.title));
  } else if (sortSelect.value === "title") {
    ordered.sort((a, b) => alphabetical.compare(a.title, b.title));
  }

  let visible = 0;
  for (const entry of ordered) {
    entry.element.hidden = Boolean(chosenTag) && !entry.tags.includes(chosenTag);
    visible += Number(!entry.element.hidden);
    list.append(entry.element);
  }

  const noun = visible === 1 ? "entry" : "entries";
  results.textContent = chosenTag ? `${visible} ${noun} tagged ${chosenTag}` : `${visible} ${noun}`;
}

tagSelect.addEventListener("change", updateJournal);
sortSelect.addEventListener("change", updateJournal);
controls.hidden = false;
results.hidden = false;
updateJournal();
