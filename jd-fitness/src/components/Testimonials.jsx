import { useEffect, useState } from 'react';

import {
  collection,
  addDoc,
  getDocs,
  orderBy,
  query,
} from 'firebase/firestore';

import { db } from '../firebase';

import '../styles/Testimonials.css';

function Testimonials() {

  const [reviews, setReviews] = useState([]);

  const [name, setName] = useState('');

  const [review, setReview] = useState('');

  // Fetch Reviews

  const fetchReviews = async () => {

    const q = query(
      collection(db, 'testimonials'),
      orderBy('createdAt', 'desc')
    );

    const snapshot = await getDocs(q);

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setReviews(data);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Submit Review

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!name || !review) return;

    await addDoc(collection(db, 'testimonials'), {
      name,
      review,
      createdAt: Date.now(),
    });

    setName('');
    setReview('');

    fetchReviews();
  };

  return (
    <section className="testimonials">

      {/* Reviews Grid */}

      <div className="testimonials__grid">

        {reviews.map((item) => (

          <div
            className="testimonial__card"
            key={item.id}
          >

            <div className="testimonial__stars">
              ★★★★★
            </div>

            <p className="testimonial__review">
              “{item.review}”
            </p>

            <h3 className="testimonial__name">
              — {item.name}
            </h3>

          </div>

        ))}

      </div>

      {/* Heading */}

      <div className="testimonials__header">

        <span className="testimonials__tag">
          TESTIMONIALS
        </span>

        <h1 className="testimonials__title">
          What Our Members Say
        </h1>

      </div>

      {/* Form */}

      <form
        className="testimonial__form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Write your review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />

        <button type="submit">
          Submit Review
        </button>

      </form>

    </section>
  );
}

export default Testimonials;