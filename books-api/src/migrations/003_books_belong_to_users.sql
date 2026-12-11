-- 003: every book has no owner.

-- the books created before accounts existed have no owner. In this project
-- they are test data, so we delete them. A real project would assign them
-- to something first, then add the rul.
DELETE FROM books;

ALTER TABLE books ADD COLUMN user_id integer NOT NULL REFERENCES users (id);

-- A slug only has to be unique isnde one user's library.
ALTER TABLE books DROP CONSTRAINT books_slug_key;
ALTER TABLE books ADD CONSTRAINT books_user_id_slug_key UNIQUE (user_id, slug);