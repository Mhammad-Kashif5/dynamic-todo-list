/* Task 1: Create Element Dynamically */

const enterItemName = document.querySelector("#item");
const itemBtn = document.querySelector("#itemBtn");
const list = document.querySelector("#list");
const clearBtn = document.querySelector("#clearBtn");
const itemCounter = document.querySelector("#itemCounter");

/* Task 6: Item Counter */

function updatedCounter() {
    const totalItems = list.children.length;

    itemCounter.textContent = "Total " + totalItems;
}


/* Task 1 & 2: Add Item + Prevent Empty Items */

itemBtn.addEventListener("click", (event) => {
    event.preventDefault();
    let name = enterItemName.value.trim();
    if (name === "") {
        alert("Item cannot be empty");
        return;
    }
    let li = document.createElement("li");
    li.textContent = name;
    list.appendChild(li);
    enterItemName.value = "";
    updatedCounter();
});

/* Task 3: Delete Item Using Event Delegation */

list.addEventListener("click", (event) => {
    if (event.target.tagName === "LI") {
        event.target.remove();
        updatedCounter();
    }
});


/* Task 4: Mark Item as Completed */

list.addEventListener("dblclick", (event) => {
    const item = event.target.closest("li");
    if (item) {
        item.classList.toggle("completed");
    }
});

/* Task 5: Clear All Items */

clearBtn.addEventListener("click", (event) => {
    event.preventDefault();
    if (list.children.length === 0) {
        alert("No item are selected")
        return
    }
    list.innerHTML = "";
    updatedCounter();

});

/* Initial Counter */

updatedCounter();