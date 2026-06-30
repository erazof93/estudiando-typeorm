import { MigrationInterface, QueryRunner } from "typeorm";

export class Agregocolumnastatus1781842461515 implements MigrationInterface {
    name = 'Agregocolumnastatus1781842461515'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "status" boolean NOT NULL DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "status"`);
    }

}
