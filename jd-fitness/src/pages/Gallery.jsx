import '../styles/Gallery.css';
import BackButton from '../components/BackButton';

const images = [
  'https://res.cloudinary.com/dh1qqyx0e/image/upload/v1780237742/trainers_bptvaz.png',
  'https://res.cloudinary.com/dh1qqyx0e/image/upload/v1780237738/gym2_oaitha.png',
  'https://res.cloudinary.com/dh1qqyx0e/image/upload/v1780237737/gym1_wblqry.png',
  'https://res.cloudinary.com/dh1qqyx0e/image/upload/v1780237737/gym3_suov13.png',
];

function Gallery() {
  return (
    <div className="gallery">

      {/* Background Effects */}
      <div className="noise"></div>
      <div className="glow glow--red"></div>
      <div className="glow glow--dim"></div>

      <BackButton />

      {/* Header */}
      <div className="gallery__header">

        <span className="gallery__tag">
          JD FITNESS GALLERY
        </span>

        <h1 className="gallery__title">
          Strength In Every Frame
        </h1>

        <p className="gallery__sub">
          Explore our premium training environment,
          expert coaching, and transformation journey.
        </p>

      </div>

      {/* Gallery Grid */}
      <div className="gallery__grid">

        {images.map((image, index) => (
          <div className="gallery__card" key={index}>

            <img
              src={image}
              alt="gym"
              className="gallery__image"
            />

          </div>
        ))}

      </div>

    </div>
  );
}

export default Gallery;