class Loading {

    static show(element) {

        element.innerHTML = `

<div class="text-center p-5">

<div class="spinner-border text-success">

</div>

</div>

`;

    }

    static skeletonCards(element) {

        let html = "";

        for (let i = 0; i < 8; i++) {

            html += `

<div class="col-lg-3">

<div class="card">

<div
style="height:220px;background:#ececec">
</div>

<div class="card-body">

<div
style="height:20px;background:#ececec">
</div>

</div>

</div>

</div>

`;

        }

        element.innerHTML = html;

    }

}