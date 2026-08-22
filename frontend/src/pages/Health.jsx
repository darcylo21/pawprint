import {Link} from 'react-router-dom';
import {useState, useEffect} from 'react';
import HealthList from '../components/HealthList';
import './Health.css';

function Health(){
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
        <div className="health-records">
            <div className="header">
                <h1>Health Records</h1>
                <Link to="/health-form" className="add-record-link">+ Add Record</Link>
            </div>

            {/* filter section for selecting pet and view mode */}
            <div className = "filter-health">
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

                {/* allows user to choose to view all records or just the ones that are due */}
                {selectedPetId && (
                    <div className="view-toggle-health">
                    <button
                        className={viewMode === 'all' ? 'active' : ''}
                        onClick={() => setViewMode('all')}
                    >
                        All Records
                    </button>
                    <button
                        className={viewMode === 'due' ? 'active' : ''}
                        onClick={() => setViewMode('due')}
                    >
                        Due
                    </button>
                    </div>
                )}
            </div>

            {/* display the health records list based on the selected pet and view mode */}
            <HealthList  petId={selectedPetId} viewMode={viewMode} />
            
        </div>
    )
}


export default Health;