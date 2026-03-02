<?php

namespace MuhammadKazimSadiq\FilamentCanvas\Facades;

use Illuminate\Support\Facades\Facade;

/**
 * @see \MuhammadKazimSadiq\FilamentCanvas\FilamentCanvas
 */
class FilamentCanvas extends Facade
{
    protected static function getFacadeAccessor(): string
    {
        return \MuhammadKazimSadiq\FilamentCanvas\FilamentCanvas::class;
    }
}
