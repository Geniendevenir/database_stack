-- migrate:up
ALTER TABLE member ALTER COLUMN age SET NOT NULL;

-- migrate:down

