CREATE TABLE member (
	id		serial,
	name	text,
	age		numeric CONSTRAINT only_adults CHECK (age > 18)
);