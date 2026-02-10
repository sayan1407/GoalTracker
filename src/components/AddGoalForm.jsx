import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useGoals } from '../context/GoalContext';

const AddGoalForm = ({ type = 'day', date }) => {
    const { addGoal } = useGoals();
    const [title, setTitle] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        addGoal({
            title: title.trim(),
            type,
            date,
            status: 'todo'
        });
        setTitle('');
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginTop: '24px' }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-md)',
                padding: '8px 8px 8px 16px',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid var(--color-border)',
                transition: 'var(--transition-fast)'
            }}>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={`Add a new goal for this ${type}...`}
                    style={{
                        flex: 1,
                        border: 'none',
                        outline: 'none',
                        fontSize: '16px',
                        background: 'transparent',
                        color: 'var(--color-text-main)'
                    }}
                />
                <button
                    type="submit"
                    disabled={!title.trim()}
                    style={{
                        background: 'var(--color-primary)',
                        color: 'white',
                        borderRadius: 'var(--radius-md)',
                        width: '40px',
                        height: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: title.trim() ? 1 : 0.5,
                        transition: 'var(--transition-fast)',
                        cursor: title.trim() ? 'pointer' : 'default'
                    }}
                >
                    <Plus size={24} />
                </button>
            </div>
        </form>
    );
};

export default AddGoalForm;
