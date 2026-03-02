<x-filament-panels::page>
    <div
        id="tldraw-root"
        wire:ignore
        data-drawing-id="{{ $this->record->getKey() }}"
        data-autosave-interval="{{ config('canvas.autosave_interval', 10) }}"
        style="width: 100%; height: calc(100vh - 12rem); border-radius: 0.75rem; overflow: hidden; position: relative;"
    ></div>
</x-filament-panels::page>
