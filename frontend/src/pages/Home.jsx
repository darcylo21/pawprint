import { Link } from 'react-router-dom';
import { useState } from 'react';
import PetList from '../components/PetList.jsx';
import './Home.css';

function Home() {
    const [showModal, setShowModal] = useState(false);

    return (
    <div className="home">
      <div className= "header">
        <h1>PawPrint</h1>
        <Link to="/pet-form" className="add-pet-link">+ Add Pet</Link>
      </div>

    
      <div className = "home-background">
          <h2>click me :3</h2>
          {/* Add the welcome-container div with an onClick handler to show  modal */}
          <div className="welcome-container"
            onClick={() => setShowModal(true)}
            style={{ cursor: 'pointer' }}
          ></div>

          {/* Renders the modal based on the showModal state*/}
          {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ✕
              </button>
              <h2>Welcome to PawPrint!</h2>

              <p className="home-description">Home Page: Add your pets and manage their information!</p>

              <p className="daily-description">Daily Log: Track and log your pets' daily activities</p>

              <p className="calendar-description">Calendar: View and manage your pets' upcoming events and tasks.</p>

              <p className="health-description">Health Records: Keep track of your pets' medical history and treatments.</p>
            </div>
          </div>
        )}
      </div>
      
      {/*diplays users pets*/} 
      <div className = "pets">
        <h2>Your Pets :3</h2>
        <PetList />
      </div>
    </div>
    );
}

export default Home;