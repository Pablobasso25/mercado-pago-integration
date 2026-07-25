import express from "express";
import cors from "cors";
import morgan from "morgan";
import { MercadoPagoConfig, Preference } from "mercadopago";
import dotenv from "dotenv";
import paymentRoutes from "./src/routes/payment.routes.js";

dotenv.config();

const app = express();
app.use(morgan("dev"));
const port = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());
app.use(paymentRoutes);

/* // 1. Inicializamos Mercado Pago con nuestro Access Token oculto
const client = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN,
});

// 2. Creamos la ruta (endpoint) para crear la preferencia
app.post("/create_preference", async (req, res) => {
  try {
    const body = {
      items: [
        {
          title: req.body.title,
          quantity: Number(req.body.quantity),
          unit_price: Number(req.body.price),
          currency_id: "ARS",
        },
      ],
      back_urls: {
        success: "http://localhost:5173/success",
        failure: "http://localhost:5173/failure",
        pending: "http://localhost:5173/pending",
      },
      // auto_return: "approved", // Lo comentamos temporalmente por seguridad de Mercado Pago
    };

    const preference = new Preference(client);
    const result = await preference.create({ body });

    // Le devolvemos al frontend el ID de la preferencia
    res.json({ id: result.id });
  } catch (error) {
    console.error("Error al crear la preferencia:", error);
    res.status(500).json({ error: "Error al crear la preferencia de pago" });
  }
}); */

app.listen(port, () => {
  console.log(`Servidor Backend corriendo en el puerto ${port}`);
});
