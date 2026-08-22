import {Link} from 'react-router-dom';
import {useState, useEffect} from 'react';
import DailyLogList from '../components/DailyLogList';
import './DailyLog.css';


function DailyLog(){
    const [selectedPetId, setSelectedPetId] = useState('all');
    const [viewMode, setViewMode] = useState('all');
    const [pets, setPets] = useState([]);
   
        // fetches pets from backend once the component loads
        useEffect(() => {
        fetch (`${import.meta.env.VITE_API_URL}/pets`)
            .then ((res) => res.json())
            .then ((data) => setPets(data))
            .catch ((err) => setError(err))
        }, []);


    return (
        <div className="daily-log">
            <div className="header">
                <h1>Daily Log</h1>
                <Link to="/daily-log-form" className="add-daily-log-link">+ Add Log</Link>
            </div>

            {/* filter section for selecting pet and view mode */}
            <div className = "filter">
                <select
                    id="pet-select"
                    value={selectedPetId}
                    onChange={(e) => setSelectedPetId(e.target.value)}
                >
                    <option value="all">Select a pet</option>
                    {pets.map((pet) => (
                    <option key={pet.pet_id} value={pet.pet_id}>
                        {pet.name}
                    </option>
                    ))}
                </select>

                {/* allows user to choose to view all logs or just the past week */}
                {selectedPetId && (
                    <div className="view-toggle">
                    <button
                        className={viewMode === 'all' ? 'active' : ''}
                        onClick={() => setViewMode('all')}
                    >
                        All Logs
                    </button>
                    

                    <button
                        className={viewMode === 'week' ? 'active' : ''}
                        onClick={() => setViewMode('week')}
                    >
                        Past Week
                    </button>
                    </div>
                )}
            </div>
            {/* display the daily log list based on the selected pet and view mode */}
            <DailyLogList petId={selectedPetId} viewMode={viewMode} />
            
        </div>
    )
}

export default DailyLog;