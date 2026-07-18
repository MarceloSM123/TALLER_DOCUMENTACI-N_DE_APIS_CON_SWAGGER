
import { Router } from "express";
import multer from "multer";
import {obtenerLibros, registrarLibro, obtenerFotoLibro,EliminarLibro,actualizarLibro} from "../controllers/item.controller.js"
import { login } from "../controllers/auth.controllers.js";
import { validarAuth } from "../middlewares/auth.middleware.js";

const router=Router();
const upload=multer({storage: multer.memoryStorage()});

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login exitoso, retorna token JWT
 *       401:
 *         description: Credenciales incorrectas
 */
router.post("/login",login)
/**
 * @swagger
 * /auth/libros:
 *   get:
 *     summary: Obtener todos los libros
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de libros obtenida exitosamente
 *       401:
 *         description: No autorizado
 */
router.get("/libros",validarAuth,obtenerLibros)
/**
 * @swagger
 * /auth/libros/registrar:
 *   post:
 *     summary: Registrar un nuevo libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               autor:
 *                 type: string
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Libro registrado exitosamente
 *       400:
 *         description: No se seleccionó una foto
 *       401:
 *         description: No autorizado
 */
router.post("/libros/registrar",validarAuth,upload.single("file"),registrarLibro)
/**
 * @swagger
 * /auth/libros/{id}/foto:
 *   get:
 *     summary: Obtener la foto de un libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro
 *     responses:
 *       200:
 *         description: Foto del libro
 *         content:
 *           image/*:
 *             schema:
 *               type: string
 *               format: binary
 *       404:
 *         description: Libro no encontrado
 *       401:
 *         description: No autorizado
 */
router.get("/libros/:id/foto",validarAuth,obtenerFotoLibro)
/**
 * @swagger
 * /auth/libros/{id}:
 *   delete:
 *     summary: Eliminar un libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro a eliminar
 *     responses:
 *       200:
 *         description: Libro eliminado exitosamente
 *       404:
 *         description: Libro no encontrado
 *       401:
 *         description: No autorizado
 */
router.delete("/libros/:id",validarAuth,EliminarLibro)
/**
 * @swagger
 * /auth/libros/{id}:
 *   put:
 *     summary: Actualizar un libro existente
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               autor:
 *                 type: string
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Libro actualizado exitosamente
 *       404:
 *         description: Libro no encontrado
 *       401:
 *         description: No autorizado
 */
router.put("/libros/:id",validarAuth,upload.single("file"),actualizarLibro)

export default router;


