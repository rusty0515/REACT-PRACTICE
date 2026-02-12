<?php

namespace App\Models;

use App\Models\User;
use App\Trait\TaskTrait;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Task extends Model
{
    use TaskTrait;

    protected $fillable = [
        'user_id',
        'title',
        'description',
        'slug'
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    #[Scope]
    protected function userTask(Builder $query): void
    {
        $query->where('user_id', auth()->user()->id);
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
