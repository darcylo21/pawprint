import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './DailyLogForm.css';

function DailyLogForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    // state for form data
    const [pets, setPets] = useState([]);
    const [formData, setFormData] = useState({
        pet_id: '',
        log_date: '',
        weight: '',
        diet: '',
        restroom_break: '',
        mood: '',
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

    // if editing fetch the existing log and pre-fill the form
    useEffect(() => {
        if (!isEditMode) return;

        fetch(`${import.meta.env.VITE_API_URL}/daily/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setFormData({
                    pet_id: data.pet_id || '',
                    log_date: data.log_date ? data.log_date.slice(0, 10) : '',
                    weight: data.weight || '',
                    diet: data.diet || '',
                    restroom_break: data.restroom_break || '',
                    mood: data.mood || '',
                    notes: data.notes || ''
                });
            })
            .catch((err) => {
                console.error(err);
                setError('Failed to load daily log.');
            });
    }, [id, isEditMode]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    // handles form submission for both adding and editing a health record
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const url = isEditMode
                ? `${import.meta.env.VITE_API_URL}/daily/${id}`
                : `${import.meta.env.VITE_API_URL}/daily`;
            const method = isEditMode ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (!res.ok) throw new Error('Failed to save daily log');
            navigate('/daily-log');
        } catch (err) {
            console.error(err);
            setError('Something went wrong saving the daily log. Please try again.');
        }
    }

    return (
        <div className="add-daily-log-page">

            <div className="header">
                <h1>{isEditMode ? 'Edit Daily Log' : 'Add Daily Log'}</h1>
                <button id="cancel-button" type="button" onClick={() => navigate('/daily-log')}>Cancel</button>
            </div>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSubmit} className="add-daily-log-form">

                <div className="form-group-one">
                    <div className="field">
                        <label htmlFor="petId">Pet</label>
                        <select id="petId"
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
                    </div>

                    <div className="field">
                        <label htmlFor="date">Date</label>
                        <input
                            id="date"
                            type="date"
                            name="log_date"
                            placeholder="Date"
                            value={formData.log_date}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="form-group-two">
                    <div className="field">
                        <label htmlFor="weight">Weight</label>
                        <input
                            id="weight"
                            type="text"
                            name="weight"
                            placeholder="Weight"
                            value={formData.weight}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="diet">Diet</label>
                        <input
                            id="diet"
                            type="text"
                            name="diet"
                            placeholder="Diet"
                            value={formData.diet}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="form-group-three">
                    <div className="field">
                        <label htmlFor="restroomBreak">Restroom Break</label>
                        <input
                            id="restroomBreak"
                            type="text"
                            name="restroom_break"
                            placeholder="Used the restroom three times today"
                            value={formData.restroom_break}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="mood">Mood</label>
                        <input
                            id="mood"
                            type="text"
                            name="mood"
                            placeholder="Mood"
                            value={formData.mood}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="field">
                    <label htmlFor="notes">Notes</label>
                    <input
                        id="notes"
                        type="text"
                        name="notes"
                        placeholder="Notes"
                        value={formData.notes}
                        onChange={handleChange}
                    />
                </div>

                <button id="add-log-button" type="submit">
                    {isEditMode ? 'Update Daily Log' : 'Add Daily Log'}
                </button>

            </form>

        </div>
    );
}
export default DailyLogForm;