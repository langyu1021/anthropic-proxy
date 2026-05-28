import { useEffect, useState } from 'react'

function App() {
  const [isOnline, setIsOnline] = useState<boolean | null>(null)

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await fetch('/api/healthz', { method: 'GET' })
        setIsOnline(response.ok)
      } catch (error) {
        setIsOnline(false)
      }
    }

    checkHealth()
    const interval = setInterval(checkHealth, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Anthropic API Proxy</h1>
        
        <div style={styles.statusContainer}>
          <div style={{
            ...styles.statusDot,
            backgroundColor: isOnline === null ? '#64748b' : isOnline ? '#10b981' : '#ef4444'
          }} />
          <span style={styles.statusText}>
            {isOnline === null ? 'Checking...' : isOnline ? 'Online' : 'Offline'}
          </span>
        </div>

        <p style={styles.description}>API is running</p>
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#0f172a',
  } as React.CSSProperties,
  card: {
    textAlign: 'center' as const,
    padding: '3rem',
    borderRadius: '0.5rem',
    backgroundColor: '#1e293b',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
  } as React.CSSProperties,
  title: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '2rem',
    color: '#f1f5f9',
  } as React.CSSProperties,
  statusContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
    marginBottom: '1.5rem',
  } as React.CSSProperties,
  statusDot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  } as React.CSSProperties,
  statusText: {
    fontSize: '1.125rem',
    fontWeight: '500',
    color: '#cbd5e1',
  } as React.CSSProperties,
  description: {
    fontSize: '1rem',
    color: '#94a3b8',
  } as React.CSSProperties,
}

export default App
