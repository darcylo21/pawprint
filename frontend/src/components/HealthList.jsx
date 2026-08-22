import HealthCard from './HealthCard.jsx';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function HealthList({ petId, viewMode }) {
  const [records, setRecords] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // fetches health records from backend once the component loads
  useEffect(() => {
    if (!petId) return;
    const url =
      petId === 'all'
        ? viewMode === 'due'
          ? `${import.meta.env.VITE_API_URL}/health/due`
          : `${import.meta.env.VITE_API_URL}/health`
        : viewMode === 'due'
          ? `${import.meta.env.VITE_API_URL}/health/pet/${petId}/due`
          : `${import.meta.env.VITE_API_URL}/health/pet/${petId}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setRecords(data))
      .catch((err) => setError(err));
  }, [petId, viewMode]);

  // handles the deletion of records 
  const handleDelete = async (recordId) => {
    // show confirmation dialog
    const confirmed = window.confirm('Delete this health record?');
    if (!confirmed) return;

    //conutinue with deletion if user confirms
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/health/${recordId}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete record');

      // update the state by to removing the deleted record from the list
      setRecords((prev) => prev.filter((r) => r.record_id !== recordId));
    } catch (err) {
      console.error(err);
      setError('Failed to delete health record.');
    }
  };

  // handles the editing of a record
  const handleEdit = (record) => {
    navigate(`/health-form/${record.record_id}`);
  };

  if (error) return <p className="error-msg">{error}</p>;
  if (records.length === 0) return <p className="error-msg">No health records found.</p>;

  // renders the list of records using the HealthCard component for each record
  return (
    <ul className="list">
      {records.map((record) => (
        <HealthCard
          key={record.record_id}
          record={record}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      ))}
    </ul>
  );
}

export default HealthList;