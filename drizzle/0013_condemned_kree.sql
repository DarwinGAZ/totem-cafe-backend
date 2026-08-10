CREATE TYPE "public"."order_method" AS ENUM('pix', 'debit', 'credit', 'cash');--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "method" "order_method" NOT NULL;