document.addEventListener("click", function (e) {

    const card = e.target.closest(".product-card");

    if (!card) return;

    const id = card.dataset.id;

    window.location.href = `produto.html?id=${id}`;

});