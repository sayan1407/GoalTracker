import { createContext, useContext, useReducer, useEffect } from 'react';

const GoalContext = createContext();

export const useGoals = () => useContext(GoalContext);

const initialState = {
    goals: JSON.parse(localStorage.getItem('goalTrackerData')) || []
};

const goalReducer = (state, action) => {
    let newGoals;
    switch (action.type) {
        case 'ADD_GOAL':
            newGoals = [...state.goals, action.payload];
            break;
        case 'UPDATE_STATUS':
            newGoals = state.goals.map(goal =>
                goal.id === action.payload.id ? { ...goal, status: action.payload.status } : goal
            );
            break;
        case 'DELETE_GOAL':
            newGoals = state.goals.filter(goal => goal.id !== action.payload);
            break;
        case 'CARRY_OVER':
            // Create a copy of the old goal but with new date/type
            newGoals = [...state.goals, action.payload];
            break;
        default:
            return state;
    }

    localStorage.setItem('goalTrackerData', JSON.stringify(newGoals));
    return { goals: newGoals };
};

export const GoalProvider = ({ children }) => {
    const [state, dispatch] = useReducer(goalReducer, initialState);

    const addGoal = (goal) => {
        dispatch({
            type: 'ADD_GOAL',
            payload: { ...goal, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
        });
    };

    const updateGoalStatus = (id, status) => {
        dispatch({ type: 'UPDATE_STATUS', payload: { id, status } });
    };

    const deleteGoal = (id) => {
        dispatch({ type: 'DELETE_GOAL', payload: id });
    };

    const carryOverGoal = (originalGoal, newDate, newType) => {
        const newGoal = {
            ...originalGoal,
            id: crypto.randomUUID(),
            date: newDate,
            type: newType,
            status: 'todo', // Reset status for the new day
            originalDate: originalGoal.date, // Track where it came from
            createdAt: new Date().toISOString()
        };

        dispatch({ type: 'CARRY_OVER', payload: newGoal });
    };

    return (
        <GoalContext.Provider value={{ goals: state.goals, addGoal, updateGoalStatus, deleteGoal, carryOverGoal }}>
            {children}
        </GoalContext.Provider>
    );
};
