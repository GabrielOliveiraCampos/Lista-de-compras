const form = document.querySelector("form");
const input = document.getElementById("item");
const list = document.getElementById("list");
const empty = document.getElementById("empty");
const feedback = document.getElementById("feedback");

// Mantém o texto limpo (sem espaços duplicados)
input.addEventListener("input", () => {
  input.value = input.value.replace(/\s{2,}/g, " ");
});

// Submeter: adicionar item
form.onsubmit = () => {
  event.preventDefault();

  const name = input.value.trim();
  if (!name) {
    return alert("Digite o nome do item.");
  }

  addItem(name);
  input.value = "";
  input.focus();
};

function addItem(name) {
  try {
    const li = document.createElement("li");
    li.className = "item added";

    // estrutura do item
    const left = document.createElement("label");
    left.className = "checkbox";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.setAttribute("aria-label", `Marcar ${name} como concluído`);

    const spanName = document.createElement("span");
    spanName.className = "name";
    spanName.textContent = name;

    left.appendChild(checkbox);
    left.appendChild(spanName);

    const actions = document.createElement("div");
    actions.className = "actions";

    const removeBtn = document.createElement("button");
    removeBtn.className = "remove";
    removeBtn.textContent = "Remover";
    removeBtn.setAttribute("aria-label", `Remover ${name}`);

    actions.appendChild(removeBtn);

    li.appendChild(left);
    li.appendChild(actions);

    list.appendChild(li);

    // remove classe "added" após o brilho
    setTimeout(() => li.classList.remove("added"), 600);

    updateEmptyState();
  } catch (error) {
    console.log(error);
    alert("Não foi possível adicionar o item. Tente novamente.");
  }
}

// Delegação de eventos da lista (checkbox e remover)
list.addEventListener("click", (e) => {
  const target = e.target;

  // Sobe na árvore até achar o <li>
  let li = target;
  while (li && li.tagName !== "LI") {
    li = li.parentElement;
  }
  if (!li) return;

  // Marcar/desmarcar concluído
  if (target.tagName === "INPUT" && target.type === "checkbox") {
    li.classList.toggle("done", target.checked);
    return;
  }

  // Remover item
  if (target.classList.contains("remove")) {
    const name = li.querySelector(".name")?.textContent || "item";
    li.classList.add("removing");

    setTimeout(() => {
      li.remove();
      updateEmptyState();
      showFeedback(`Removido: ${name}`);
    }, 200);
  }
});

function updateEmptyState() {
  empty.style.display = list.children.length ? "none" : "block";
}

function showFeedback(message) {
  feedback.textContent = message;
  feedback.classList.add("show-feedback");

  clearTimeout(showFeedback._t);
  showFeedback._t = setTimeout(() => {
    feedback.classList.remove("show-feedback");
    feedback.textContent = "";
  }, 1500);
}

updateEmptyState();
