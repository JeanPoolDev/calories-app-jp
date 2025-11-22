import type { Dispatch } from "react";
import { categories } from "../data/Categories";
import type { Activity } from "../interfaces";
import { PencilSquareIcon, XCircleIcon } from '@heroicons/react/24/outline';
import type { ActivityActions } from "../reducer/activity-reducee";

interface Props {
  activity: Activity;
  dispatch: Dispatch<ActivityActions>
}

export function Activities({ activity, dispatch }: Props) {

  const nombreCategoria = (id_category: Activity['category']) => {
    const existCat = categories.find(cat => cat.id === id_category);
    return existCat ? existCat.name : 'NO EXISTE';
  };

  const deleteActivity = (id_activity: Activity['id']) => {

    const isConfirmed = confirm('¿Estás seguro de eliminarlo?');
    if (!isConfirmed) return;

    dispatch({ type: 'delete-activity', payload: { id_activity: id_activity } })
  }

  return (
    <div className="rounded-4xl border-2 py-4 px-6 flex justify-between">
      <div>
        <span className="bg-zinc-200 font-semibold py-2 px-3 rounded-full">
          {nombreCategoria(activity.category)}
        </span>
        <p className="text-zinc-600 mt-4">{activity.calories} Calorias</p>
        <p className="font-bold text-4xl">{activity.name}</p>
      </div>
      <div className="flex flex-col justify-between">
        <button onClick={() => deleteActivity(activity.id)} className="cursor-pointer">
          <XCircleIcon className="h-8 w-8 text-red-600" />
        </button>
        <button
          className="cursor-pointer"
          onClick={() => dispatch({ type: 'save-activityId', payload: { id_activity: activity.id } })}>
          <PencilSquareIcon className="h-8 w-8" />
        </button>
      </div>
    </div>
  );
};