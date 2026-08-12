-- migrate:up
ALTER TABLE member ALTER COLUMN age SET NOT NULL;

-- migrate:down
ALTER TABLE member ALTER COLUMN age DROP NOT NULL;

