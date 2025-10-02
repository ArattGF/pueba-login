import { MigrationInterface, QueryRunner } from "typeorm";

export class SeedNewUser1759370615195 implements MigrationInterface {


    public async up(queryRunner: QueryRunner): Promise<void> {
         await queryRunner.query(`
INSERT INTO users (username, email, password) 
VALUES ('admin', 'admin@mail.com', '$2b$10$PbqpQFgLnTtESCbEAotY6eN39jtKU5IPWrRxVt70AzMLhDIvnt7/q');

        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
await queryRunner.query(`
    DELETE FROM \`users\`
    WHERE email = 'admin@mail.com';
`);
    }
}
