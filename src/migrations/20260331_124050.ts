import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_risks_section_risks_level" AS ENUM('low', 'medium', 'high');
  CREATE TYPE "public"."enum_risks_section_risks_responsible" AS ENUM('henkel', 'senai');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "hero_section" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"company_name" varchar NOT NULL,
  	"company_complemention" varchar,
  	"propostal" varchar NOT NULL,
  	"duration" numeric NOT NULL,
  	"trl_end" numeric NOT NULL,
  	"price" numeric NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "context_section" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"solved_problem" jsonb NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "objective_section" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"objective_text" jsonb NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "premises_section_premises" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"step" numeric NOT NULL,
  	"premise" varchar NOT NULL
  );
  
  CREATE TABLE "premises_section" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "scope_section_scopes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"scope" varchar NOT NULL
  );
  
  CREATE TABLE "scope_section_no_scopes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"no_scope" varchar NOT NULL
  );
  
  CREATE TABLE "scope_section" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "risks_section_risks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"risk" varchar NOT NULL,
  	"consequence" varchar NOT NULL,
  	"level" "enum_risks_section_risks_level" NOT NULL,
  	"responsible" "enum_risks_section_risks_responsible" NOT NULL
  );
  
  CREATE TABLE "risks_section" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "macro_deliveries_section_steps_area" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"area_name" varchar NOT NULL
  );
  
  CREATE TABLE "macro_deliveries_section_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"step" numeric NOT NULL,
  	"macro_delivery" varchar NOT NULL,
  	"detail" varchar NOT NULL
  );
  
  CREATE TABLE "macro_deliveries_section" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "schedule_section_activities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"activity" varchar NOT NULL,
  	"months_start" numeric NOT NULL,
  	"months_end" numeric NOT NULL
  );
  
  CREATE TABLE "schedule_section" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "investment_section_investments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" varchar NOT NULL,
  	"financial_value" numeric,
  	"economic_value" numeric
  );
  
  CREATE TABLE "investment_section" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "premises_section_premises" ADD CONSTRAINT "premises_section_premises_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."premises_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "scope_section_scopes" ADD CONSTRAINT "scope_section_scopes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."scope_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "scope_section_no_scopes" ADD CONSTRAINT "scope_section_no_scopes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."scope_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "risks_section_risks" ADD CONSTRAINT "risks_section_risks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."risks_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "macro_deliveries_section_steps_area" ADD CONSTRAINT "macro_deliveries_section_steps_area_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."macro_deliveries_section_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "macro_deliveries_section_steps" ADD CONSTRAINT "macro_deliveries_section_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."macro_deliveries_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "schedule_section_activities" ADD CONSTRAINT "schedule_section_activities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."schedule_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "investment_section_investments" ADD CONSTRAINT "investment_section_investments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."investment_section"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "premises_section_premises_order_idx" ON "premises_section_premises" USING btree ("_order");
  CREATE INDEX "premises_section_premises_parent_id_idx" ON "premises_section_premises" USING btree ("_parent_id");
  CREATE INDEX "scope_section_scopes_order_idx" ON "scope_section_scopes" USING btree ("_order");
  CREATE INDEX "scope_section_scopes_parent_id_idx" ON "scope_section_scopes" USING btree ("_parent_id");
  CREATE INDEX "scope_section_no_scopes_order_idx" ON "scope_section_no_scopes" USING btree ("_order");
  CREATE INDEX "scope_section_no_scopes_parent_id_idx" ON "scope_section_no_scopes" USING btree ("_parent_id");
  CREATE INDEX "risks_section_risks_order_idx" ON "risks_section_risks" USING btree ("_order");
  CREATE INDEX "risks_section_risks_parent_id_idx" ON "risks_section_risks" USING btree ("_parent_id");
  CREATE INDEX "macro_deliveries_section_steps_area_order_idx" ON "macro_deliveries_section_steps_area" USING btree ("_order");
  CREATE INDEX "macro_deliveries_section_steps_area_parent_id_idx" ON "macro_deliveries_section_steps_area" USING btree ("_parent_id");
  CREATE INDEX "macro_deliveries_section_steps_order_idx" ON "macro_deliveries_section_steps" USING btree ("_order");
  CREATE INDEX "macro_deliveries_section_steps_parent_id_idx" ON "macro_deliveries_section_steps" USING btree ("_parent_id");
  CREATE INDEX "schedule_section_activities_order_idx" ON "schedule_section_activities" USING btree ("_order");
  CREATE INDEX "schedule_section_activities_parent_id_idx" ON "schedule_section_activities" USING btree ("_parent_id");
  CREATE INDEX "investment_section_investments_order_idx" ON "investment_section_investments" USING btree ("_order");
  CREATE INDEX "investment_section_investments_parent_id_idx" ON "investment_section_investments" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "hero_section" CASCADE;
  DROP TABLE "context_section" CASCADE;
  DROP TABLE "objective_section" CASCADE;
  DROP TABLE "premises_section_premises" CASCADE;
  DROP TABLE "premises_section" CASCADE;
  DROP TABLE "scope_section_scopes" CASCADE;
  DROP TABLE "scope_section_no_scopes" CASCADE;
  DROP TABLE "scope_section" CASCADE;
  DROP TABLE "risks_section_risks" CASCADE;
  DROP TABLE "risks_section" CASCADE;
  DROP TABLE "macro_deliveries_section_steps_area" CASCADE;
  DROP TABLE "macro_deliveries_section_steps" CASCADE;
  DROP TABLE "macro_deliveries_section" CASCADE;
  DROP TABLE "schedule_section_activities" CASCADE;
  DROP TABLE "schedule_section" CASCADE;
  DROP TABLE "investment_section_investments" CASCADE;
  DROP TABLE "investment_section" CASCADE;
  DROP TYPE "public"."enum_risks_section_risks_level";
  DROP TYPE "public"."enum_risks_section_risks_responsible";`)
}
