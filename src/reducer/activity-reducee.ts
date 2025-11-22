import type { Activity } from "../interfaces";

export type ActivityActions =
  { type: 'save-activity', payload: { newActivity: Activity } } |
  { type: 'delete-activity', payload: { id_activity: Activity['id'] } } |
  { type: 'save-activityId', payload: { id_activity: Activity['id'] } } |
  { type: 'reset-app' }

export type ActivityState = {
  activities: Activity[];
  activeId: Activity['id'];
}

const localStorageActivity = () => {
  const dataActivity = localStorage.getItem('activity');
  return dataActivity ? JSON.parse(dataActivity) : [];
}

export const initialState: ActivityState = {
  activities: localStorageActivity(),
  activeId: ''
}

export const ActivityReducer = (
  state: ActivityState,
  action: ActivityActions
) => {
  if (action.type === 'save-activity') {

    const { activeId, activities } = state;
    const { newActivity } = action.payload;

    const updateActivity = activeId
      ? activities.map(act => act.id === activeId ? newActivity : act)
      : [...activities, newActivity]

    return {
      ...state,
      activities: updateActivity,
      activeId: ''
    }
  }

  if (action.type === 'delete-activity') {
    return {
      ...state,
      activities: state.activities.filter(act => act.id !== action.payload.id_activity)
    }
  }

  if (action.type === 'save-activityId') {
    return {
      ...state,
      activeId: action.payload.id_activity
    }
  }

  if (action.type === 'reset-app') {
    return {
      activities: [],
      activeId: ''
    }
  }

  return state;
}

