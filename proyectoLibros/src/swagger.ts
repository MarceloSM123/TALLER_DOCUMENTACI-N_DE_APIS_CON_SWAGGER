import swaggerJSDoc from "swagger-jsdoc";
import  SwaggerUi from "swagger-ui-express";
import { type Application } from "express";

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Api de Libros",
            version: "1.0.0",
            description: "Documentacion de la API REST para gestion de Libros"
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            }
        }
    },
     apis:["./src/routes/*.ts"]  // ← Corregido
};

const swaggerSpec=swaggerJSDoc(options)

export const swaggerDocs = (app: Application, port: number) => {
    app.use("/api-docs", SwaggerUi.serve, SwaggerUi.setup(swaggerSpec));
    console.log(`Documentacion disponible en http://localhost:${port}/api-docs`);
}; 