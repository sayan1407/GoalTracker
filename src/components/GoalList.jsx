import GoalItem from './GoalItem';

const GoalList = ({ goals, emptyMessage = "No goals set for this period." }) => {
    if (goals.length === 0) {
        return (
            <div style={{
                textAlign: 'center',
                padding: '32px',
                color: 'var(--color-text-muted)',
                fontStyle: 'italic'
            }}>
                {emptyMessage}
            </div>
        );
    }

    return (
        <div className="goal-list">
            {goals.map(goal => (
                <GoalItem key={goal.id} goal={goal} />
            ))}
        </div>
    );
};

export default GoalList;
