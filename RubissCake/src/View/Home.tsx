import Logo from "../assets/logotipo/LOGO_CAKE.png";
import { BsShopWindow } from "react-icons/bs";
export default function Home() {
  return (
    <>
      <section>
        <div>
          <img src={Logo} alt="Logo" />

          <span>
            <h1>RubisS Cake</h1>
            <p>Repostería Artesanal</p>
          </span>
        </div>
        <div>
          <span>
            <BsShopWindow />
            <p>Catálogo</p>
          </span>
          <span>
            <p>Pasteles</p>
          </span>
          <span>
            <p>Cajas y postres</p>
          </span>
          <span>
            <p>Subir pedido</p>
          </span>
          <span>
            <p>Mis pedidos</p>
          </span>
        </div>
      </section>
    </>
  );
}
