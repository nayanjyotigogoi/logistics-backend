import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitSchema1761126740274 implements MigrationInterface {
  name = 'InitSchema1761126740274';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."users_role_enum" AS ENUM('admin', 'operations', 'accounts', 'finance', 'management', 'customer')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."users_status_enum" AS ENUM('active', 'inactive', 'suspended')`,
    );
    await queryRunner.query(
      `CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" character varying NOT NULL, "password" character varying NOT NULL, "firstName" character varying NOT NULL, "lastName" character varying NOT NULL, "phone" character varying, "role" "public"."users_role_enum" NOT NULL DEFAULT 'admin', "status" "public"."users_status_enum" NOT NULL DEFAULT 'active', "avatar" character varying, "address" character varying, "city" character varying, "country" character varying, "postalCode" character varying, "dateOfBirth" TIMESTAMP, "emailVerified" boolean NOT NULL DEFAULT false, "emailVerificationToken" character varying, "passwordResetToken" character varying, "passwordResetExpires" TIMESTAMP, "lastLoginAt" TIMESTAMP, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "countries" ("country_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "country_name" character varying NOT NULL, "country_code" character varying(3) NOT NULL, "capital" character varying, "currency" character varying, "language" character varying, "is_active" boolean NOT NULL DEFAULT true, "created_date" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_7b43bd0eebff4e8dd4910d70ff0" UNIQUE ("country_name"), CONSTRAINT "UQ_c73ac097c97c09610beeac26f5f" UNIQUE ("country_code"), CONSTRAINT "PK_9886b09af4b4724d595b2e3923c" PRIMARY KEY ("country_id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "cities" ("city_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "city_name" character varying NOT NULL, "city_code" character varying NOT NULL, "country_id" uuid NOT NULL, "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "UQ_25ec6a139f1ad675b770eb31c1d" UNIQUE ("city_name"), CONSTRAINT "UQ_8a923e3efec13c45820d0375701" UNIQUE ("city_code"), CONSTRAINT "PK_2cea114a4d9e4edb1a69d4eb079" PRIMARY KEY ("city_id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."ports_airports_type_enum" AS ENUM('port', 'airport')`,
    );
    await queryRunner.query(
      `CREATE TABLE "ports_airports" ("port_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "port_name" character varying NOT NULL, "port_code" character varying NOT NULL, "type" "public"."ports_airports_type_enum" NOT NULL, "city_id" uuid NOT NULL, "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "UQ_97888fd389aa34837e637c27b71" UNIQUE ("port_name"), CONSTRAINT "UQ_ae0a5e4506a73a6b1c6f665d39d" UNIQUE ("port_code"), CONSTRAINT "PK_519de57eb7dd97b9f6669275257" PRIMARY KEY ("port_id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."parties_type_enum" AS ENUM('consignee', 'shipper', 'carrier', 'vendor')`,
    );
    await queryRunner.query(
      `CREATE TABLE "parties" ("party_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "short_name" character varying, "type" "public"."parties_type_enum" NOT NULL, "billing_address" character varying, "corporate_address" character varying, "credit_limit" numeric(15,2) NOT NULL DEFAULT '0', "credit_days" integer NOT NULL DEFAULT '0', "tds_rate" numeric(5,2) NOT NULL DEFAULT '0', "tds_applicable" boolean NOT NULL DEFAULT false, "contact_person" character varying, "phone" character varying, "email" character varying, "created_date" TIMESTAMP NOT NULL DEFAULT now(), "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "PK_8a8a971209f8463de7c99494a90" PRIMARY KEY ("party_id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."carriers_type_enum" AS ENUM('airline', 'shipping')`,
    );
    await queryRunner.query(
      `CREATE TABLE "carriers" ("carrier_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "carrier_name" character varying NOT NULL, "carrier_code" character varying NOT NULL, "type" "public"."carriers_type_enum" NOT NULL, "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "UQ_2f59e62622e3addbb28b0042378" UNIQUE ("carrier_name"), CONSTRAINT "UQ_d891de18930b4f8693acefd9c34" UNIQUE ("carrier_code"), CONSTRAINT "PK_e029074cbb8bfbaed0d41d5004b" PRIMARY KEY ("carrier_id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "commodities" ("commodity_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "commodity_name" character varying NOT NULL, "commodity_code" character varying NOT NULL, "category" character varying, "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "UQ_47751766db05f844fcdd854a56a" UNIQUE ("commodity_name"), CONSTRAINT "UQ_c79b8bd11705ad4439523c6eebb" UNIQUE ("commodity_code"), CONSTRAINT "PK_7b07826d95c78bd2b2215cbea55" PRIMARY KEY ("commodity_id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "items" ("item_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "commodity_id" uuid NOT NULL, "house_awb_id" uuid NOT NULL, "master_awb_id" uuid, "description" character varying NOT NULL, "quantity" numeric(15,3) NOT NULL, "unit" character varying NOT NULL, "volume" numeric(15,3), "weight" numeric(15,3), "package_count" integer, "package_type" character varying, "value" numeric(15,2), "currency" character varying, "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "PK_d0249fbc104e3bd71b5a0ecf3b1" PRIMARY KEY ("item_id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."house_awbs_status_enum" AS ENUM('draft', 'issued', 'cancelled')`,
    );
    await queryRunner.query(
      `CREATE TABLE "house_awbs" ("house_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "house_number" character varying NOT NULL, "job_id" uuid NOT NULL, "master_id" uuid, "shipper_id" uuid NOT NULL, "consignee_id" uuid NOT NULL, "issue_date" TIMESTAMP NOT NULL, "status" "public"."house_awbs_status_enum" NOT NULL DEFAULT 'draft', "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "UQ_79b989f7307a1fb84a49a3ccc5a" UNIQUE ("house_number"), CONSTRAINT "PK_883b6932c1fa7cdce1404f74bce" PRIMARY KEY ("house_id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."invoices_invoice_type_enum" AS ENUM('proforma', 'final')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."invoices_status_enum" AS ENUM('draft', 'confirmed', 'paid')`,
    );
    await queryRunner.query(
      `CREATE TABLE "invoices" ("invoice_id" SERIAL NOT NULL, "invoice_number" character varying NOT NULL, "invoice_type" "public"."invoices_invoice_type_enum" NOT NULL, "job_id" uuid NOT NULL, "party_id" uuid NOT NULL, "invoice_date" TIMESTAMP NOT NULL, "due_date" TIMESTAMP NOT NULL, "subtotal" numeric(15,2) NOT NULL DEFAULT '0', "tax_amount" numeric(15,2) NOT NULL DEFAULT '0', "tds_amount" numeric(15,2) NOT NULL DEFAULT '0', "total_amount" numeric(15,2) NOT NULL DEFAULT '0', "currency" character varying NOT NULL, "exchange_rate" numeric(10,4) NOT NULL DEFAULT '1', "status" "public"."invoices_status_enum" NOT NULL DEFAULT 'draft', "created_date" TIMESTAMP NOT NULL DEFAULT now(), "confirmed_date" TIMESTAMP, "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "UQ_d8f8d3788694e1b3f96c42c36fb" UNIQUE ("invoice_number"), CONSTRAINT "PK_a62eb88a23934fb83945c3e58af" PRIMARY KEY ("invoice_id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."cost_centers_status_enum" AS ENUM('provisional', 'final')`,
    );
    await queryRunner.query(
      `CREATE TABLE "cost_centers" ("cost_center_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "cost_center_code" character varying NOT NULL, "job_id" uuid NOT NULL, "estimated_income" numeric(15,2) NOT NULL DEFAULT '0', "actual_income" numeric(15,2) NOT NULL DEFAULT '0', "estimated_expense" numeric(15,2) NOT NULL DEFAULT '0', "actual_expense" numeric(15,2) NOT NULL DEFAULT '0', "margin" numeric(15,2) NOT NULL DEFAULT '0', "status" "public"."cost_centers_status_enum" NOT NULL DEFAULT 'provisional', "created_date" TIMESTAMP NOT NULL DEFAULT now(), "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "UQ_b13ebd4dc4653f437cf29aa7886" UNIQUE ("cost_center_code"), CONSTRAINT "PK_7b7b467b4286e7038b8dfaa4a44" PRIMARY KEY ("cost_center_id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."jobs_job_type_enum" AS ENUM('export', 'import')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."jobs_status_enum" AS ENUM('open', 'invoiced', 'closed')`,
    );
    await queryRunner.query(
      `CREATE TABLE "jobs" ("job_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "job_number" character varying NOT NULL, "job_type" "public"."jobs_job_type_enum" NOT NULL, "shipper_id" uuid NOT NULL, "consignee_id" uuid NOT NULL, "notify_party_id" uuid, "carrier_id" uuid NOT NULL, "origin_port_id" uuid NOT NULL, "destination_port_id" uuid NOT NULL, "loading_port_id" uuid, "discharge_port_id" uuid, "sales_person_id" uuid, "job_date" TIMESTAMP NOT NULL, "status" "public"."jobs_status_enum" NOT NULL DEFAULT 'open', "gross_weight" numeric(15,3), "chargeable_weight" numeric(15,3), "package_count" integer, "eta" TIMESTAMP, "etd" TIMESTAMP, "created_date" TIMESTAMP NOT NULL DEFAULT now(), "closed_date" TIMESTAMP, "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "UQ_24ccfb318de664ef21087d9959f" UNIQUE ("job_number"), CONSTRAINT "PK_75f2e130e4b1372fea0b6248a17" PRIMARY KEY ("job_id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."master_awbs_status_enum" AS ENUM('draft', 'issued', 'cancelled')`,
    );
    await queryRunner.query(
      `CREATE TABLE "master_awbs" ("master_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "master_number" character varying NOT NULL, "job_id" uuid NOT NULL, "carrier_id" uuid NOT NULL, "issue_date" TIMESTAMP NOT NULL, "status" "public"."master_awbs_status_enum" NOT NULL DEFAULT 'draft', "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "UQ_d66887619b5e9d41de403b5cf36" UNIQUE ("master_number"), CONSTRAINT "PK_e6c78b51559b20dc36c5f6f453a" PRIMARY KEY ("master_id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "invoice_lines" ("line_id" SERIAL NOT NULL, "invoice_id" integer NOT NULL, "description" character varying NOT NULL, "quantity" numeric(15,3) NOT NULL, "unit" character varying NOT NULL, "rate" numeric(15,2) NOT NULL, "amount" numeric(15,2) NOT NULL, "charge_code" character varying, "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "PK_b9590a975d582b34f041a04b290" PRIMARY KEY ("line_id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."financial_transactions_transaction_type_enum" AS ENUM('income', 'expense')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."financial_transactions_reference_type_enum" AS ENUM('invoice', 'bill')`,
    );
    await queryRunner.query(
      `CREATE TABLE "financial_transactions" ("transaction_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "cost_center_id" uuid NOT NULL, "transaction_type" "public"."financial_transactions_transaction_type_enum" NOT NULL, "description" character varying NOT NULL, "amount" numeric(15,2) NOT NULL, "currency" character varying NOT NULL, "transaction_date" TIMESTAMP NOT NULL, "reference_type" "public"."financial_transactions_reference_type_enum", "reference_id" integer, "is_provisional" boolean NOT NULL DEFAULT false, "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "PK_36885196f153ff064e4f45fb1a9" PRIMARY KEY ("transaction_id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "cities" ADD CONSTRAINT "FK_4aa0d9a52c36ff93415934e2d2b" FOREIGN KEY ("country_id") REFERENCES "countries"("country_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "ports_airports" ADD CONSTRAINT "FK_80b1cdaa6d6215e55f01f196e54" FOREIGN KEY ("city_id") REFERENCES "cities"("city_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "items" ADD CONSTRAINT "FK_1b074c69598f5795a0a2174b0f9" FOREIGN KEY ("commodity_id") REFERENCES "commodities"("commodity_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "items" ADD CONSTRAINT "FK_7dbdbde21790b45d95b864aac02" FOREIGN KEY ("house_awb_id") REFERENCES "house_awbs"("house_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "items" ADD CONSTRAINT "FK_62f586678d5c61d2cefce3005e8" FOREIGN KEY ("master_awb_id") REFERENCES "master_awbs"("master_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "house_awbs" ADD CONSTRAINT "FK_db18d22a9c4513e62843423faf0" FOREIGN KEY ("job_id") REFERENCES "jobs"("job_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "house_awbs" ADD CONSTRAINT "FK_e8d5dd943baefd558b460a41ead" FOREIGN KEY ("master_id") REFERENCES "master_awbs"("master_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "house_awbs" ADD CONSTRAINT "FK_49f655231a22c31991cee7bf39b" FOREIGN KEY ("shipper_id") REFERENCES "parties"("party_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "house_awbs" ADD CONSTRAINT "FK_b2644320d407a0eecaf92068608" FOREIGN KEY ("consignee_id") REFERENCES "parties"("party_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "invoices" ADD CONSTRAINT "FK_7b1042679bfaa0ea492081091bf" FOREIGN KEY ("job_id") REFERENCES "jobs"("job_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "invoices" ADD CONSTRAINT "FK_de393d36ce6b3977863950d5d7d" FOREIGN KEY ("party_id") REFERENCES "parties"("party_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "cost_centers" ADD CONSTRAINT "FK_3bdedb8696041a899bd88823165" FOREIGN KEY ("job_id") REFERENCES "jobs"("job_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" ADD CONSTRAINT "FK_152ce67bd235106bcdbeba1dae6" FOREIGN KEY ("shipper_id") REFERENCES "parties"("party_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" ADD CONSTRAINT "FK_58e0a7d89c93e67932f5f67ad2a" FOREIGN KEY ("consignee_id") REFERENCES "parties"("party_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" ADD CONSTRAINT "FK_cc527aa098c669c733429f22334" FOREIGN KEY ("notify_party_id") REFERENCES "parties"("party_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" ADD CONSTRAINT "FK_b0c55f210ef1ead5b4defe5b82e" FOREIGN KEY ("carrier_id") REFERENCES "carriers"("carrier_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" ADD CONSTRAINT "FK_bd5b8a0f7ecd919919e1b1f452e" FOREIGN KEY ("origin_port_id") REFERENCES "ports_airports"("port_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" ADD CONSTRAINT "FK_4cd627496c4df8217cc64bfee7c" FOREIGN KEY ("destination_port_id") REFERENCES "ports_airports"("port_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" ADD CONSTRAINT "FK_9dbd1218ccce231db38703ad2d2" FOREIGN KEY ("loading_port_id") REFERENCES "ports_airports"("port_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" ADD CONSTRAINT "FK_8465f16e93fc22b455a9033c238" FOREIGN KEY ("discharge_port_id") REFERENCES "ports_airports"("port_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" ADD CONSTRAINT "FK_0234f7910e30bdcc0395c156b72" FOREIGN KEY ("sales_person_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "master_awbs" ADD CONSTRAINT "FK_2674233153bed706ab2fbc9e265" FOREIGN KEY ("job_id") REFERENCES "jobs"("job_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "master_awbs" ADD CONSTRAINT "FK_ec314d6f46d50e4d286ae8be932" FOREIGN KEY ("carrier_id") REFERENCES "carriers"("carrier_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "invoice_lines" ADD CONSTRAINT "FK_2da95dc86a54a00ff20ce46d0fe" FOREIGN KEY ("invoice_id") REFERENCES "invoices"("invoice_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "financial_transactions" ADD CONSTRAINT "FK_e336f6561c4b7a58c6e69e81236" FOREIGN KEY ("cost_center_id") REFERENCES "cost_centers"("cost_center_id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "financial_transactions" DROP CONSTRAINT "FK_e336f6561c4b7a58c6e69e81236"`,
    );
    await queryRunner.query(
      `ALTER TABLE "invoice_lines" DROP CONSTRAINT "FK_2da95dc86a54a00ff20ce46d0fe"`,
    );
    await queryRunner.query(
      `ALTER TABLE "master_awbs" DROP CONSTRAINT "FK_ec314d6f46d50e4d286ae8be932"`,
    );
    await queryRunner.query(
      `ALTER TABLE "master_awbs" DROP CONSTRAINT "FK_2674233153bed706ab2fbc9e265"`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" DROP CONSTRAINT "FK_0234f7910e30bdcc0395c156b72"`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" DROP CONSTRAINT "FK_8465f16e93fc22b455a9033c238"`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" DROP CONSTRAINT "FK_9dbd1218ccce231db38703ad2d2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" DROP CONSTRAINT "FK_4cd627496c4df8217cc64bfee7c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" DROP CONSTRAINT "FK_bd5b8a0f7ecd919919e1b1f452e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" DROP CONSTRAINT "FK_b0c55f210ef1ead5b4defe5b82e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" DROP CONSTRAINT "FK_cc527aa098c669c733429f22334"`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" DROP CONSTRAINT "FK_58e0a7d89c93e67932f5f67ad2a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "jobs" DROP CONSTRAINT "FK_152ce67bd235106bcdbeba1dae6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "cost_centers" DROP CONSTRAINT "FK_3bdedb8696041a899bd88823165"`,
    );
    await queryRunner.query(
      `ALTER TABLE "invoices" DROP CONSTRAINT "FK_de393d36ce6b3977863950d5d7d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "invoices" DROP CONSTRAINT "FK_7b1042679bfaa0ea492081091bf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "house_awbs" DROP CONSTRAINT "FK_b2644320d407a0eecaf92068608"`,
    );
    await queryRunner.query(
      `ALTER TABLE "house_awbs" DROP CONSTRAINT "FK_49f655231a22c31991cee7bf39b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "house_awbs" DROP CONSTRAINT "FK_e8d5dd943baefd558b460a41ead"`,
    );
    await queryRunner.query(
      `ALTER TABLE "house_awbs" DROP CONSTRAINT "FK_db18d22a9c4513e62843423faf0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "items" DROP CONSTRAINT "FK_62f586678d5c61d2cefce3005e8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "items" DROP CONSTRAINT "FK_7dbdbde21790b45d95b864aac02"`,
    );
    await queryRunner.query(
      `ALTER TABLE "items" DROP CONSTRAINT "FK_1b074c69598f5795a0a2174b0f9"`,
    );
    await queryRunner.query(
      `ALTER TABLE "ports_airports" DROP CONSTRAINT "FK_80b1cdaa6d6215e55f01f196e54"`,
    );
    await queryRunner.query(
      `ALTER TABLE "cities" DROP CONSTRAINT "FK_4aa0d9a52c36ff93415934e2d2b"`,
    );
    await queryRunner.query(`DROP TABLE "financial_transactions"`);
    await queryRunner.query(
      `DROP TYPE "public"."financial_transactions_reference_type_enum"`,
    );
    await queryRunner.query(
      `DROP TYPE "public"."financial_transactions_transaction_type_enum"`,
    );
    await queryRunner.query(`DROP TABLE "invoice_lines"`);
    await queryRunner.query(`DROP TABLE "master_awbs"`);
    await queryRunner.query(`DROP TYPE "public"."master_awbs_status_enum"`);
    await queryRunner.query(`DROP TABLE "jobs"`);
    await queryRunner.query(`DROP TYPE "public"."jobs_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."jobs_job_type_enum"`);
    await queryRunner.query(`DROP TABLE "cost_centers"`);
    await queryRunner.query(`DROP TYPE "public"."cost_centers_status_enum"`);
    await queryRunner.query(`DROP TABLE "invoices"`);
    await queryRunner.query(`DROP TYPE "public"."invoices_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."invoices_invoice_type_enum"`);
    await queryRunner.query(`DROP TABLE "house_awbs"`);
    await queryRunner.query(`DROP TYPE "public"."house_awbs_status_enum"`);
    await queryRunner.query(`DROP TABLE "items"`);
    await queryRunner.query(`DROP TABLE "commodities"`);
    await queryRunner.query(`DROP TABLE "carriers"`);
    await queryRunner.query(`DROP TYPE "public"."carriers_type_enum"`);
    await queryRunner.query(`DROP TABLE "parties"`);
    await queryRunner.query(`DROP TYPE "public"."parties_type_enum"`);
    await queryRunner.query(`DROP TABLE "ports_airports"`);
    await queryRunner.query(`DROP TYPE "public"."ports_airports_type_enum"`);
    await queryRunner.query(`DROP TABLE "cities"`);
    await queryRunner.query(`DROP TABLE "countries"`);
    await queryRunner.query(`DROP TABLE "users"`);
    await queryRunner.query(`DROP TYPE "public"."users_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."users_role_enum"`);
  }
}
