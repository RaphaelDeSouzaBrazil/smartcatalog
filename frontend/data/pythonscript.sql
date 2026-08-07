import pandas as pd
from sqlalchemy import create_engine, types

ARQUIVO = "bd_controls.xlsx" 
TABELA = "produtos"

USUARIO = "root"
SENHA = "sua_senha"
HOST = "localhost"
PORTA = "3306"
BANCO = "bd_controls"

DATABASE_URL = f"mysql+pymysql://{bd_controls}:{77#Raphael}@{localhost}:{3306}/{bd_controls}?charset=utf8mb4"

print("📥 Lendo arquivo...")

if ARQUIVO.endswith(".csv"):
    df = pd.read_csv(ARQUIVO, encoding="utf-8")
else:
    df = pd.read_excel(ARQUIVO)

print("🧹 Limpando dados...")

df.columns = (
    df.columns
    .str.strip()
    .str.lower()
    .str.replace(" ", "_")
    .str.replace(r"[^\w]", "", regex=True)
)

df = df.fillna("")

# (Opcional) converter tudo pra string pra evitar erro de tipo
df = df.astype(str)

print("🔌 Conectando ao MySQL...")

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,
    pool_recycle=3600
)

print("⚙️ Definindo tipos...")

dtype_mysql = {col: types.Text() for col in df.columns}

print("🚀 Inserindo dados...")

df.to_sql(
    TABELA,
    con=engine,
    if_exists="replace",   # use "append" se não quiser apagar
    index=False,
    chunksize=2000,
    method="multi",
    dtype=dtype_mysql
)

print("✅ Importação concluída!")