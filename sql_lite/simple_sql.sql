CREATE TABLE member (
	-- No Built in UUID in SQL
	-- Pretty Hard to not allow the user to input a value.
	id 		TEXT PRIMARY KEY DEFAULT (hex(randomblob(16))),
	name 	VARCHAR(50) NOT NULL,
	current_status TEXT NOT NULL DEFAULT 'community'
					CHECK (current_status IN ('active', 'community', 'board', 'alumni'))
);

CREATE TABLE department (
	id		TEXT PRIMARY KEY DEFAULT (hex(randomblob(16))),
	name	VARCHAR(25) NOT NULL UNIQUE
);

-- Junction Table that links the primary keys of both table
CREATE TABLE department_membership (
	member_id	TEXT NOT NULL,
	department_id TEXT NOT NULL,

	FOREIGN KEY (member_id) REFERENCES member(id) ON DELETE CASCADE,
	FOREIGN KEY (department_id) REFERENCES department(id) ON DELETE CASCADE,

	-- Composite Primary prevents a student from enrolling in the same department twice
	PRIMARY KEY (member_id, department_id)
);

CREATE TABLE authority_assignment (
	member_id	TEXT NOT NULL,
	department_id TEXT,
	position	TEXT NOT NULL DEFAULT 'member'
				CHECK (position IN ('member', 'director', 'vp', 'president')),

	FOREIGN KEY (member_id) REFERENCES member(id) ON DELETE CASCADE,
	FOREIGN KEY (department_id) REFERENCES department(id) ON DELETE CASCADE,

	PRIMARY KEY (member_id, department_id)
);

CREATE TABLE initative_department (
	initiative_id 	TEXT PRIMARY KEY UNIQUE DEFAULT (hex(randomblob(16))),
	department_id 	TEXT NOT NULL,
	name			VARCHAR(25) NOT NULL UNIQUE,
	description		TEXT NOT NULL,

	FOREIGN KEY (department_id) REFERENCES department(id) ON DELETE CASCADE
);