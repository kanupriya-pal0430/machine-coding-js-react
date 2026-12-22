// Event delegation: ONE listener on the parent instead of one on every item
const box = document.getElementById("box"); // shown in Result
box.innerHTML = `
  <ul>
    <li data-id="1">Item 1</li>
    <li data-id="2">Item 2</li>
  </ul>
  <button>Add item</button>`;
const list = box.querySelector("ul");

list.addEventListener("click", (e) => {
  const li = e.target.closest("li"); // the li that was clicked
  if (li) console.log("clicked", li.dataset.id);
});

// New items work too, without adding new listeners
box.querySelector("button").onclick = () => {
  const id = list.children.length + 1;
  list.insertAdjacentHTML("beforeend", `<li data-id="${id}">Item ${id}</li>`);
};
