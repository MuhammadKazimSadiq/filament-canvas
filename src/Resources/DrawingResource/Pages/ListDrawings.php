<?php

namespace MuhammadKazimSadiq\FilamentCanvas\Resources\DrawingResource\Pages;

use Filament\Actions;
use Filament\Resources\Pages\ListRecords;
use MuhammadKazimSadiq\FilamentCanvas\Resources\DrawingResource;

class ListDrawings extends ListRecords
{
    protected static string $resource = DrawingResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }
}
