import styles from './Images.module.css';
import images from './ImagesData';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'react-feather';

export default function ImageDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const image_id = parseInt(id);
  const imag = images.find((img) => img.id === image_id);

  function handlePre() {
    const prevId = image_id > 1 ? image_id - 1 : images[images.length - 1].id;
    navigate(`/image/${prevId}`);
  }

  function handleNext() {
    const nextId = image_id < images.length ? image_id + 1 : images[0].id;
    navigate(`/image/${nextId}`);
  }

  if (!imag) {
    return <div>Image not found</div>;
  }

  return (
    <div className={styles.details}>

      <div>
        <div className={styles.back}>
          <a href="/">←</a>
          <small>{imag.category}</small>
        </div>
        <img src={imag.image} alt={imag.category} />
      </div>
      <div className={styles.butn}>
        <button onClick={handlePre}><ChevronLeft /></button>
        <button onClick={handleNext}><ChevronRight /></button>
      </div>
    </div>
  );
}
