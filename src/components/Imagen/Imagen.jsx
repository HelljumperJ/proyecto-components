import styles from "./Imagen.module.css";

const Imagen = () => {
  return (
    <div className={styles.imagenContainer}>
      <img
        src="https://res.cloudinary.com/dfew0v3ta/image/upload/cld-sample"
        alt="Imagen"
        className={styles.imagen}
      />
    </div>
  );
};

export default Imagen;
