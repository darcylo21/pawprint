import {useState, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import './CalendarForm.css';

function CalendarForm(){
    const navigate = useNavigate();
    const [pets, setPets] = useState([]);
    const [formData, setFormData] = useState({
        pet_id: '',
        type: '',
        title: '',
        event_date: '',
        event_time:'',
        notes: ''
    });

    const [error, setError] = useState(null);

    useEffect(() => {
        fetch (`${import.meta.env.VITE_API_URL}/pets`)
            .then ((res) => res.json())
            .then ((data) => setPets(data))
            .catch ((err) => setError(err))
    }, []);

    const handleChange = (e) =>{
        setFormData({...formData, [e.target.name]: e.target.value});
    }

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try{
            const res = await fetch(`${import.meta.env.VITE_API_URL}/calendar/`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(formData)
            })
            if (!res.ok) throw new Error('Failed to add task or event');
            navigate('/calendar');
        }catch(err){
            console.error(err);
            setError('Something went wrong adding the task or event. Please try again.');
        }
    }

   return (
        <div className="add-event-page">
            <div className = "header">
                <h1>Add Event or Task</h1>
                <button id = "cancel-button" type="button" onClick={() => navigate('/calendar')}>Cancel</button>
            </div> 

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSubmit} className="add-event-form">

                <div className="form-group">

                    <div className="field">
                        <label htmlFor="petIdcalendar">Pet</label>
                    
                        <select id = "petIdcalendar"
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
                        <label htmlFor="typeSelect">Type</label>
                        <select id = "typeSelect"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        required
                        >
                            <option value="">Select type</option>
                            <option value="event">Event</option>
                            <option value="task">Task</option>
                        </select>
                    </div>
                </div>
                  
                
                    <label htmlFor="titleCalendar">Title</label>
                   
                    <input
                    id="titleCalendar"
                    type="text"
                    name="title"
                    placeholder="Vet Appointment, Heartworm Medication due, etc."
                    value={formData.title}
                    onChange={handleChange}
                    />
                   

                <div className="form-group"> 
                    <div className="field">
                        <label htmlFor="eventDate">Date</label>
                        <input
                        id="eventDate"
                        type="date"
                        name="event_date"
                        placeholder="Date"
                        value={formData.event_date}
                        onChange={handleChange}
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="time">Time</label>
                        <input
                        id="time"
                        type="time"
                        name="event_time"
                        placeholder="Time"
                        value={formData.event_time}
                        onChange={handleChange}
                        />
                    </div>
                </div>
      

                    <label htmlFor="notesCalendar">Notes</label>
                    
                    <input
                    id="notesCalendar"
                    type="text"
                    name="notes"
                    placeholder="Notes"
                    value={formData.notes}
                    onChange={handleChange}
                    />
             
                
                <button id = "add-event-button" type="submit" >Add event or task</button>
        
            </form>

        </div>
   )

}

export default CalendarForm;