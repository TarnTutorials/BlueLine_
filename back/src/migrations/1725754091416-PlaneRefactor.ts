import { MigrationInterface, QueryRunner } from "typeorm";

export class PlaneRefactor1725754091416 implements MigrationInterface {
    name = 'PlaneRefactor1725754091416'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`nodes\` ADD \`planeId\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`nodes\` ADD CONSTRAINT \`FK_d4b26a1670df7071263b440fe81\` FOREIGN KEY (\`planeId\`) REFERENCES \`planes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`nodes\` DROP FOREIGN KEY \`FK_d4b26a1670df7071263b440fe81\``);
        await queryRunner.query(`ALTER TABLE \`nodes\` DROP COLUMN \`planeId\``);
    }

}
