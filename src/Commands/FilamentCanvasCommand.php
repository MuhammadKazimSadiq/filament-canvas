<?php

namespace MuhammadKazimSadiq\FilamentCanvas\Commands;

use Illuminate\Console\Command;

class FilamentCanvasCommand extends Command
{
    public $signature = 'filament-canvas';

    public $description = 'My command';

    public function handle(): int
    {
        $this->comment('All done');

        return self::SUCCESS;
    }
}
