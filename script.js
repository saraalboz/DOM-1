const products = document.querySelectorAll(".card");
products.forEach((product) => {
  const plusBtn = product.querySelector(".fa-plus-circle");
  const minusBtn = product.querySelector(".fa-minus-circle");
  const quantitySpan = product.querySelector(".quantity");

  //Le bouton PLUS
  plusBtn.addEventListener("click", () => {
    let currentQty = parseInt(quantitySpan.innerText);
    quantitySpan.innerText = currentQty + 1;
    updateTotal();
    
  });

  //Le bouton MOINS
  minusBtn.addEventListener("click", () => {
    let currentQty = parseInt(quantitySpan.innerText);
    if (currentQty > 0) {
      quantitySpan.innerText = currentQty - 1;
    }
    updateTotal();
  });

  //SUPPRESSION DES ARTICLES DU PANIER//
  const deleteBtn = product.querySelector(".fa-trash-alt");
  deleteBtn.addEventListener("click", () => {
  const productContainer = deleteBtn.closest(".card-body");
  productContainer.remove();
  updateTotalPrice();
  updateTotal(); 
});

//AIMER LES ARTICLES//
 const heartBtn = product.querySelector(".fa-heart");
 heartBtn.addEventListener("click", () => {
  if (heartBtn.classList.contains("text-danger")) {
    heartBtn.classList.remove("text-danger");
    heartBtn.style.color = "black"; 
  } else {
    heartBtn.classList.add("text-danger");
    heartBtn.style.color = "red"; 
  }
});

//Voir le prix total//
function updateTotal() {
  let somme = 0;
  const produits = document.querySelectorAll(".card");
  produits.forEach((card) => {
    const prixUnitaire = parseFloat(card.querySelector(".unit-price").innerText);
    const quantite = parseInt(card.querySelector(".quantity").innerText);
    somme += prixUnitaire * quantite;
  });
  document.querySelector(".total").innerText = somme + " $";
}

})
