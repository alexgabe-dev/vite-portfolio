import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_lead_outcomes_stage" AS ENUM('qualified', 'won');
  CREATE TYPE "public"."enum_lead_outcomes_meta_status" AS ENUM('pending', 'sent', 'skipped', 'failed');
  CREATE TABLE "lead_outcomes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL,
  	"stage" "enum_lead_outcomes_stage" DEFAULT 'qualified' NOT NULL,
  	"value" numeric,
  	"converted_at" timestamp(3) with time zone NOT NULL,
  	"meta_consent" boolean DEFAULT false,
  	"google_ads_consent" boolean DEFAULT false,
  	"note" varchar,
  	"meta_status" "enum_lead_outcomes_meta_status" DEFAULT 'pending',
  	"meta_sent_at" timestamp(3) with time zone,
  	"meta_error" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "lead_outcomes_id" integer;
  CREATE INDEX "lead_outcomes_updated_at_idx" ON "lead_outcomes" USING btree ("updated_at");
  CREATE INDEX "lead_outcomes_created_at_idx" ON "lead_outcomes" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lead_outcomes_fk" FOREIGN KEY ("lead_outcomes_id") REFERENCES "public"."lead_outcomes"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_lead_outcomes_id_idx" ON "payload_locked_documents_rels" USING btree ("lead_outcomes_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "lead_outcomes" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "lead_outcomes" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_lead_outcomes_fk";
  
  DROP INDEX "payload_locked_documents_rels_lead_outcomes_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "lead_outcomes_id";
  DROP TYPE "public"."enum_lead_outcomes_stage";
  DROP TYPE "public"."enum_lead_outcomes_meta_status";`)
}
