<?php

namespace App\Actions\Task;

use App\Models\Task;
use App\Trait\TaskTrait;
use Illuminate\Support\Str;

class UpdateTask
{
    use TaskTrait;
 
    public function update(array $data, Task $task): Task
    {
        //$data = $this->taskSanitizeData($data);

        $task->update([
            'title' => $data['title'],
            'slug' => $data['title'],
            'description' => $data['description']
        ]);

        return $task;
    }

}
