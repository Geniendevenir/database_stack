-- migrate:up
ALTER TABLE member RENAME COLUMN id TO member_id;
ALTER TABLE member ALTER COLUMN member_id DROP DEFAULT;
ALTER TABLE member ALTER COLUMN member_id TYPE uuid using gen_random_uuid();
ALTER TABLE member ALTER COLUMN member_id SET DEFAULT gen_random_uuid();
DROP SEQUENCE member_id_seq;

-- migrate:down
CREATE SEQUENCE member_id_seq;

ALTER TABLE member ALTER COLUMN member_id DROP DEFAULT;
ALTER TABLE member ALTER COLUMN member_id TYPE integer USING nextval('member_id_seq');
ALTER TABLE member ALTER COLUMN member_id SET DEFAULT nextval('member_id_seq');
ALTER TABLE member RENAME COLUMN member_id TO id;

ALTER SEQUENCE member_id_seq OWNED BY member.id;