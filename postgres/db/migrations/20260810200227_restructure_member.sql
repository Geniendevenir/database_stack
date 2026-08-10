-- migrate:up
ALTER TABLE member ADD PRIMARY KEY (id);
ALTER TABLE member ALTER COLUMN name SET NOT NULL;
ALTER TABLE member DROP COLUMN age;
CREATE TYPE member_status AS ENUM ('community', 'active', 'alumni', 'board', 'blackholed');
ALTER TABLE member ADD COLUMN status member_status NOT NULL DEFAULT 'community';
ALTER TABLE member ADD COLUMN points integer CHECK (points >= 0) DEFAULT 0;


-- migrate:down
ALTER TABLE member DROP COLUMN points;
ALTER TABLE member DROP COLUMN status;
DROP TYPE member_status;
ALTER TABLE member ADD COLUMN age integer;
ALTER TABLE member ALTER COLUMN name DROP NOT NULL;
ALTER TABLE member DROP CONSTRAINT member_pkey;
