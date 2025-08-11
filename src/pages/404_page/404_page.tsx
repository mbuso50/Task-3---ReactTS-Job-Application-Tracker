import { useNavigate } from 'react-router-dom';
import './4040_page.css';
import Navbar from '../../components/navbar/navbar';
import Footer from '../../components/footer/footer';

function NotFound() {
    const navigate = useNavigate();

    return (
        <>
            <Navbar />
            <div className="not-found-container">
                <div className="not-found-content">
                    <h1 className="not-found-title">404</h1>
                    <h2 className="not-found-subtitle">Page Not Found</h2>
                    <p className="not-found-message">
                        Oops! The page you're looking for doesn't exist or has been moved.
                    </p>

                    <div className="not-found-actions">
                        <button
                            className="not-found-button primary"
                            onClick={() => navigate(-1)} // Go back to previous page
                        >
                            Go Back
                        </button>
                        <button
                            className="not-found-button secondary"
                            onClick={() => navigate('/')} // Go to home page
                        >
                            Return Home
                        </button>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default NotFound;