## Testing

| Test | Expected | Result |
|---|---|---|
| Register a duplicate email | Error | Passed |
| Add a task | Task saved | Passed |
| Add a task with no title | "Title is required" | Passed |
| Edit status to completed | Status changes | Passed |
| Filter by pending / completed | Correct tasks only | Passed |
| Access tasks without login | "Not authorized" | Passed |
| Delete a task | "Task deleted" | Passed |
| Logout | Redirects to login page | Passed |
| Open dashboard when logged out | Redirects to login | Passed |
| Wrong password | "Invalid email or password" | Passed |