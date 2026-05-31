import { useNavigate } from 'react-router-dom';
import '../styles/BackButton.css';

function BackButton() {

  const navigate = useNavigate();

  return (
    <button
      className="back-btn"
      onClick={() => navigate('/')}
    >
      ← Back Home
    </button>
  );
}

export default BackButton;