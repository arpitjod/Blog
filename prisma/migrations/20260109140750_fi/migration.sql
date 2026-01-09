/*
  Warnings:

  - The `role` column on the `account` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "account" DROP COLUMN "role",
ADD COLUMN     "role" "Role" NOT NULL DEFAULT 'Viewer';

-- AlterTable
ALTER TABLE "user" ALTER COLUMN "role" SET DEFAULT 'Viewer';
