<?php

namespace MuhammadKazimSadiq\FilamentCanvas\Resources\DrawingResource\Pages;

use Filament\Actions;
use Filament\Resources\Pages\EditRecord;
use MuhammadKazimSadiq\FilamentCanvas\Resources\DrawingResource;

class EditDrawing extends EditRecord
{
    protected static string $resource = DrawingResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\Action::make('canvas')
                ->label('Open Canvas')
                ->icon('heroicon-o-pencil-square')
                ->color('primary')
                ->url(fn (): string => DrawingResource::getUrl('canvas', ['record' => $this->record])),

            Actions\DeleteAction::make(),
        ];
    }
}
