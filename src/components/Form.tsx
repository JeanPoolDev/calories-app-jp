import { useEffect, useState, type Dispatch } from 'react';
import { v4 as uuid } from 'uuid'
import { categories } from '../data/Categories';
import type { Activity } from '../interfaces';
import type { ActivityActions, ActivityState } from '../reducer/activity-reducee';

const initialValue = (): Activity => ({
  id: uuid(),
  category: 1,
  name: '',
  calories: 0,
});

interface Props {
  state: ActivityState,
  dispatch: Dispatch<ActivityActions>
}

export function Form({ state, dispatch }: Props) {

  const [activity, setActivity] = useState(initialValue);

  useEffect(() => {
    if (!state.activeId) return;

    const activityEdit = state.activities.find(act => act.id === state.activeId);
    if (activityEdit) setActivity(activityEdit)
  }, [state.activeId]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch({ type: 'save-activity', payload: { newActivity: activity } })
    setActivity(initialValue());
  }

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement> | React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    const isNumberField = ['category', 'calories'].includes(id);
    setActivity(prevState => ({
      ...prevState,
      [id]: isNumberField ? Number(value) : value
    }))
  }

  const isValidField = () => {
    const { calories, name } = activity;
    return name.trim() !== '' && calories > 0
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>

      <div className="grid grid-cols-1 gap-2">
        <label htmlFor="category">Categoria :</label>
        <select
          id="category"
          className="border p-2 rounded-xl"
          value={activity.category}
          onChange={handleChange}
        >
          {categories.map(({ id, name }) => (
            <option value={id} key={id}>{name}</option>
          ))}

        </select>
      </div>

      <div className="grid grid-cols-1 gap-2">
        <label htmlFor="name">Actividad :</label>
        <input
          id="name"
          type="text"
          className="border p-2 rounded-xl"
          value={activity.name}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 gap-2">
        <label htmlFor="calories">Calorias :</label>
        <input
          id="calories"
          type="number"
          className="border p-2 rounded-xl"
          value={activity.calories}
          onChange={handleChange}
        />
      </div>

      <button
        disabled={!isValidField()}
        className="w-full bg-black text-white py-3 rounded-xl disabled:opacity-50 cursor-pointer">
        {activity.category === 1 ? 'Guardar Comida' : 'Guardar Ejercicio'}
      </button>

    </form>
  );
};