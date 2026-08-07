class Pagination {

    constructor(container) {

        this.container = container;

    }

    render(totalPages, currentPage, callback) {

        this.container.innerHTML = "";

        if (totalPages <= 1) {

            return;

        }

        for (let i = 1; i <= totalPages; i++) {

            const button = document.createElement("button");

            button.className =
                i === currentPage
                ? "btn btn-success me-2 mb-2"
                : "btn btn-outline-success me-2 mb-2";

            button.textContent = i;

            button.addEventListener("click", () => {

                callback(i);

                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            });

            this.container.appendChild(button);

        }

    }

}