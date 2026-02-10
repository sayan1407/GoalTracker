import { CheckCircle, Circle, Trash2, ArrowRightCircle } from 'lucide-react';
import { useGoals } from '../context/GoalContext';

const GoalItem = ({ goal }) => {
    const { updateGoalStatus, deleteGoal, carryOverGoal } = useGoals();

    const handleStatusToggle = () => {
        const nextStatus = goal.status === 'done' ? 'todo' : 'done';
        updateGoalStatus(goal.id, nextStatus);
    };

    const handleCarryOver = () => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dateStr = tomorrow.toISOString().split('T')[0];

        carryOverGoal(goal, dateStr, 'day');
    };

    return (
        <div className={`goal-item ${goal.status === 'done' ? 'completed' : ''}`}>
            <button
                onClick={handleStatusToggle}
                className="btn-ghost"
                style={{ padding: 0, marginRight: '12px', color: goal.status === 'done' ? 'var(--color-success)' : 'var(--color-text-muted)' }}
            >
                {goal.status === 'done' ? <CheckCircle size={24} /> : <Circle size={24} />}
            </button>

            <span style={{
                flex: 1,
                textDecoration: goal.status === 'done' ? 'line-through' : 'none',
                color: goal.status === 'done' ? 'var(--color-text-muted)' : 'var(--color-text-main)',
                fontSize: '16px',
                fontWeight: goal.status === 'done' ? 400 : 500
            }}>
                {goal.title}
            </span>

            <div className="goal-actions">
                <button
                    onClick={handleCarryOver}
                    title="Carry over to tomorrow"
                    className="btn-ghost"
                    style={{ color: 'var(--color-primary)', padding: '4px' }}
                >
                    <ArrowRightCircle size={20} />
                </button>
                <button
                    onClick={() => deleteGoal(goal.id)}
                    title="Delete goal"
                    className="btn-ghost"
                    style={{ color: 'var(--color-danger)', padding: '4px' }}
                >
                    <Trash2 size={20} />
                </button>
            </div>
        </div>
    );
};

export default GoalItem;
