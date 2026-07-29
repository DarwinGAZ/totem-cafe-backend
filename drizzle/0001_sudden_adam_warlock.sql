-- 1. Remove o valor padrão antigo
ALTER TABLE "products" ALTER COLUMN "available" DROP DEFAULT;

-- 2. Converte os dados da coluna
ALTER TABLE "products" ALTER COLUMN "available" SET DATA TYPE boolean USING "available"::boolean;
-- (Se der erro de dados aqui novamente, mude para: USING ("available" = 1) caso antes fosse número inteiro)

-- 3. Define o novo valor padrão como booleano puro (true ou false)
-- Coloque true ou false dependendo de como está o seu schema no Drizzle
ALTER TABLE "products" ALTER COLUMN "available" SET DEFAULT false;