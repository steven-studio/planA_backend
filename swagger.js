// swagger.js
import swaggerJsdoc from "swagger-jsdoc";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "PlanA API Documentation",
      version: "1.0.0",
    },
  },
  apis: [path.join(__dirname, "routes/**/*.js")],
};

const swaggerSpec = swaggerJsdoc(options);

// ⭐ 這行是關鍵：一定要額外 export
export { swaggerSpec };
