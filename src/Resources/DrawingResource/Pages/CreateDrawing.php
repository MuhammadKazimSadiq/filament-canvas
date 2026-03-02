<?php

namespace MuhammadKazimSadiq\FilamentCanvas\Resources\DrawingResource\Pages;

use Filament\Resources\Pages\CreateRecord;
use MuhammadKazimSadiq\FilamentCanvas\Resources\DrawingResource;

class CreateDrawing extends CreateRecord
{
    protected static string $resource = DrawingResource::class;

    protected function getRedirectUrl(): string
    {
        return $this->getResource()::getUrl('canvas', ['record' => $this->record]);
    }
}
