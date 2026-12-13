let cartTotal = 0;

function selectBook(nom, prix) {
    document.getElementById("bookName").value = nom;
    document.getElementById("price").value = prix;

    document.getElementById("quantity").value = 1;
    document.getElementById("discount").value = 0;
}

function calculate() {

    let nom = document.getElementById("bookName").value;
    let prix = Number(document.getElementById("price").value);
    let quantite = Number(document.getElementById("quantity").value);
    let discount = Number(document.getElementById("discount").value);

    if (nom == "" || prix <= 0 || quantite <= 0 || discount < 0 || discount > 100) {
        alert("Please enter correct information!");
        return;
    }

    let total = prix * quantite;
    let reduction = total * discount / 100;
    let final = total - reduction;

    document.getElementById("total").textContent = total;
    document.getElementById("reduction").textContent = reduction;
    document.getElementById("final").textContent = final;
}

function resetForm() {

    document.getElementById("bookName").value = "";
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = 1;
    document.getElementById("discount").value = 0;

    document.getElementById("total").textContent = 0;
    document.getElementById("reduction").textContent = 0;
    document.getElementById("final").textContent = 0;
}

function addToCart() {

    let nom = document.getElementById("bookName").value;
    let quantite = Number(document.getElementById("quantity").value);
    let final = Number(document.getElementById("final").textContent);

    if (nom == "" || quantite <= 0 || final <= 0) {
        alert("Please calculate first!");
        return;
    }

    let item = document.createElement("li");

    item.textContent = nom + " x " + quantite + " = " + final + " DT";

    document.getElementById("cartList").appendChild(item);

    cartTotal = cartTotal + final;

    document.getElementById("cartTotal").textContent = cartTotal;

    resetForm();
}