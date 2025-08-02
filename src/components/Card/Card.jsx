import styles from "./Card.module.css";
import Titulo from "../Titulo/Titulo.jsx";
import Descripcion from "../Descripcion/Descripcion.jsx";
import Imagen from "../Imagen/Imagen.jsx";

const Card = () => {
  return (
    <div className={styles.card}>
      <Imagen />
      <Titulo />
      <Descripcion />
    </div>
  );
};

export default Card;
