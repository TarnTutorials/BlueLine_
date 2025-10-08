import { MigrationInterface, QueryRunner } from "typeorm";

export class New1725750221591 implements MigrationInterface {
    name = 'New1725750221591'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`stations\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(255) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`planes\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(255) NOT NULL, \`level\` varchar(255) NOT NULL, \`coordinates\` text NOT NULL, \`background\` varchar(255) NOT NULL, \`stationId\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`nodes\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(255) NOT NULL, \`x\` varchar(255) NOT NULL, \`y\` varchar(255) NOT NULL, \`type\` enum ('stairs', 'elevator', 'stair lift', 'intersection', 'escalator') NULL, \`stationId\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`nodes_neighbors_nodes\` (\`nodesId_1\` int NOT NULL, \`nodesId_2\` int NOT NULL, INDEX \`IDX_a8044c3a82294349aab3236c8f\` (\`nodesId_1\`), INDEX \`IDX_1821d2a70c03e437117caf83a8\` (\`nodesId_2\`), PRIMARY KEY (\`nodesId_1\`, \`nodesId_2\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`nodes_plane_planes\` (\`nodesId\` int NOT NULL, \`planesId\` int NOT NULL, INDEX \`IDX_c8918efcfb01946663809d4fc8\` (\`nodesId\`), INDEX \`IDX_b6c579e9753a1c94b715257b77\` (\`planesId\`), PRIMARY KEY (\`nodesId\`, \`planesId\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`planes\` ADD CONSTRAINT \`FK_621ed32bc2ee537a201cb29a91b\` FOREIGN KEY (\`stationId\`) REFERENCES \`stations\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`nodes\` ADD CONSTRAINT \`FK_d358858f07fcd4ab7fa2f0d0260\` FOREIGN KEY (\`stationId\`) REFERENCES \`stations\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`nodes_neighbors_nodes\` ADD CONSTRAINT \`FK_a8044c3a82294349aab3236c8f0\` FOREIGN KEY (\`nodesId_1\`) REFERENCES \`nodes\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`nodes_neighbors_nodes\` ADD CONSTRAINT \`FK_1821d2a70c03e437117caf83a8c\` FOREIGN KEY (\`nodesId_2\`) REFERENCES \`nodes\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`nodes_plane_planes\` ADD CONSTRAINT \`FK_c8918efcfb01946663809d4fc87\` FOREIGN KEY (\`nodesId\`) REFERENCES \`nodes\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`nodes_plane_planes\` ADD CONSTRAINT \`FK_b6c579e9753a1c94b715257b77d\` FOREIGN KEY (\`planesId\`) REFERENCES \`planes\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`nodes_plane_planes\` DROP FOREIGN KEY \`FK_b6c579e9753a1c94b715257b77d\``);
        await queryRunner.query(`ALTER TABLE \`nodes_plane_planes\` DROP FOREIGN KEY \`FK_c8918efcfb01946663809d4fc87\``);
        await queryRunner.query(`ALTER TABLE \`nodes_neighbors_nodes\` DROP FOREIGN KEY \`FK_1821d2a70c03e437117caf83a8c\``);
        await queryRunner.query(`ALTER TABLE \`nodes_neighbors_nodes\` DROP FOREIGN KEY \`FK_a8044c3a82294349aab3236c8f0\``);
        await queryRunner.query(`ALTER TABLE \`nodes\` DROP FOREIGN KEY \`FK_d358858f07fcd4ab7fa2f0d0260\``);
        await queryRunner.query(`ALTER TABLE \`planes\` DROP FOREIGN KEY \`FK_621ed32bc2ee537a201cb29a91b\``);
        await queryRunner.query(`DROP INDEX \`IDX_b6c579e9753a1c94b715257b77\` ON \`nodes_plane_planes\``);
        await queryRunner.query(`DROP INDEX \`IDX_c8918efcfb01946663809d4fc8\` ON \`nodes_plane_planes\``);
        await queryRunner.query(`DROP TABLE \`nodes_plane_planes\``);
        await queryRunner.query(`DROP INDEX \`IDX_1821d2a70c03e437117caf83a8\` ON \`nodes_neighbors_nodes\``);
        await queryRunner.query(`DROP INDEX \`IDX_a8044c3a82294349aab3236c8f\` ON \`nodes_neighbors_nodes\``);
        await queryRunner.query(`DROP TABLE \`nodes_neighbors_nodes\``);
        await queryRunner.query(`DROP TABLE \`nodes\``);
        await queryRunner.query(`DROP TABLE \`planes\``);
        await queryRunner.query(`DROP TABLE \`stations\``);
    }

}
