import { MigrationInterface, QueryRunner } from "typeorm";

export class PlaneRefactor1725753153248 implements MigrationInterface {
    name = 'PlaneRefactor1725753153248'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`planes\` CHANGE \`coordinates\` \`coordinates\` text NULL`);
        await queryRunner.query(`ALTER TABLE \`planes\` CHANGE \`background\` \`background\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`planes\` CHANGE \`coordinates\` \`coordinates\` text NULL`);
        await queryRunner.query(`ALTER TABLE \`planes\` CHANGE \`background\` \`background\` varchar(255) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`planes\` CHANGE \`background\` \`background\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`planes\` CHANGE \`coordinates\` \`coordinates\` text NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`planes\` CHANGE \`background\` \`background\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`planes\` CHANGE \`coordinates\` \`coordinates\` text NOT NULL`);
    }

}
