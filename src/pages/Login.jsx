import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

const Login = () => {
    const [name, setName] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;

        login(name);
        navigate('/');
    };

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            background: 'linear-gradient(135deg, #F5F7FA 0%, #C3CFE2 100%)',
            padding: '20px'
        }}>
            <div style={{
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                padding: '48px',
                borderRadius: '24px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                maxWidth: '450px',
                width: '100%',
                textAlign: 'center',
                animation: 'fadeIn 0.8s ease-out'
            }}>
                <div style={{
                    display: 'inline-flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    background: 'var(--color-primary)',
                    color: 'white',
                    padding: '12px',
                    borderRadius: '50%',
                    marginBottom: '24px',
                    boxShadow: '0 10px 20px rgba(74, 144, 226, 0.3)'
                }}>
                    <Sparkles size={32} />
                </div>

                <h1 style={{
                    fontSize: '32px',
                    fontWeight: '800',
                    marginBottom: '12px',
                    color: 'var(--color-text-main)'
                }}>
                    GoalTracker
                </h1>

                <p style={{
                    color: 'var(--color-text-muted)',
                    marginBottom: '32px',
                    fontSize: '18px',
                    lineHeight: '1.5'
                }}>
                    Turn your dreams into reality. <br /> Simple, calm, and focused goal setting.
                </p>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '24px', textAlign: 'left' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            fontSize: '14px',
                            fontWeight: '600',
                            color: 'var(--color-text-muted)',
                            marginLeft: '4px'
                        }}>
                            What should we call you?
                        </label>
                        <input
                            type="text"
                            placeholder="e.g. Alex"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '16px',
                                fontSize: '16px',
                                border: '2px solid var(--color-border)',
                                borderRadius: '12px',
                                backgroundColor: '#F8FAFC',
                                outline: 'none',
                                transition: 'border-color 0.2s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={!name.trim()}
                        style={{
                            width: '100%',
                            padding: '16px',
                            fontSize: '16px',
                            fontWeight: '600',
                            backgroundColor: 'var(--color-primary)',
                            color: 'white',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            opacity: name.trim() ? 1 : 0.7,
                            transform: name.trim() ? 'translateY(0)' : 'translateY(0)',
                            cursor: name.trim() ? 'pointer' : 'not-allowed',
                            transition: 'all 0.3s ease',
                            boxShadow: name.trim() ? '0 10px 20px rgba(74, 144, 226, 0.3)' : 'none'
                        }}
                        onMouseEnter={(e) => { if (name.trim()) e.currentTarget.style.transform = 'translateY(-2px)' }}
                        onMouseLeave={(e) => { if (name.trim()) e.currentTarget.style.transform = 'translateY(0)' }}
                    >
                        Start Your Journey <ArrowRight size={20} />
                    </button>
                </form>
            </div>

            <style>
                {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
            </style>
        </div>
    );
};

export default Login;
