const { existsSync } = require("node:fs");
const path = require("node:path");
const dotenv = require("dotenv");

const environment = process.env.NODE_ENV || "development";
const environmentFiles = {
  development: ".env.development",
  production: ".env.production",
};
const environmentFile = environmentFiles[environment];

if (!environmentFile) {
  throw new Error(`Unsupported NODE_ENV "${environment}". Use development or production.`);
}

const environmentFilePath = path.resolve(process.cwd(), environmentFile);

if (existsSync(environmentFilePath)) {
  const { error } = dotenv.config({ path: environmentFilePath });
  if (error) {
    throw error;
  }
}

const app = require("./app");
const port = Number(process.env.PORT) || 3001;

app.listen(port, () => {
  console.log(`API disponível em http://localhost:${port}`);
});
