import './HealthCard.css';
import trashIconHealth from '../assets/icons/trash-icon-red.PNG';
import editIconHealth from '../assets/icons/edit-icon-red.PNG';
function HealthCard({ record, onDelete, onEdit }) {
    return(
        <li className="health-card">
            <div className="health-card-header">
                <h3>{record.pet_name}</h3>
                <div className="icon-container-health">
                    {/*trash and edit icons with onClick handlers for delete and edit actions*/}
                    <img
                        id="trash-icon-health"
                        src={trashIconHealth}
                        alt="trash"
                        onClick={() => onDelete(record.record_id)}
                        style={{ cursor: 'pointer' }}
                    />
                    <img
                        id="edit-icon-health"
                        src={editIconHealth}
                        alt="edit"
                        onClick={() => onEdit(record)}
                        style={{ cursor: 'pointer' }}
                    />
                </div>
            </div>
            {/* displays health record details */}
            <p>Type: {record.type}</p>
            <p>Title: {record.title}</p>
            <p>Date Administered: {record.date_administered}</p>
            <p>Due Date: {record.due_date}</p>
            <p>Notes: {record.notes}</p>
        </li>
    )
}

export default HealthCard;