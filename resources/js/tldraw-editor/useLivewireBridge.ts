/**
 * Livewire bridge for the TLDraw editor.
 *
 * Communicates with the EditDrawingCanvas Livewire component
 * via the global Livewire 3 API.
 */

type LivewireComponent = {
    loadDrawing: () => Promise<{ data: any; title: string }>
    saveDrawing: (payload: string) => Promise<void>
}

// Ensure TypeScript knows about window.Livewire
declare global {
    interface Window {
        Livewire: any
    }
}

function getWire(): LivewireComponent | null {
    const root = document.getElementById('tldraw-root')
    if (!root) {
        console.warn('[FilamentCanvas] #tldraw-root not found')
        return null
    }

    // Find the closest Livewire component ID
    const livewireEl = root.closest('[wire\\:id]')
    if (!livewireEl) {
        console.warn('[FilamentCanvas] No Livewire component wrapping #tldraw-root')
        return null
    }

    const wireId = livewireEl.getAttribute('wire:id')
    if (!wireId || !window.Livewire) {
        console.warn('[FilamentCanvas] Livewire global or wire:id missing')
        return null
    }

    const wire = window.Livewire.find(wireId)
    if (!wire) {
        console.warn('[FilamentCanvas] Livewire component instance not found')
        return null
    }

    return wire as LivewireComponent
}

export function useLivewireBridge() {
    const load = async (): Promise<{ data: any; title: string } | null> => {
        const wire = getWire()
        if (!wire) return null

        try {
            // Livewire 3 directly proxies public methods
            const result = await wire.loadDrawing()
            return result
        } catch (err) {
            console.error('[FilamentCanvas] loadDrawing failed:', err)
            throw err
        }
    }

    const save = async (payload: string): Promise<void> => {
        const wire = getWire()
        if (!wire) throw new Error('Livewire component not found')

        try {
            await wire.saveDrawing(payload)
        } catch (err) {
            console.error('[FilamentCanvas] saveDrawing failed:', err)
            throw err
        }
    }

    return { load, save }
}
