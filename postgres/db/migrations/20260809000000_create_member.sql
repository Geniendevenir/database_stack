-- migrate:up
CREATE TABLE member (
	id serial,
	name text,
	age numeric CONSTRAINT only_adults CHECK (age > 18)
);

-- migrate:down
DROP TABLE member;