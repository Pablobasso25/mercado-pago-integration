import {
  BrowserRouter,
  Routes,
  Route,
  useSearchParams,
} from "react-router-dom";

function Store() {
  // 2. Función para pedirle el ID de preferencia a nuestro Backend
  const createPreference = async () => {
    try {
      const response = await fetch("http://localhost:8080/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: "Zapatillas Deportivas",
          quantity: 1,
          price: 100,
        }),
      });

      const data = await response.json();
      // En lugar de devolver el ID, devolvemos el link de pago que nos pasó el backend
      return data.init_point;
    } catch (error) {
      console.error("Error al crear la preferencia:", error);
    }
  };

  // 3. Función que se ejecuta al hacer clic en el botón "Pagar"
  const handleBuy = async () => {
    const url = await createPreference();
    if (url) {
      // Magia pura: Redirigimos al usuario a la página de Mercado Pago
      window.location.href = url;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white max-w-sm w-full rounded-3xl shadow-2xl overflow-hidden">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
            alt="Zapatillas"
            className="w-full h-64 object-cover"
          />
          <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            Envío Gratis
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-2xl font-black text-gray-800 mb-1">
            Zapatillas Nike
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Comodidad y estilo para correr todos los días. Edición especial.
          </p>

          <div className="flex items-center justify-between mb-6">
            <span className="text-3xl font-black text-gray-900">$15.000</span>
            <span className="text-sm font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">
              ARS
            </span>
          </div>

          <button
            onClick={handleBuy}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95"
          >
            Pagar Ahora
          </button>
        </div>
      </div>
    </div>
  );
}

function Success() {
  // Usamos el hook de React Router para leer la URL
  const [searchParams] = useSearchParams();
  const paymentId = searchParams.get("payment_id"); // Extraemos el ID del pago

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 p-4">
      <h1 className="text-5xl font-black text-green-600 mb-4">
        ¡Pago Exitoso!
      </h1>
      {/* Si existe un ID de pago, lo mostramos en pantalla */}
      {paymentId && (
        <p className="text-gray-800 font-bold mb-2">ID de pago: {paymentId}</p>
      )}
      <p className="text-gray-600 mb-8 text-lg">
        Tu compra se ha procesado correctamente.
      </p>
      <a
        href="/"
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-colors"
      >
        Volver a la tienda
      </a>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta principal: Muestra la tienda */}
        <Route path="/" element={<Store />} />
        {/* Rutas de respuesta de Mercado Pago */}
        <Route path="/success" element={<Success />} />
        <Route
          path="/failure"
          element={
            <h1 className="text-center mt-20 text-3xl font-bold text-red-600">
              Pago Fallido
            </h1>
          }
        />
        <Route
          path="/pending"
          element={
            <h1 className="text-center mt-20 text-3xl font-bold text-yellow-600">
              Pago Pendiente
            </h1>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
