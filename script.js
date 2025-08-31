function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task');
        return;
    }

    const pendingList = document.getElementById('pendingList');
    const completedList = document.getElementById('completedList');
    const listItem = document.createElement('li');

    // Task text span
    const taskSpan = document.createElement('span');
    taskSpan.textContent = taskText;

    // Complete button
    const completeButton = document.createElement('button');
    completeButton.innerHTML = '✔';
    completeButton.onclick = () => {
        if (taskSpan.classList.contains('completed')) {
            // Move back to Pending
            taskSpan.classList.remove('completed');
            pendingList.appendChild(listItem);
        } else {
            // Move to Completed
            taskSpan.classList.add('completed');
            completedList.appendChild(listItem);
        }
    };

    // Remove button
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.className = 'remove-btn';
    removeButton.onclick = () => {
        listItem.remove();
    };

    // Append everything
    listItem.appendChild(completeButton);
    listItem.appendChild(taskSpan);
    listItem.appendChild(removeButton);

    pendingList.appendChild(listItem);

    taskInput.value = ''; // Clear input field
}
