# Database

MySQL, accessed through `src/lib/db/connection.ts`. There is no schema yet.

## Migrations

Add numbered SQL files to `database/migrations`, for example
`0001_create_enquiries.sql`.

- One change per file. Never edit a file that has been applied.
- Back up production first. MySQL commits most schema changes immediately, so a
  failed migration may not roll back.
- Note how to undo the change in a comment at the top.
- No customer data, credentials or dumps in this folder.

A migration tool will be chosen when the first schema is approved.
