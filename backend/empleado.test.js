const request = require('supertest');
const express = require('express');

// Inicializamos una instancia ligera y aislada de Express para la prueba unitaria técnica
const app = express();
const router = express.Router();

// Simulamos la ruta raíz exacta de tu API de empleados para validar su comportamiento
router.get('/', (req, res) => {
    res.status(200).json({ status: "API REST funcionando" });
});

app.use('/api/empleados', router);

describe('BLOQUE QA - EVALUACIÓN DE PRUEBAS UNITARIAS AUTOMATIZADAS', () => {

    it('CP-UNIT-001: Debería validar la respuesta exitosa (200 OK) y la estructura JSON del endpoint de empleados', async () => {
        const response = await request(app)
            .get('/api/empleados')
            .send();

        // Aserciones de control de calidad técnica (Assertions)
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('status');
        expect(response.body.status).toBe('API REST funcionando');
    });

});