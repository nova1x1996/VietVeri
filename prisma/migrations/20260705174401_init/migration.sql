-- CreateEnum
CREATE TYPE "EntityStatus" AS ENUM ('DRAFT', 'PENDING', 'IN_PROGRESS', 'AWAITING_APPROVAL', 'VERIFIED', 'REJECTED', 'CANCELLED');

-- CreateTable
CREATE TABLE "EntityInfo" (
    "id" SERIAL NOT NULL,
    "entity_name" TEXT NOT NULL,
    "entity_code" TEXT NOT NULL,
    "entity_url_suffix" TEXT,
    "entity_address" TEXT NOT NULL,
    "facebook_link" TEXT,
    "zalo_contact_number" TEXT,
    "verification_image" TEXT,
    "verification_date" TIMESTAMP(3),
    "expiration_date" TIMESTAMP(3),
    "agreement_doc" TEXT,
    "other_doc" TEXT,
    "status" "EntityStatus" NOT NULL DEFAULT 'PENDING',
    "entity_type_id" INTEGER NOT NULL,
    "area_id" INTEGER NOT NULL,
    "staff_info_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EntityInfo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuthorisedPerson" (
    "id" SERIAL NOT NULL,
    "full_name" TEXT NOT NULL,
    "id_number" TEXT NOT NULL,
    "id_image" TEXT,
    "authorised_person_image" TEXT,
    "phone_number" TEXT,
    "email" TEXT,
    "creation_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "entity_info_id" INTEGER NOT NULL,

    CONSTRAINT "AuthorisedPerson_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BankInfo" (
    "id" SERIAL NOT NULL,
    "bank_full_name" TEXT NOT NULL,
    "bank_short_name" TEXT NOT NULL,
    "bank_account_number" TEXT NOT NULL,
    "bank_account_holder_name" TEXT NOT NULL,
    "creation_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "entity_info_id" INTEGER NOT NULL,

    CONSTRAINT "BankInfo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerificationInfo" (
    "id" SERIAL NOT NULL,
    "business_name" TEXT NOT NULL,
    "business_reg_number" TEXT NOT NULL,
    "busines_reg_doc" TEXT,
    "other_docs" TEXT,
    "entity_info_id" INTEGER NOT NULL,

    CONSTRAINT "VerificationInfo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CriticalInfo" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "phone_number" TEXT NOT NULL,
    "creation_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "entity_info_id" INTEGER NOT NULL,

    CONSTRAINT "CriticalInfo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EntityType" (
    "id" SERIAL NOT NULL,
    "type_name" TEXT NOT NULL,

    CONSTRAINT "EntityType_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Area" (
    "id" SERIAL NOT NULL,
    "area_name" TEXT NOT NULL,
    "area_old_province" TEXT,
    "area_new_province" TEXT NOT NULL,

    CONSTRAINT "Area_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StaffInfo" (
    "id" SERIAL NOT NULL,
    "staff_code" TEXT NOT NULL,
    "staff_name" TEXT NOT NULL,
    "staff_email" TEXT NOT NULL,
    "staff_pw" TEXT NOT NULL,
    "staff_phone_number" TEXT,
    "staff_id_number" TEXT,
    "staff_id_photo" TEXT,
    "staff_avatar_photo" TEXT,
    "staff_signed_document" TEXT,
    "staff_area" TEXT,
    "creation_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StaffInfo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Role" (
    "id" SERIAL NOT NULL,
    "role_name" TEXT NOT NULL,

    CONSTRAINT "Role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StaffRoleMapping" (
    "id" SERIAL NOT NULL,
    "staff_id" INTEGER NOT NULL,
    "role_id" INTEGER NOT NULL,

    CONSTRAINT "StaffRoleMapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "EntityInfo_entity_code_key" ON "EntityInfo"("entity_code");

-- CreateIndex
CREATE UNIQUE INDEX "EntityInfo_entity_url_suffix_key" ON "EntityInfo"("entity_url_suffix");

-- CreateIndex
CREATE UNIQUE INDEX "AuthorisedPerson_entity_info_id_key" ON "AuthorisedPerson"("entity_info_id");

-- CreateIndex
CREATE UNIQUE INDEX "BankInfo_entity_info_id_key" ON "BankInfo"("entity_info_id");

-- CreateIndex
CREATE UNIQUE INDEX "VerificationInfo_entity_info_id_key" ON "VerificationInfo"("entity_info_id");

-- CreateIndex
CREATE UNIQUE INDEX "CriticalInfo_entity_info_id_key" ON "CriticalInfo"("entity_info_id");

-- CreateIndex
CREATE UNIQUE INDEX "EntityType_type_name_key" ON "EntityType"("type_name");

-- CreateIndex
CREATE UNIQUE INDEX "StaffInfo_staff_code_key" ON "StaffInfo"("staff_code");

-- CreateIndex
CREATE UNIQUE INDEX "StaffInfo_staff_email_key" ON "StaffInfo"("staff_email");

-- CreateIndex
CREATE UNIQUE INDEX "Role_role_name_key" ON "Role"("role_name");

-- CreateIndex
CREATE UNIQUE INDEX "StaffRoleMapping_staff_id_role_id_key" ON "StaffRoleMapping"("staff_id", "role_id");

-- AddForeignKey
ALTER TABLE "EntityInfo" ADD CONSTRAINT "EntityInfo_entity_type_id_fkey" FOREIGN KEY ("entity_type_id") REFERENCES "EntityType"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EntityInfo" ADD CONSTRAINT "EntityInfo_area_id_fkey" FOREIGN KEY ("area_id") REFERENCES "Area"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EntityInfo" ADD CONSTRAINT "EntityInfo_staff_info_id_fkey" FOREIGN KEY ("staff_info_id") REFERENCES "StaffInfo"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuthorisedPerson" ADD CONSTRAINT "AuthorisedPerson_entity_info_id_fkey" FOREIGN KEY ("entity_info_id") REFERENCES "EntityInfo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankInfo" ADD CONSTRAINT "BankInfo_entity_info_id_fkey" FOREIGN KEY ("entity_info_id") REFERENCES "EntityInfo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VerificationInfo" ADD CONSTRAINT "VerificationInfo_entity_info_id_fkey" FOREIGN KEY ("entity_info_id") REFERENCES "EntityInfo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CriticalInfo" ADD CONSTRAINT "CriticalInfo_entity_info_id_fkey" FOREIGN KEY ("entity_info_id") REFERENCES "EntityInfo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StaffRoleMapping" ADD CONSTRAINT "StaffRoleMapping_staff_id_fkey" FOREIGN KEY ("staff_id") REFERENCES "StaffInfo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StaffRoleMapping" ADD CONSTRAINT "StaffRoleMapping_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "Role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
