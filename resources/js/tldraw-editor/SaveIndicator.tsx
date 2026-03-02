import React, { useEffect, useState } from 'react'

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error'

interface SaveIndicatorProps {
    status: SaveStatus
    autosaveEnabled: boolean
    onToggleAutosave: () => void
    onManualSave: () => void
}

const styles: Record<string, React.CSSProperties> = {
    container: {
        position: 'absolute',
        top: 12,
        right: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        zIndex: 1000,
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: 13,
    },
    badge: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 12px',
        borderRadius: 8,
        fontWeight: 500,
        backdropFilter: 'blur(8px)',
        transition: 'all 0.2s ease',
        border: '1px solid',
    },
    button: {
        padding: '6px 12px',
        borderRadius: 8,
        border: '1px solid rgba(0,0,0,0.1)',
        background: 'rgba(255,255,255,0.9)',
        cursor: 'pointer',
        fontWeight: 500,
        fontSize: 13,
        fontFamily: 'inherit',
        backdropFilter: 'blur(8px)',
        transition: 'all 0.15s ease',
    },
    toggleActive: {
        padding: '6px 12px',
        borderRadius: 8,
        border: '1px solid rgba(34,197,94,0.3)',
        background: 'rgba(34,197,94,0.1)',
        cursor: 'pointer',
        fontWeight: 500,
        fontSize: 13,
        fontFamily: 'inherit',
        backdropFilter: 'blur(8px)',
        color: '#16a34a',
    },
    toggleInactive: {
        padding: '6px 12px',
        borderRadius: 8,
        border: '1px solid rgba(0,0,0,0.1)',
        background: 'rgba(255,255,255,0.9)',
        cursor: 'pointer',
        fontWeight: 500,
        fontSize: 13,
        fontFamily: 'inherit',
        backdropFilter: 'blur(8px)',
        color: '#6b7280',
    },
}

const statusConfig: Record<SaveStatus, { bg: string; border: string; color: string; text: string; icon: string }> = {
    idle: { bg: 'transparent', border: 'transparent', color: 'transparent', text: '', icon: '' },
    saving: {
        bg: 'rgba(59,130,246,0.1)',
        border: 'rgba(59,130,246,0.2)',
        color: '#2563eb',
        text: 'Saving…',
        icon: '⟳',
    },
    saved: {
        bg: 'rgba(34,197,94,0.1)',
        border: 'rgba(34,197,94,0.2)',
        color: '#16a34a',
        text: 'Saved',
        icon: '✓',
    },
    error: {
        bg: 'rgba(239,68,68,0.1)',
        border: 'rgba(239,68,68,0.2)',
        color: '#dc2626',
        text: 'Save failed',
        icon: '✕',
    },
}

export function SaveIndicator({ status, autosaveEnabled, onToggleAutosave, onManualSave }: SaveIndicatorProps) {
    const [visible, setVisible] = useState(false)

    // Show badge on status change, hide after 3s for 'saved'
    useEffect(() => {
        if (status === 'idle') {
            setVisible(false)
            return
        }

        setVisible(true)

        if (status === 'saved') {
            const timeout = setTimeout(() => setVisible(false), 3000)
            return () => clearTimeout(timeout)
        }
    }, [status])

    const cfg = statusConfig[status]

    return (
        <div style={styles.container}>
            {/* Save button */}
            <button
                style={styles.button}
                onClick={onManualSave}
                title="Save (Ctrl+S)"
                onMouseEnter={e => {
                    ;(e.target as HTMLElement).style.background = 'rgba(0,0,0,0.05)'
                }}
                onMouseLeave={e => {
                    ;(e.target as HTMLElement).style.background = 'rgba(255,255,255,0.9)'
                }}
            >
                💾 Save
            </button>

            {/* Autosave toggle */}
            <button
                style={autosaveEnabled ? styles.toggleActive : styles.toggleInactive}
                onClick={onToggleAutosave}
                title={autosaveEnabled ? 'Disable autosave' : 'Enable autosave'}
            >
                {autosaveEnabled ? '⏱ Auto' : '⏱ Auto'}
            </button>

            {/* Status badge */}
            {visible && status !== 'idle' && (
                <div
                    style={{
                        ...styles.badge,
                        background: cfg.bg,
                        borderColor: cfg.border,
                        color: cfg.color,
                    }}
                >
                    <span style={status === 'saving' ? { animation: 'spin 1s linear infinite', display: 'inline-block' } : {}}>
                        {cfg.icon}
                    </span>
                    {cfg.text}
                </div>
            )}

            {/* Inline keyframes for the spinner */}
            <style>{`
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    )
}
