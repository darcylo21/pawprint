import './PetCard.css';
import trashIconPet from '../assets/icons/trash-icon-white.PNG';
import editIconPet from '../assets/icons/edit-icon-white.PNG';
function PetCard({ pet, onDelete, onEdit }) {
    return(
        <li className="pet-card">
            <div className="pet-card-header">
                <h3>{pet.name}</h3>
                <div className="icon-container-pet">
                    {/* trash and edit icons with onClick handlers for delete and edit actions */}
                    <img
                        id="trash-icon-pet"
                        src={trashIconPet}
                        alt="trash"
                        onClick={() => onDelete(pet.pet_id)}
                        style={{ cursor: 'pointer' }}
                    />
                    <img
                        id="edit-icon-pet"
                        src={editIconPet}
                        alt="edit"
                        onClick={() => onEdit(pet)}
                        style={{ cursor: 'pointer' }}
                    />
                </div>
            </div>

            {/* displays pet details */}
            <p>Species: {pet.species}</p>
            <p>Breed: {pet.breed}</p>
            <p>Size: {pet.size}</p>
            <p>Birth Date: {pet.birthday}</p>
        </li>
    )
}

export default PetCard;