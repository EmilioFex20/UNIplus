import { connectToDatabase } from "@/lib/db";
import User from "@/models/user";
import jwt from "jsonwebtoken";

// Solo se pueden modificar los campos de progreso, nunca email, password, etc.
const PROGRESS_FIELDS = [
  "economiaState",
  "finanzasState",
  "creatividadState",
  "saludState",
  "desarrolloState",
  "tecnologiaState",
];

export default async function handler(req, res) {
  if (req.method !== "PUT") return res.status(405).json({ message: "Método no permitido" });

  try {
    await connectToDatabase();

    const token = req.cookies.authToken;
    if (!token) return res.status(401).json({ message: "No autenticado" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);

    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    const { moduleKey, moduleUrl } = req.body;
    if (!moduleKey || !moduleUrl) {
      return res.status(400).json({ message: "Faltan datos requeridos" });
    }
    if (!PROGRESS_FIELDS.includes(moduleKey)) {
      return res.status(400).json({ message: "Módulo no válido" });
    }
    user[moduleKey] = moduleUrl;
    await user.save();

    res.status(200).json({ message: "Progreso actualizado" });
  } catch (error) {
    console.error("Error al actualizar el progreso del módulo:", error);
    res.status(500).json({ message: "Error del servidor" });
  }
}
