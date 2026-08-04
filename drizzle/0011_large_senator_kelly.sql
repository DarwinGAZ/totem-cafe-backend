CREATE TYPE "public"."move_category" AS ENUM('sale', 'expense', 'withdrawal', 'supply', 'other');--> statement-breakpoint
CREATE TYPE "public"."move_type" AS ENUM('in', 'out');--> statement-breakpoint
CREATE TABLE "moves" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"type" "move_type" NOT NULL,
	"category" "move_category" NOT NULL,
	"amount" double precision NOT NULL,
	"description" text,
	"order_id" uuid,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "moves" ADD CONSTRAINT "moves_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE no action ON UPDATE no action;