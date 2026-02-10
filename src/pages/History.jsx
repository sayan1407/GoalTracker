import { useState } from 'react';
import { useGoals } from '../context/GoalContext';
import GoalItem from '../components/GoalItem';
import { Clock, Calendar, CalendarDays } from 'lucide-react';
import { formatDate, getMonthName } from '../utils/dateUtils';

const History = () => {
    const { goals } = useGoals();
    const [view, setView] = useState('30days'); // '30days', '12months', '5years'

    const filterAndGroupGoals = () => {
        const now = new Date();
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(now.getDate() - 30);

        const twelveMonthsAgo = new Date();
        twelveMonthsAgo.setMonth(now.getMonth() - 12);

        const fiveYearsAgo = new Date();
        fiveYearsAgo.setFullYear(now.getFullYear() - 5);

        const filtered = goals.filter(goal => {
            const goalDate = new Date(goal.date);

            if (view === '30days') {
                return goal.type === 'day' && goalDate >= thirtyDaysAgo && goalDate <= now;
            } else if (view === '12months') {
                return goal.type === 'month' && goalDate >= twelveMonthsAgo && goalDate <= now;
            } else if (view === '5years') {
                return goal.type === 'year' && goalDate >= fiveYearsAgo && goalDate <= now;
            }
            return false;
        }).sort((a, b) => new Date(b.date) - new Date(a.date));

        // Group by date
        const groups = {};
        filtered.forEach(goal => {
            if (!groups[goal.date]) {
                groups[goal.date] = [];
            }
            groups[goal.date].push(goal);
        });

        // Convert to array of [date, goals] and sort by date descending
        return Object.entries(groups).sort((a, b) => new Date(b[0]) - new Date(a[0]));
    };

    const groupedGoals = filterAndGroupGoals();

    const getGroupLabel = (dateStr) => {
        const date = new Date(dateStr);
        if (view === '30days') {
            return formatDate(dateStr); // e.g. "Monday, February 10, 2025"
        } else if (view === '12months') {
            // dateStr is YYYY-MM. We need to parse it carefully or just use split
            const [year, month] = dateStr.split('-');
            return `${getMonthName(parseInt(month) - 1)} ${year}`;
        } else {
            return dateStr; // YYYY
        }
    };

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            <div style={{ marginBottom: '32px', textAlign: 'center' }}>
                <h1 style={{ marginBottom: '8px', color: 'var(--color-text-main)' }}>History & Archive</h1>
                <p style={{ color: 'var(--color-text-muted)' }}>Reflect on your journey and past achievements.</p>
            </div>

            <div className="tab-container">
                <button
                    onClick={() => setView('30days')}
                    className={`tab-btn ${view === '30days' ? 'active' : ''}`}
                >
                    <Clock size={16} /> Last 30 Days
                </button>
                <button
                    onClick={() => setView('12months')}
                    className={`tab-btn ${view === '12months' ? 'active' : ''}`}
                >
                    <CalendarDays size={16} /> Last 12 Months
                </button>
                <button
                    onClick={() => setView('5years')}
                    className={`tab-btn ${view === '5years' ? 'active' : ''}`}
                >
                    <Calendar size={16} /> Last 5 Years
                </button>
            </div>

            <div style={{ backgroundColor: '#F8FAFC', padding: '24px', borderRadius: 'var(--radius-lg)', minHeight: '400px' }}>
                {groupedGoals.length > 0 ? (
                    groupedGoals.map(([date, goalsForDate]) => (
                        <div key={date} style={{ marginBottom: '32px', animation: 'fadeIn 0.5s ease-out' }}>
                            <h3 style={{
                                fontSize: '18px',
                                fontWeight: '600',
                                color: 'var(--color-primary)',
                                marginBottom: '16px',
                                borderBottom: '2px solid var(--color-border)',
                                paddingBottom: '8px',
                                display: 'inline-block'
                            }}>
                                {getGroupLabel(date)}
                            </h3>
                            <div>
                                {goalsForDate.map(goal => (
                                    <GoalItem key={goal.id} goal={goal} />
                                ))}
                            </div>
                        </div>
                    ))
                ) : (
                    <div style={{
                        textAlign: 'center',
                        padding: '32px',
                        color: 'var(--color-text-muted)',
                        fontStyle: 'italic'
                    }}>
                        No goals found in this period.
                    </div>
                )}
            </div>
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default History;
