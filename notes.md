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
Test	Expected	Result
Invalid email (abc)	"Please enter a valid email address"	Passed
Name with only spaces	"All fields are required"	Passed
Duplicate email	"Email already registered"	Passed
| Password sent as a number | "Email and password must be text" | Passed |
| Edit task with empty title | Rejected | Passed |
| Edit task with invalid status ("banana") | Rejected | Passed |
| Create task with invalid priority | Rejected | (your result) |
| Create task with invalid due date | Rejected | (your result) |
| Create task with invalid priority ("urgent") | Rejected | Passed |
| Create task with invalid due date | Rejected | Passed |