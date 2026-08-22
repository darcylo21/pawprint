import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './HealthForm.css';
import icon from '../assets/health/health-record-icon.PNG';

function HealthForm() {
    const navigate = useNavigate();
    const { id } = useParams(); 
    const isEditMode = Boolean(id);

    const [pets, setPets] = useState([]);
    const [formData, setFormData] = useState({
        pet_id: '',
        type: '',
        title: '',
        date_administered: '',
        due_date: '',
        notes: ''
    });

    const [error, setError] = useState(null);

    // fetch pets list once component loads 
    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/pets`)
            .then((res) => res.json())
            .then((data) => setPets(data))
            .catch((err) => setError(err));
    }, []);

    // if editing fetch the existing record and pre-fill the form
    useEffect(() => {
        if (!isEditMode) return;

        fetch(`${import.meta.env.VITE_API_URL}/health/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setFormData({
                    pet_id: data.pet_id || '',
                    type: data.type || '',
                    title: data.title || '',
                    date_administered: data.date_administered
                        ? data.date_administered.slice(0, 10)
                        : '',
                    due_date: data.due_date ? data.due_date.slice(0, 10) : '',
                    notes: data.notes || ''
                });
            })
            .catch((err) => {
                console.error(err);
                setError('Failed to load health record.');
            });
    }, [id, isEditMode]);

    // handles changes in form inputs
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // handles form submission for both adding and editing a health record
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const url = isEditMode
                ? `${import.meta.env.VITE_API_URL}/health/${id}`
                : `${import.meta.env.VITE_API_URL}/health`;
            const method = isEditMode ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (!res.ok) throw new Error('Failed to save health record');
            navigate('/health-records');
        } catch (err) {
            console.error(err);
            setError('Something went wrong saving the health record. Please try again.');
        }
    };

   return (
        <div className="add-health-record-page">
            <div className = "header">
                <h1>{isEditMode ? 'Edit Health Record' : 'Add Health Record'}</h1>
                <button id = "cancel-button" type="button" onClick={() => navigate('/health-records')}>Cancel</button>
            </div>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSubmit} className="add-health-rec-form">
                <img id="health-rec-icon" src={icon} alt="Health Icon"></img>

                <label htmlFor="petIdhealth">Pet</label>
                    
                    <select id = "petIdhealth"
                    name="pet_id"
                    value={formData.pet_id}
                    onChange={handleChange}
                    required
                    >
                        <option value="">Select a Pet</option>
                            {pets.map((pet) => (
                                <option key={pet.pet_id} value={pet.pet_id}>
                                    {pet.name}
                                </option>
                            ))}
                        </select>
                    
                    
                
                    <label htmlFor="type">Type</label>
                    <input
                    id="type"
                    type="text"
                    name="type"
                    placeholder="vaccine, meds, etc."
                    value={formData.type}
                    onChange={handleChange}
                    required
                    />
                  
                

             
                    <label htmlFor="title">Title</label>
                   
                    <input
                    id="title"
                    type="text"
                    name="title"
                    placeholder="Rabies Vaccine, Heartworm Medication, etc."
                    value={formData.title}
                    onChange={handleChange}
                    />
                   
                    <label htmlFor="dateAdministered">Date Administered</label>
                    <input
                    id="dateAdministered"
                    type="date"
                    name="date_administered"
                    placeholder="Date Administered"
                    value={formData.date_administered}
                    onChange={handleChange}
                    />
            
           
                    <label htmlFor="dueDate">Due Date</label>
                   
                    <input
                    id="dueDate"
                    type="date"
                    name="due_date"
                    placeholder="Due Date"
                    value={formData.due_date}
                    onChange={handleChange}
                    />
      

                    <label htmlFor="notesHealth">Notes</label>
                    
                    <input
                    id="notesHealth"
                    type="text"
                    name="notes"
                    placeholder="Notes"
                    value={formData.notes}
                    onChange={handleChange}
                    />
             
                
                <button id="add-rec-button" type="submit">
                    {isEditMode ? 'Update Health Log' : 'Add Health Log'}
                </button>
        
            </form>

        </div>
   )

}

export default HealthForm;