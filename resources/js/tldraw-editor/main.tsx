import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

function mount() {
    const rootEl = document.getElementById('tldraw-root')
    if (!rootEl) return

    const drawingId = rootEl.dataset.drawingId || ''
    const autosaveInterval = parseInt(rootEl.dataset.autosaveInterval || '10', 10)

    const root = createRoot(rootEl)
    root.render(
        <React.StrictMode>
            <App drawingId={drawingId} autosaveInterval={autosaveInterval} />
        </React.StrictMode>
    )
}

// Mount when DOM is ready — the Filament asset system loads this script
// after the page content, so we check if the root element exists.
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount)
} else {
    mount()
}

// Re-mount on Livewire navigations (Filament SPA)
document.addEventListener('livewire:navigated', () => {
    // Small delay to ensure DOM is updated
    requestAnimationFrame(mount)
})
