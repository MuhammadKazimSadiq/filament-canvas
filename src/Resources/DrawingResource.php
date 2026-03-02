<?php

namespace MuhammadKazimSadiq\FilamentCanvas\Resources;

use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Tables;
use Filament\Tables\Table;
use MuhammadKazimSadiq\FilamentCanvas\Models\Drawing;
use MuhammadKazimSadiq\FilamentCanvas\Resources\DrawingResource\Pages;

class DrawingResource extends Resource
{
    protected static ?string $model = Drawing::class;

    protected static string | BackedEnum | null $navigationIcon = 'heroicon-o-paint-brush';

    protected static ?string $navigationLabel = 'Drawings';

    protected static ?string $modelLabel = 'Drawing';

    protected static ?string $pluralModelLabel = 'Drawings';

    protected static ?string $slug = 'drawings';

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->schema([
                \Filament\Forms\Components\TextInput::make('title')
                    ->required()
                    ->maxLength(255)
                    ->columnSpanFull(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('title')
                    ->searchable()
                    ->sortable()
                    ->weight('bold'),

                Tables\Columns\TextColumn::make('updated_at')
                    ->label('Last Modified')
                    ->since()
                    ->sortable(),

                Tables\Columns\TextColumn::make('created_at')
                    ->label('Created')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->defaultSort('updated_at', 'desc')
            ->actions([
                \Filament\Actions\Action::make('canvas')
                    ->label('Open Canvas')
                    ->icon('heroicon-o-pencil-square')
                    ->color('primary')
                    ->url(fn (Drawing $record): string => static::getUrl('canvas', ['record' => $record])),

                \Filament\Actions\EditAction::make()
                    ->label('Edit Info'),

                \Filament\Actions\ReplicateAction::make()
                    ->label('Duplicate')
                    ->icon('heroicon-o-document-duplicate')
                    ->excludeAttributes(['created_at', 'updated_at'])
                    ->beforeReplicaSaved(function (Drawing $replica): void {
                        $replica->title = $replica->title . ' (Copy)';
                    }),

                \Filament\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                \Filament\Actions\BulkActionGroup::make([
                    \Filament\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListDrawings::route('/'),
            'create' => Pages\CreateDrawing::route('/create'),
            'edit' => Pages\EditDrawing::route('/{record}/edit'),
            'canvas' => Pages\EditDrawingCanvas::route('/{record}/canvas'),
        ];
    }
}
