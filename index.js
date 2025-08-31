let input = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

// Helper function: ek item create karo
function createItem(text) {
  let li = document.createElement("li");

  // 👉 span for text
  let span = document.createElement("span");
  span.innerText = text;
  li.appendChild(span);

  // DELETE button
  let deleted = document.createElement("button");
  deleted.innerText = "Delete";
  deleted.style.margin = "10px";
  deleted.addEventListener("click", () => li.remove());
  li.appendChild(deleted);

  // DONE button
  let done = document.createElement("button");
  done.innerText = "Done";
  done.style.margin = "10px";
  done.addEventListener("click", () => {
    li.style.backgroundColor = "green";
    li.style.color = "white";
  });
  li.appendChild(done);

  // PENDING button
  let pending = document.createElement("button");
  pending.innerText = "Pending";
  pending.style.margin = "10px";
  pending.addEventListener("click", () => {
    li.style.backgroundColor = "yellow";
    li.style.color = "black";
  });
  li.appendChild(pending);

  // IMPORTANT button
  let impt = document.createElement("button");
  impt.innerText = "Important";
  impt.style.margin = "10px";
  impt.addEventListener("click", () => {
    li.style.backgroundColor = "red";
    li.style.color = "black";
  });
  li.appendChild(impt);

  // EDIT button
  let edit = document.createElement("button");
  edit.innerText = "Edit";
  edit.style.margin = "10px";
  edit.addEventListener("click", () => {
    input.value = span.innerText; // purana text input box me daal do
    btn.onclick = () => {
      if (input.value.trim() === "") return;
      span.innerText = input.value; // sirf span ka text change karo
      input.value = "";
      resetBtnHandler(); // wapas add button ka normal kaam set karo
    };
  });
  li.appendChild(edit);

  return li;
}

// Normal "Add" ka handler
function resetBtnHandler() {
  btn.onclick = () => {
    if (input.value.trim() === "") return;
    let li = createItem(input.value);
    ul.appendChild(li);
    input.value = "";
  };
}

resetBtnHandler(); // pehle se set kar do

// Enter press = Add bhi chale
input.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    btn.click();
  }
});
