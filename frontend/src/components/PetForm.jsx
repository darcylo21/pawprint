import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import './PetForm.css';

function PetForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  // state for form data
  const [formData, setFormData] = useState({
    name: '',
    species: '',
    breed: '',
    size: '',
    birthday: ''
  });

  const [error, setError] = useState(null);

  // if editing fetch the existing pet and pre-fill the form
  useEffect(() => {
    if (!isEditMode) return;

    fetch(`${import.meta.env.VITE_API_URL}/pets/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setFormData({
          name: data.name || '',
          species: data.species || '',
          breed: data.breed || '',
          size: data.size || '',
          birthday: data.birthday ? data.birthday.slice(0, 10) : ''
        });
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to load pet.');
      });
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handles form submission for both adding and editing a pet
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = isEditMode
        ? `${import.meta.env.VITE_API_URL}/pets/${id}`
        : `${import.meta.env.VITE_API_URL}/pets`;
      const method = isEditMode ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!res.ok) throw new Error('Failed to save pet');
      navigate('/');
    } catch (err) {
      console.error(err);
      setError('Something went wrong saving the pet. Please try again.');
    }
  };

  return (
    <div className="add-pet-page">
      <div className="header">
        <h1>{isEditMode ? 'Edit Pet' : 'Add a Pet'}</h1>
        <button id="cancel-button" type="button" onClick={() => navigate('/')}>
          Cancel
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      <form className="add-pet-form" onSubmit={handleSubmit}>

        <label htmlFor="dogName">Name</label>
        <input
          id="dogName"
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="dogSpecies">Species</label>
        <input
          id="dogSpecies"
          type="text"
          name="species"
          placeholder="Species (Dog, Cat...)"
          value={formData.species}
          onChange={handleChange}
        />

        <label htmlFor="dogBreed">Breed</label>
        <input
          id="dogBreed"
          type="text"
          name="breed"
          placeholder="Breed"
          value={formData.breed}
          onChange={handleChange}
        />

        <label htmlFor="dogSize">Size</label>
        <input
          id="dogSize"
          type="text"
          name="size"
          placeholder="Size (Small, Medium, Large)"
          value={formData.size}
          onChange={handleChange}
        />

        <label htmlFor="dogBirthday">Birthday</label>
        <input
          id="dogBirthday"
          type="date"
          name="birthday"
          value={formData.birthday}
          onChange={handleChange}
        />

        <button id="add-pet-button" type="submit">
          {isEditMode ? 'Update Pet' : 'Add Pet'}
        </button>

      </form>
    </div>
  );
}

export default PetForm;