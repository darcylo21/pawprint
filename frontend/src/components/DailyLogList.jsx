import DailyLogCard from './DailyLogCard.jsx';
import {useState, useEffect} from 'react';
import { useNavigate } from 'react-router-dom';

function DailyLogList({petId, viewMode}){
  const[logs, setLogs] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // fetches logs from backend once the component loads
  useEffect(() => {
    if (!petId) return;
      const url =
        petId === 'all'
          ? viewMode === 'week'
            ? `${import.meta.env.VITE_API_URL}/daily/week`
            : `${import.meta.env.VITE_API_URL}/daily`
          : viewMode === 'week'
            ? `${import.meta.env.VITE_API_URL}/daily/pet/${petId}/week`
            : `${import.meta.env.VITE_API_URL}/daily/pet/${petId}`;
            
    fetch(url)
      .then((res) => res.json())
      .then((data) => setLogs(data))
      .catch((err) => setError(err));
    }, [petId, viewMode]);

  // handles the deletion of logs 
  const handleDelete = async (dailyId) => {
    // show confirmation dialog
    const confirmed = window.confirm('Delete this daily log?');
    if (!confirmed) return;

    //conutinue with deletion if user confirms
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/daily/${dailyId}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete log');

      // update the state by to removing the deleted log from the list
      setLogs((prev) => prev.filter((d) => d.daily_id !== dailyId));
    } catch (err) {
      console.error(err);
      setError('Failed to delete daily log.');
    }
  };

  // handles the editing of a log
  const handleEdit = (dailyLog) => {
    navigate(`/daily-log-form/${dailyLog.daily_id}`);
  };

  if (error) return <p className="error-msg">{error}</p>;
  if (logs.length === 0) return <p className="error-msg">No daily logs found.</p>;

  // renders the list of logs using the DailyLogCard component for each log
  return (
    <ul className="list">
      {logs.map((log) => (
        <DailyLogCard
          key={log.daily_id} 
          log={log} 
          onDelete={handleDelete} 
          onEdit={handleEdit} 
        />
      ))}
    </ul>
  );
}

export default DailyLogList;
