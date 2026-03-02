# Canvas for FilamentPhp

[![Latest Version on Packagist](https://img.shields.io/packagist/v/muhammadkazimsadiq/filament-canvas.svg?style=flat-square)](https://packagist.org/packages/muhammadkazimsadiq/filament-canvas)
[![GitHub Tests Action Status](https://img.shields.io/github/actions/workflow/status/muhammadkazimsadiq/filament-canvas/run-tests.yml?branch=main&label=tests&style=flat-square)](https://github.com/muhammadkazimsadiq/filament-canvas/actions?query=workflow%3Arun-tests+branch%3Amain)
[![GitHub Code Style Action Status](https://img.shields.io/github/actions/workflow/status/muhammadkazimsadiq/filament-canvas/fix-php-code-style-issues.yml?branch=main&label=code%20style&style=flat-square)](https://github.com/muhammadkazimsadiq/filament-canvas/actions?query=workflow%3A"Fix+PHP+code+styling"+branch%3Amain)
[![Total Downloads](https://img.shields.io/packagist/dt/muhammadkazimsadiq/filament-canvas.svg?style=flat-square)](https://packagist.org/packages/muhammadkazimsadiq/filament-canvas)



This is where your description should go. Limit it to a paragraph or two. Consider adding a small example.

## Installation

You can install the package via composer:

```bash
composer require muhammadkazimsadiq/filament-canvas
```

> [!IMPORTANT]
> If you have not set up a custom theme and are using Filament Panels follow the instructions in the [Filament Docs](https://filamentphp.com/docs/4.x/styling/overview#creating-a-custom-theme) first.

After setting up a custom theme add the plugin's views to your theme css file or your app's css file if using the standalone packages.

```css
@source '../../../../vendor/muhammadkazimsadiq/filament-canvas/resources/**/*.blade.php';
```

You can install and set up the package with our automated command. This will publish the config file, publish the migrations, and ask if you want to run the migrations:

```bash
php artisan filament-canvas:install
```

This is the contents of the published config file:

```php
return [
    /*
    |--------------------------------------------------------------------------
    | Autosave Interval
    |--------------------------------------------------------------------------
    |
    | Interval in seconds for TLDraw canvas autosave. Set to 0 to disable.
    |
    */
    'autosave_interval' => 10,

    /*
    |--------------------------------------------------------------------------
    | Max Payload Size
    |--------------------------------------------------------------------------
    |
    | Maximum size in KB for a drawing JSON payload. Default: 5 MB.
    |
    */
    'max_payload_size' => 5120,

    /*
    |--------------------------------------------------------------------------
    | Drawing Model
    |--------------------------------------------------------------------------
    |
    | The model class used for drawings. You may override this if you extend
    | the default Drawing model.
    |
    */
    'drawing_model' => \MuhammadKazimSadiq\FilamentCanvas\Models\Drawing::class,
];
```

## Usage

```php
use MuhammadKazimSadiq\FilamentCanvas\FilamentCanvasPlugin;

public function panel(Panel $panel): Panel
{
    return $panel
        // ...
        ->plugins([
            FilamentCanvasPlugin::make(),
        ]);
}
```

## Frontend Assets

This plugin ships with the TLDraw React editor pre-bundled. You **do not** need to install npm dependencies or use Vite in your host application. 

The assets are automatically loaded by Filament. However, if you are developing locally and notice the editor isn't loading or updating, ensure you publish the latest assets:

```bash
php artisan filament:assets
```

## Testing

```bash
composer test
```

## Changelog

Please see [CHANGELOG](CHANGELOG.md) for more information on what has changed recently.

## Contributing

Please see [CONTRIBUTING](.github/CONTRIBUTING.md) for details.

## Security Vulnerabilities

Please review [our security policy](.github/SECURITY.md) on how to report security vulnerabilities.

## Credits

- [Muhammad Kazim](https://github.com/MuhammadKazimSadiq)
- [All Contributors](../../contributors)

## License

The MIT License (MIT). Please see [License File](LICENSE.md) for more information.
