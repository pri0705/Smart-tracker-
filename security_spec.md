# Security Specification - Smart Task Manager

## Data Invariants
- A task must have a title (min 1, max 100 chars).
- A task must belong to a specific user (userId matches auth.uid).
- A task must have a priority ('low', 'medium', 'high').
- `createdAt` is immutable.
- `updatedAt` must be set to the server timestamp on every update.
- Users can only read and write their own tasks.

## The Dirty Dozen Payloads
1. **Identity Spoofing**: Attempt to create a task with `userId` of another user.
2. **Identity Spoofing (Update)**: Attempt to change `userId` of an existing task.
3. **Integrity Breach**: Create a task without a title.
4. **Integrity Breach**: Create a task with a title larger than 100 characters.
5. **State Shortcutting**: Bypass `createdAt` requirements.
6. **Malicious Enum**: Set `priority` to 'urgent' (not in enum).
7. **Unauthorized Write**: Update a task belonging to another user.
8. **Unauthorized Read**: List tasks belonging to another user.
9. **Illegal Deletion**: Delete a task belonging to another user.
10. **Ghost Field**: Add `isAdmin: true` to a task document.
11. **Poisoned ID**: Use a 1MB string as a category.
12. **Timestamp Fraud**: Set `createdAt` to a past date instead of server timestamp.

## Test Runner (Conceptual)
All tests should verify that the above payloads return `PERMISSION_DENIED` when attempted by a non-owner or if data invariants are violated.
