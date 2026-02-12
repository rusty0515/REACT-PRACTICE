<?php

namespace App\Enums;

enum EmployeeEnum: string
{

    case REGEULAR = 'regular';
    case PARTTIME = 'part time';

    public function label(): string
    {
        return match ($this) {
            self::REGEULAR => 'Regular Employee',
            self::PARTTIME => 'Part timer',
        };
    }


    public static function values(): array
    {
        return array_map(fn($case) => $case->value, self::cases());
    }

    public static function toSelectOptions()
    {
        return collect(self::cases())->map(function ($case) {
            return [
                'value' => (string) $case->value, // Convert to string
                'label' =>  $case->label(),
            ];
        })->toArray();
    }
}
