class ProductCard {

    static render(produto) {

        return `

<div class="col-lg-3 col-md-4 col-sm-6 mb-4">

<div class="card produto-card h-100 shadow-sm">

<img

src="${produto.imagemPrincipal || "assets/images/sem-imagem.png"}"

class="card-img-top"

alt="${produto.descricao}"

>

<div class="card-body d-flex flex-column">

<span class="text-success fw-bold">

${produto.codigo}

</span>

<h6 class="mt-2">

${produto.descricao}

</h6>

<p class="small text-secondary">

${produto.categoria?.nome || ""}

</p>

<div class="mt-auto">

<div class="fw-bold text-primary">

${produto.fabricante?.nome || ""}

</div>

<div class="fs-5 mt-2">

R$

${Number(produto.preco || 0).toLocaleString("pt-BR",{

minimumFractionDigits:2

})}

</div>

<button

class="btn btn-success w-100 mt-3"

onclick="window.location='produto.html?id=${produto._id}'"

>

Ver Produto

</button>

</div>

</div>

</div>

</div>

`;

    }

}