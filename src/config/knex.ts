import knex from 'knex';

export const db = knex({
  client: "mysql2",
  connection: {
    host: "localhost",
    port: 3306,
    user: "lobato",
    password: "1234",
    database: "product_tec",
  },
});
