VM Industrial — Catálogo Digital de Produtos

Catálogo digital voltado à consulta e apresentação de produtos.

O projeto transforma uma base extensa de produtos originalmente mantida em planilha em uma aplicação web pesquisável, utilizando MongoDB, Node.js, Express e JavaScript Vanilla.

A solução foi construída com foco em:
- busca rápida de produtos;
- navegação por catálogo;
- consulta por código e descrição;
- página individual de produto;
- paginação;
- organização por classificação;
- interface responsiva;
- separação entre frontend e backend;
- preparação para ambientes de desenvolvimento, homologação e produção.

============================================================
VISÃO GERAL
============================================================

A aplicação é dividida em duas partes principais:

VM Industrial
│
├── frontend/
│   └── Interface do catálogo
│
└── backend/
    └── API + MongoDB

O frontend consome exclusivamente a API do backend.

Browser
   │
   ▼
Frontend
HTML + CSS + JavaScript
   │
   │ HTTP / JSON
   ▼
Express API
   │
   ▼
Services
   │
   ▼
Mongoose
   │
   ▼
MongoDB

Essa separação permite que futuramente o mesmo backend seja consumido por outros clientes, como um aplicativo mobile, painel administrativo ou outro frontend.

============================================================
PROBLEMA QUE O PROJETO RESOLVE
============================================================

A fonte original dos dados é uma planilha com informações como:
- Código SAP
- Descrição
- Fabricante
- Departamento
- Família
- Categoria
- EAN
- NCM
- Dimensões
- Peso

Utilizar diretamente uma planilha para consulta comercial traz vários problemas:
- dificuldade para encontrar rapidamente um produto;
- ausência de uma interface amigável para clientes;
- dificuldade para disponibilizar milhares de itens na web;
- pesquisa textual pouco eficiente;
- inconsistências com acentuação;
- dificuldade para criar URLs individuais de produtos;
- necessidade de navegar por grandes quantidades de registros;
- dificuldade para evoluir o catálogo para um sistema web real.

A solução foi importar e normalizar os produtos em um banco MongoDB, disponibilizando-os através de uma API REST.

============================================================
STACK
============================================================

Frontend
- HTML5
- CSS3
- JavaScript ES Modules
- Bootstrap 5
- Font Awesome
- Fetch API

Backend
- Node.js
- Express.js
- Mongoose
- MongoDB
- dotenv
- Nodemon

Dados
- MongoDB local para desenvolvimento
- MongoDB Cloud preparado para produção
- Importação da base de produtos originalmente proveniente de planilha

============================================================
ARQUITETURA
============================================================

O backend segue uma separação em camadas:

Route
  ↓
Controller
  ↓
Service
  ↓
Model
  ↓
MongoDB

Routes
Definem os endpoints HTTP disponíveis.

Controllers
Recebem a requisição HTTP, validam parâmetros, chamam o service e constroem a resposta JSON.

Services
Contêm a lógica de consulta ao banco.

Principais operações:
- findAll()
- findById()
- findBySlug()
- search()
- findByClassificacao()

Models
Representam os documentos armazenados no MongoDB através do Mongoose.

============================================================
ESTRUTURA APROXIMADA DO PROJETO
============================================================

catalogo/
│
├── backend/
│   ├── controllers/
│   │   └── produtos.controller.js
│   ├── helpers/
│   │   └── helpers.js
│   ├── models/
│   │   └── Produto.js
│   ├── routes/
│   │   └── produtos.routes.js
│   ├── services/
│   │   └── produtos.service.js
│   ├── database.js
│   ├── server.js
│   ├── testeBanco.js
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── assets/
    ├── css/
    │   └── search.css
    ├── js/
    │   ├── components/
    │   │   ├── SearchBox.js
    │   │   └── SearchResultItem.js
    │   ├── pages/
    │   │   ├── ProdutoPage.js
    │   │   ├── ResultadosPage.js
    │   │   └── CategoriaPage.js
    │   ├── api.js
    │   ├── config.js
    │   ├── resultados.main.js
    │   └── categoria.main.js
    ├── index.html
    ├── resultados.html
    ├── produto.html
    └── categoria.html

Observação:
CategoriaPage e o endpoint de classificação fazem parte da evolução atualmente em desenvolvimento.

============================================================
MODELAGEM DO PRODUTO
============================================================

Cada produto possui uma estrutura semelhante a:

{
    codigoSap: "15876641",
    descricao: "REATOR DESSINTONIA DRW7-1,52V53",
    descricaoBusca: "reator dessintonia drw7-1,52v53",
    slug: "reator-dessintonia-drw7-152v53",
    fabricante: "WEG",
    classificacao: {
        departamento: "CONTROLS",
        familia: "Capacitores para Correção do Fator de Potência",
        categoria: "000400001800018 - DRW"
    },
    embalagem: "",
    ean: "7909836601975",
    ncm: "8504.50.00",
    dimensoes: {
        comprimento: 0,
        largura: 0,
        altura: 0
    },
    peso: {
        unidade: "KG",
        bruto: 0.001,
        liquido: 0.001
    },
    imagens: [],
    ativo: true
}

============================================================
NORMALIZAÇÃO DOS DADOS
============================================================

Um ponto importante da arquitetura é o campo descricaoBusca.

A descrição original é preservada:

REATOR DESSINTONIA DRW7-1,52V53

Enquanto uma versão normalizada é armazenada para pesquisa:

reator dessintonia drw7-1,52v53

A normalização ajuda a lidar com:
- letras maiúsculas/minúsculas;
- acentuação;
- pesquisa textual;
- consistência dos dados.

============================================================
SLUGS
============================================================

Cada produto possui um slug único.

Exemplo:

REATOR DESSINTONIA DRW7-1,52V53

gera:

reator-dessintonia-drw7-152v53

Isso permite URLs como:

produto.html?slug=reator-dessintonia-drw7-152v53

em vez de expor diretamente IDs internos do MongoDB.

============================================================
SISTEMA DE BUSCA
============================================================

A busca foi uma das partes centrais do projeto.

O usuário pode pesquisar através do campo presente no navbar.

A interface possui dropdown de sugestões e pode direcionar o usuário para a página contendo todos os resultados.

Exemplo:

motor

A requisição é enviada para:

GET /api/produtos/search?q=motor

A busca pode consultar campos como:
- descricaoBusca
- descricao
- codigoSap
- EAN
- NCM
- fabricante
- departamento
- familia
- categoria
- especificacoes

============================================================
BUSCA COM MÚLTIPLAS PALAVRAS
============================================================

Uma pesquisa como:

motor weg

é dividida em:

[
    "motor",
    "weg"
]

Cada termo precisa ser encontrado em pelo menos um dos campos pesquisáveis.

Conceitualmente:

motor AND weg

Cada palavra pode estar em campos diferentes.

Exemplo:

descricao → motor
fabricante → WEG

============================================================
PAGINAÇÃO
============================================================

A API trabalha com:

pagina
limite

Exemplo:

GET /api/produtos/search?q=motor&pagina=1&limite=24

Resposta:

{
    "sucesso": true,
    "termo": "motor",
    "pagina": 1,
    "limite": 24,
    "total": 898,
    "totalPaginas": 38,
    "produtos": []
}

============================================================
FRONTEND
============================================================

SearchBox.js
Responsável pelo campo de busca do navbar.

Fluxo:
input
 ↓
debounce
 ↓
API
 ↓
dropdown

Possui:
- debounce;
- estado de loading;
- tratamento de erro;
- sugestões;
- navegação para resultados;
- fechamento ao clicar fora.

SearchResultItem.js
Responsável pela representação visual de cada produto dentro do dropdown.

Cada minicard contém:
- Imagem
- Descrição
- Fabricante
- Código SAP
- Ver produto

ResultadosPage.js
Responsabilidades:
- ler ?q= da URL;
- consultar a API;
- renderizar cards;
- exibir quantidade de resultados;
- controlar paginação;
- ordenar produtos;
- tratar loading;
- tratar erros;
- tratar resultado vazio.

ProdutoPage.js
Responsável pela página individual.

Fluxo:

produto.html
      ↓
?slug=produto
      ↓
ProdutoPage.js
      ↓
api.getProduto()
      ↓
Express
      ↓
MongoDB

============================================================
API.JS
============================================================

Centraliza a comunicação entre frontend e backend.

Exemplos de métodos:

api.searchDropdown()
api.search()
api.getProduto()
api.getCategorias()
api.getDepartamento()
api.getFamilia()
api.getCategoria()

============================================================
CONFIGURAÇÃO DE AMBIENTES
============================================================

Exemplo:

const CONFIG = {
    ENV: "development",

    development: {
        API_BASE_URL: "http://localhost:3000/api",
        IMAGE_URL: "http://localhost:3000/uploads",
        ITEMS_PER_PAGE: 24,
        SEARCH_MIN_LENGTH: 2,
        SEARCH_DELAY: 300
    },

    homolog: {
        API_BASE_URL: "https://homolog.vmindustrial.com.br/api"
    },

    production: {
        API_BASE_URL: "https://catalogo.vmindustrial.com.br/api"
    }
};

============================================================
API
============================================================

Base local:

http://localhost:3000/api

Base de produtos:

http://localhost:3000/api/produtos

============================================================
ENDPOINTS
============================================================

1. GET /api/produtos
Lista produtos ativos.

2. GET /api/produtos/search
Query params:
- q
- pagina
- limite

Exemplo:
GET /api/produtos/search?q=motor&pagina=1&limite=24

3. GET /api/produtos/slug/:slug
Consulta um produto pelo slug.

Exemplo:
GET /api/produtos/slug/reator-dessintonia-drw7-152v53

4. GET /api/produtos/:id
Consulta diretamente pelo _id do MongoDB.

5. GET /api/produtos/classificacao
Status: em desenvolvimento.

Parâmetros previstos:
- departamento
- familia
- categoria
- pagina
- limite

Exemplo:
GET /api/produtos/classificacao?departamento=CONTROLS&pagina=1&limite=24

Mapeamento planejado:
Materiais Elétricos → CONTROLS
Automação Industrial → DRIVES

============================================================
ORDEM DAS ROTAS
============================================================

router.get("/search", controller.search);
router.get("/classificacao", controller.findByClassificacao);
router.get("/slug/:slug", controller.findBySlug);
router.get("/", controller.findAll);
router.get("/:id", controller.findById);

Rotas genéricas como /:id devem ficar por último.

============================================================
INSTALAÇÃO
============================================================

Pré-requisitos:
- Node.js
- npm
- MongoDB

Opcionalmente:
- MongoDB Compass
- VS Code
- Live Server

============================================================
CLONANDO O PROJETO
============================================================

git clone <URL_DO_REPOSITORIO>
cd catalogo

============================================================
CONFIGURAÇÃO DO BACKEND
============================================================

cd backend
npm install

Crie .env:

PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/vmindustrial

.gitignore recomendado:

node_modules/
.env
uploads/
.DS_Store

============================================================
EXECUTANDO O BACKEND
============================================================

cd backend
npm run dev

Saída esperada:

MongoDB conectado.

================================
 VM INDUSTRIAL API
================================

Servidor: http://localhost:3000
API: http://localhost:3000/api/produtos
Busca: http://localhost:3000/api/produtos/search?q=motor

================================

============================================================
TESTANDO O BANCO
============================================================

node testeBanco.js

Na base utilizada durante o desenvolvimento foram validados 8.650 produtos importados.

============================================================
EXECUTANDO O FRONTEND
============================================================

Não abra com file://

Use Live Server.

Exemplo:

http://127.0.0.1:5501/index.html

============================================================
RODANDO O PROJETO COMPLETO
============================================================

Terminal 1 — backend:

cd backend
npm install
npm run dev

Backend:
http://localhost:3000

Frontend:
servir a pasta frontend/ via Live Server.

Exemplo:
http://127.0.0.1:5501/index.html

============================================================
TESTE RÁPIDO
============================================================

1. Testar:
GET /api/produtos/search?q=motor

2. Abrir frontend.

3. Pesquisar:
motor

4. Conferir dropdown.

5. Abrir:
resultados.html?q=motor

6. Abrir produto:
produto.html?slug=...

============================================================
PRINCIPAIS DESAFIOS RESOLVIDOS
============================================================

1. Transformação da planilha em banco de dados
2. Pesquisa em milhares de produtos
3. Normalização e acentuação
4. Paginação
5. Separação frontend/backend
6. Página individual por slug
7. Dropdown de pesquisa
8. Estados de loading, vazio e erro

============================================================
SEGURANÇA E BOAS PRÁTICAS
============================================================

- .env fora do Git;
- MongoDB acessado apenas pelo backend;
- validação de parâmetros;
- limite máximo de registros por página;
- encodeURIComponent() no frontend;
- normalização dos termos;
- escape de Regex;
- separação Controller / Service / Model;
- URLs de API centralizadas;
- ambientes separados;
- fallback para imagens;
- tratamento de erros HTTP.

============================================================
PERFORMANCE
============================================================

Para consultas classificadas, a arquitetura prevista utiliza:

.skip(skip)
.limit(limite)

diretamente no MongoDB.

Estratégia:

MongoDB
↓
seleciona somente os registros necessários
↓
Express
↓
24 produtos
↓
Frontend

============================================================
PRÓXIMAS EVOLUÇÕES
============================================================

- navegação por departamento;
- navegação por família;
- navegação por categoria;
- filtros avançados;
- busca indexada/full-text;
- imagens individuais por produto;
- painel administrativo;
- atualização automatizada da planilha;
- cache;
- analytics;
- SEO;
- sitemap;
- integração com WhatsApp;
- solicitação de orçamento;
- autenticação administrativa.

Próxima evolução planejada:

Materiais Elétricos → CONTROLS
Automação Industrial → DRIVES

============================================================
STATUS
============================================================

Importação MongoDB             OK
API de produtos                OK
Busca                          OK
Busca por múltiplos campos     OK
Dropdown                       OK
Página de resultados           OK
Paginação                      OK
Ordenação frontend             OK
Página de produto              OK
Produto por slug               OK
Fallback de imagens            OK
Ambientes                      OK
Categorias/departamentos       Em desenvolvimento

============================================================
LICENÇA
============================================================

Projeto desenvolvido para uso da VM Industrial.

O código, dados de produtos, identidade visual, imagens e demais ativos podem estar sujeitos aos direitos de seus respectivos proprietários.

============================================================
OBSERVAÇÕES
============================================================

- /salvar-email não foi documentado como endpoint funcional porque a implementação do backend não foi confirmada.
- /api/produtos/classificacao está documentado como em desenvolvimento.
