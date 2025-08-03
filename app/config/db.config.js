
//psql 'postgresql://neondb_owner:npg_xMJjn9m8aUsg@ep-hidden-mouse-aecxqe5y-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require'

module.exports = {
  HOST: "ep-hidden-mouse-aecxqe5y-pooler.c-2.us-east-2.aws.neon.tech",
  USER: "neondb_owner",
  PASSWORD: "npg_xMJjn9m8aUsg",
  DB: "neondb",
  dialect: "postgres",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};

