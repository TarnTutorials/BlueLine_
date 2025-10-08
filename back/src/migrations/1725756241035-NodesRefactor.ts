import { MigrationInterface, QueryRunner } from "typeorm";

export class NodesRefactor1725756241035 implements MigrationInterface {
    name = 'NodesRefactor1725756241035'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`nodes\` CHANGE \`type\` \`type\` enum ('stairs', 'elevator', 'stair lift', 'intersection', 'escalator', 'exit') NULL`);
        await queryRunner.query(`ALTER TABLE \`nodes\` CHANGE \`type\` \`type\` enum ('stairs', 'elevator', 'stair lift', 'intersection', 'escalator', 'exit') NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`nodes\` CHANGE \`type\` \`type\` enum ('stairs', 'elevator', 'stair lift', 'intersection', 'escalator') NULL`);
        await queryRunner.query(`ALTER TABLE \`nodes\` CHANGE \`type\` \`type\` enum ('stairs', 'elevator', 'stair lift', 'intersection', 'escalator') NULL`);
    }

}
