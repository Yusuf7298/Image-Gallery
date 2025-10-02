import images from "./ImagesData"
import styles from './Images.module.css'
import {useNavigate } from "react-router-dom"

export default function Images() {
    const navigate = useNavigate();
    function handleViews(id) {
        navigate(`/image/${id}`);
    }
      return (
        <div className={styles.container}>
            <h1>Gallery</h1>
            <div className={styles.images}>
                {images.map((imag) => (
                    <div key={imag.id} className={styles.card}>
                        <button onClick={() => {handleViews(imag.id)}} className={styles.buttons}><img src={imag.image} alt={imag.id} /></button>
                        <h3>{imag.category}</h3>

                    </div>
                ))}
            </div>
        </div>
      )
}
