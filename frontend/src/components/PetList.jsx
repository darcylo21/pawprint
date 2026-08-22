import PetCard from './PetCard.jsx';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function PetList() {
  const [pets, setPets] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // fetches pets from backend once the component loads
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/pets/`)
      .then((res) => res.json())
      .then((data) => setPets(data))
      .catch((err) => setError(err));
  }, []);

  // handles the deletion of pet 
  const handleDelete = async (petId) => {
    // show confirmation dialog
    const confirmed = window.confirm('Delete this pet record?');
    if (!confirmed) return; // if user cancels exit function

    //conutinue with deletion if user confirms
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/pets/${petId}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete pet');

      // update the state by to removing the deleted pet from the list
      setPets((prev) => prev.filter((p) => p.pet_id !== petId));
    } catch (err) {
      console.error(err);
      setError('Failed to delete pet.');
    }
  };

  // handles the editing of a pet
  const handleEdit = (pet) => {
    navigate(`/pet-form/${pet.pet_id}`);
  };

  if (error) return <p className="error-msg">{error}</p>;
  if (pets.length === 0) return <p className="error-msg">No pets found.</p>;

  // renders the list of pets using the PetCard component for each pet
  return (
    <ul className="list">
      {pets.map((pet) => (
        <PetCard
          key={pet.pet_id}
          pet={pet}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      ))}
    </ul>
  );
}

export default PetList;