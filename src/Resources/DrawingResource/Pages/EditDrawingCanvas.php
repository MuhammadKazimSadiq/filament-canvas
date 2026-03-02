<?php

namespace MuhammadKazimSadiq\FilamentCanvas\Resources\DrawingResource\Pages;

use Filament\Actions;
use Filament\Resources\Pages\Concerns\InteractsWithRecord;
use Filament\Resources\Pages\Page;
use Illuminate\Contracts\Support\Htmlable;
use Illuminate\Validation\ValidationException;
use MuhammadKazimSadiq\FilamentCanvas\Resources\DrawingResource;

class EditDrawingCanvas extends Page
{
    use InteractsWithRecord;

    protected static string $resource = DrawingResource::class;

    protected string $view = 'filament-canvas::edit-drawing-canvas';

    public function getTitle(): string | Htmlable
    {
        return $this->record->title ?? 'Canvas Editor';
    }

    public function mount(int | string $record): void
    {
        $this->record = $this->resolveRecord($record);
    }

    /**
     * Load the drawing data for the TLDraw editor.
     * Called from the React frontend via Livewire $wire.
     */
    public function loadDrawing(): array
    {
        return [
            'data' => $this->record->data,
            'title' => $this->record->title,
        ];
    }

    /**
     * Save the TLDraw snapshot back to the database.
     * Called from the React frontend via Livewire $wire.
     *
     * @param  string  $payload  JSON-stringified TLDraw document snapshot
     */
    public function saveDrawing(string $payload): void
    {
        $maxKb = config('canvas.max_payload_size', 5120);
        $maxBytes = $maxKb * 1024;

        if (strlen($payload) > $maxBytes) {
            throw ValidationException::withMessages([
                'payload' => "Drawing data exceeds the {$maxKb}KB size limit.",
            ]);
        }

        $data = json_decode($payload, true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            throw ValidationException::withMessages([
                'payload' => 'Invalid JSON payload: ' . json_last_error_msg(),
            ]);
        }

        $this->record->update(['data' => $data]);

        $this->dispatch('drawing-saved');
    }

    protected function getHeaderActions(): array
    {
        return [
            Actions\Action::make('back')
                ->label('Back to List')
                ->icon('heroicon-o-arrow-left')
                ->color('gray')
                ->url(DrawingResource::getUrl('index')),

            Actions\Action::make('editInfo')
                ->label('Edit Info')
                ->icon('heroicon-o-cog-6-tooth')
                ->color('gray')
                ->url(fn (): string => DrawingResource::getUrl('edit', ['record' => $this->record])),

            Actions\DeleteAction::make()
                ->record($this->record)
                ->after(fn () => redirect(DrawingResource::getUrl('index'))),
        ];
    }
}
