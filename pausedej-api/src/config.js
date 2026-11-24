import "dotenv/config";
const port = Number(process.env.PORT ?? 3002);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("Port Invalide");
}

export const config = Object.freeze({
  port,
  dbPath: process.env.DB_PATH ?? "./data/pausedj.sqlite",
});
