<?php

namespace App\Trait;

use Illuminate\Database\Eloquent\Casts\Attribute;

trait TaskTrait
{
    // private function sanitizeData(array $data): array
    // {
    //     return [
    //         'title' => strip_tags(ucwords($data['title'])),
    //         'description' => strip_tags(ucfirst($data['description'])),
    //     ];
    // }

    // public function taskSanitizeData(array $data):array
    // {
    //     return $this->sanitizeData($data);
    // }

    protected function title(): Attribute
    {
        return Attribute::make(
            get: fn($value) => str()->title($value),

            set: fn($value) => strtolower(
                strip_tags($value)
            ),
        );
    }


    protected function slug(): Attribute
    {
        return Attribute::make(
            set: fn($value) => str()->slug($value),
        );
    }

    protected function description(): Attribute
    {
        return Attribute::make(
            get: fn($value) => ucfirst($value),

            set: fn($value) => strip_tags($value),
        );
    }
}
