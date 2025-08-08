import React, { useState } from "react";
import { apiClient } from "../api/apiClient";

const FundSubscription = () => {
  const [fondoId, setFondoId] = useState("");
  const [canal, setCanal] = useState("email");
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    try {
      await apiClient.post(`${import.meta.env.VITE_API_URL}/fondos/suscribir`, {
        fondoId: Number(fondoId),
        canalNotificacion: canal,
      });
      setMessage({ type: "success", text: "¡Suscripción exitosa!" });
    } catch {
      setMessage({
        type: "error",
        text: "Error al suscribirse. Intenta nuevamente.",
      });
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-xl mx-auto mt-8">
      <div className="flex items-center mb-6">
        <div className="bg-green-500 rounded-full p-3 mr-4">
          <svg width="32" height="32" fill="white" viewBox="0 0 24 24">
            <path d="M12 5v14m7-7H5" />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Suscribirse a Fondo
          </h2>
          <p className="text-gray-500">
            Ingresa los datos para suscribirte a un fondo de inversión
          </p>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <label className="block mb-2 font-semibold text-gray-700">
          ID del Fondo
        </label>
        <input
          type="number"
          className="w-full mb-4 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
          placeholder="Ej: 12345"
          value={fondoId}
          onChange={(e) => setFondoId(e.target.value)}
          required
        />
        <label className="block mb-2 font-semibold text-gray-700">
          Canal de Notificación
        </label>
        <select
          className="w-full mb-6 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
          value={canal}
          onChange={(e) => setCanal(e.target.value)}
        >
          <option value="email">Email</option>
          <option value="sms">SMS</option>
        </select>
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-gradient-to-r from-green-500 to-green-400 text-white font-bold text-lg flex items-center justify-center gap-2 hover:from-green-600 hover:to-green-500 transition"
        >
          <svg width="22" height="22" fill="white" viewBox="0 0 24 24">
            <path d="M2 21l21-9-21-9v7l15 2-15 2z" />
          </svg>
          Suscribirse al Fondo
        </button>
        {message && (
          <div
            className={`mt-4 text-center font-semibold ${
              message.type === "success" ? "text-green-600" : "text-red-500"
            }`}
          >
            {message.text}
          </div>
        )}
      </form>
    </div>
  );
};

export default FundSubscription;
