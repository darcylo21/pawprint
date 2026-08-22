import './DailyLogCard.css';
import trashIconDaily from '../assets/icons/trash-icon-white.PNG';
import editIconDaily from '../assets/icons/edit-icon-white.PNG';

function DailyLogCard ({log, onDelete, onEdit}) {
    return (
        <li className="daily-log-card">
            <div className="daily-card-header">
                <h3>{log.pet_name}</h3>
                <div className="icon-container">
                    {/*trash and edit icons with onClick handlers for delete and edit actions*/}
                    <img 
                        id="trash-icon-daily" 
                        src={trashIconDaily} 
                        alt="trash" 
                        onClick={() => onDelete(log.daily_id)}
                        style={{ cursor: 'pointer' }}
                    />

                    <img 
                        id="edit-icon-daily" 
                        src={editIconDaily} 
                        alt="edit" 
                        onClick={() => onEdit(log)}
                        style={{ cursor: 'pointer' }}
                    />
                </div>
            </div>
            {/* displays log details */}
            <p>Date: {log.log_date}</p>
            <p>Weight: {log.weight}</p>
            <p>Diet: {log.diet}</p>
            <p>Restroom Break: {log.restroom_break}</p>
            <p>Mood: {log.mood}</p>
            <p>Notes: {log.notes}</p>
        </li>
    );
} 

export default DailyLogCard;