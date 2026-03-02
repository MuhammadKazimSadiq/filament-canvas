import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Tldraw, getSnapshot, loadSnapshot, Editor } from 'tldraw'
import 'tldraw/tldraw.css'
import './editor.css'
import { useLivewireBridge } from './useLivewireBridge'
import { SaveIndicator, type SaveStatus } from './SaveIndicator'

interface AppProps {
    drawingId: string
    autosaveInterval: number
}

export default function App({ drawingId, autosaveInterval }: AppProps) {
    const editorRef = useRef<Editor | null>(null)
    const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
    const [autosaveEnabled, setAutosaveEnabled] = useState(autosaveInterval > 0)
    const lastSaveRef = useRef<string>('')
    const isSavingRef = useRef(false)

    const { load, save } = useLivewireBridge()

    // ─── Save handler ──────────────────────────────────────────────────
    const handleSave = useCallback(async (silent = false) => {
        const editor = editorRef.current
        if (!editor || isSavingRef.current) return

        const { document } = getSnapshot(editor.store)
        const payload = JSON.stringify(document)

        // Skip if nothing changed
        if (payload === lastSaveRef.current) {
            if (!silent) setSaveStatus('saved')
            return
        }

        isSavingRef.current = true
        setSaveStatus('saving')

        try {
            await save(payload)
            lastSaveRef.current = payload
            setSaveStatus('saved')
        } catch (err) {
            console.error('[FilamentCanvas] Save failed:', err)
            setSaveStatus('error')
        } finally {
            isSavingRef.current = false
        }
    }, [save])

    // ─── Mount handler ─────────────────────────────────────────────────
    const handleMount = useCallback(async (editor: Editor) => {
        editorRef.current = editor

        try {
            const result = await load()
            if (result?.data) {
                loadSnapshot(editor.store, { document: result.data })
                // Cache initial state so first autosave doesn't re-save unchanged data
                const { document } = getSnapshot(editor.store)
                lastSaveRef.current = JSON.stringify(document)
            }
        } catch (err) {
            console.error('[FilamentCanvas] Load failed:', err)
            setSaveStatus('error')
        }
    }, [load])

    // ─── Autosave ──────────────────────────────────────────────────────
    useEffect(() => {
        if (!autosaveEnabled || autosaveInterval <= 0) return

        const interval = setInterval(() => {
            handleSave(true)
        }, autosaveInterval * 1000)

        return () => clearInterval(interval)
    }, [autosaveEnabled, autosaveInterval, handleSave])

    // ─── Keyboard shortcut: Ctrl/Cmd+S ─────────────────────────────────
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 's') {
                e.preventDefault()
                handleSave(false)
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [handleSave])

    // ─── Listen for Livewire "drawing-saved" event ─────────────────────
    useEffect(() => {
        const handler = () => setSaveStatus('saved')
        document.addEventListener('drawing-saved', handler)
        return () => document.removeEventListener('drawing-saved', handler)
    }, [])

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Tldraw onMount={handleMount} />

            <SaveIndicator
                status={saveStatus}
                autosaveEnabled={autosaveEnabled}
                onToggleAutosave={() => setAutosaveEnabled(prev => !prev)}
                onManualSave={() => handleSave(false)}
            />
        </div>
    )
}
