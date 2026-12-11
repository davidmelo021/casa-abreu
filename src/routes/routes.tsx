import { Routes, Route } from "react-router-dom";
import Home from "../pages/home";
import Login from "../pages/login";
import Products from "../pages/products";
import Perfil from "../pages/perfil";
import Cadastro from "../pages/cadastro";
import Confirmacao from "../pages/confirmacao";
import Checkout from "../pages/checkout";
import Configuracao from "../pages/configuracao";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} /> 
      <Route path="/login" element={<Login />} />
      <Route path="/products" element={<Products />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/confirmacao" element={<Confirmacao />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/configuracao" element={<Configuracao />} />
    </Routes>
  );
}

