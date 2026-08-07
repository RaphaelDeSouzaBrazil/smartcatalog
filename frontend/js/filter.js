class Filter{

    constructor(){

        this.categorias=[];

        this.fabricantes=[];

    }

    async carregar(){

        this.categorias=

        await api.get("/categorias");

        this.fabricantes=

        await api.get("/fabricantes");

        this.renderCategorias();

        this.renderFabricantes();

    }

}