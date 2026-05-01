'use client'

interface Props {
  error: Error
  reset: () => void
}

export default function Error({ reset }: Props) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        backgroundColor: 'var(--bg)',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontSize: '2rem',
          marginBottom: '1rem',
        }}
      >
        ⚠
      </p>
      <h2
        style={{
          fontSize: '1.25rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: '0.5rem',
        }}
      >
        Something went wrong
      </h2>
      <p
        style={{
          fontSize: '0.9rem',
          color: 'var(--text-secondary)',
          marginBottom: '1.5rem',
          maxWidth: '360px',
        }}
      >
        An unexpected error occurred. Your progress may not have been saved.
      </p>
      <button
        onClick={reset}
        style={{
          padding: '0.75rem 2rem',
          borderRadius: '999px',
          backgroundColor: 'var(--amber)',
          color: 'var(--navy)',
          fontWeight: 700,
          fontSize: '0.9rem',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        Try again
      </button>
    </div>
  )
}
