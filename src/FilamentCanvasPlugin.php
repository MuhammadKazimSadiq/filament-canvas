<?php

namespace MuhammadKazimSadiq\FilamentCanvas;

use Filament\Contracts\Plugin;
use Filament\Panel;
use MuhammadKazimSadiq\FilamentCanvas\Resources\DrawingResource;

class FilamentCanvasPlugin implements Plugin
{
    public function getId(): string
    {
        return 'filament-canvas';
    }

    public function register(Panel $panel): void
    {
        $panel->resources([
            DrawingResource::class,
        ]);
    }

    public function boot(Panel $panel): void
    {
        //
    }

    public static function make(): static
    {
        return app(static::class);
    }

    public static function get(): static
    {
        /** @var static $plugin */
        $plugin = filament(app(static::class)->getId());

        return $plugin;
    }
}
