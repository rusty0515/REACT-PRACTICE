<?php

namespace App\Actions\Task;

use App\Models\Task;
use App\Trait\TaskTrait;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Auth;

class CreateNewTask
{
    use TaskTrait;
 
    public function create(array $data): Task
    {
       // $sanitizedData = $this->taskSanitizeData($data);

        return Task::create([
            'user_id' => Auth::id(),
            'title' => $data['title'],
            'slug' => $data['title'],
            'description' =>$data['description'],
        ]);
    }
   
}
