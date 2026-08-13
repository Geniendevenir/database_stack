
include .env
export

.env:
	@echo ""
	@echo " WARNING:	postgres/.env not found - creating it from .env.example"
	@echo "				There are local development credentials. Edit postgres/.env to change them."
	@echo "				This might create conflicts with the ci.yml workflow"
	@cp .env.example .env

.PHONY: up down build restart logs ps shell psql migrate clean reset db-reset schema-diff up-build down-v migrate-down ci logs-dirs

# Create the bind-mount sources for the container logs before anything starts.
# Docker creates a missing bind-mount source as root:root 755, and postgres runs
# its server as uid 999, so logging_collector cannot open /app/logs/postgres.log
# and the server exits with FATAL "Permission denied". The mode matters as much as
# the directory: the owner is whoever runs make (uid 1001 on a CI runner), never 999.
# This is invisible locally when Docker uses userns-remap, which maps the container
# user onto the host user; a CI runner has no such mapping.
logs-dirs:
	@mkdir -p logs/postgres logs/dbmate
	@chmod 777 logs/postgres logs/dbmate

# Start all services in detached mode
up: logs-dirs
	docker compose up -d

# Start all services with rebuilt images
up-build: logs-dirs
	docker compose up -d --build

# Stop and remove the containers (keep volumes)
down:
	docker compose down

# Stop and removeboth containers and volumes
down-v:
	docker compose down -v

# Build/rebuild images without starting
build:
	docker compose build

# Restart all services
restart:
	docker compose restart

# Tail logs from all services
logs:
	docker compose logs -f

# Tail logs from one service, e.g. make logs-one SERVICE=postgres
logs-one:
	docker compose logs -f $(SERVICE)

# List running containers for this project
ps:
	docker compose ps

# Open a shell inside a container, e.g. make shell SERVICE=postgres
shell:
	docker compose exec -it $(SERVICE) sh

# Open psql directly
psql:
	docker compose exec postgres psql -U postgres -d ${POSTGRES_DB}

# Run dbmate migration (delete the sleeping dbmate containers)
# No args: the service's entrypoint is `sh -c`, so any argument would REPLACE the
# whole command string. The default command already runs `dbmate --wait up`.
migrate: logs-dirs
	docker compose run --rm dbmate

# Roll back last migration (full shell string: it is the script passed to `sh -c`)
migrate-down:
	docker compose run --rm dbmate "dbmate rollback"

# Add a new migration layer and give it a name (e.g. make migrate-new NAME=modify_table)
# Full shell string: it is the script passed to `sh -c`, so separate words would
# become $0/$1 instead of arguments to dbmate.
migrate-add:
	@if [ -z "$(NAME)" ]; then \
		echo "Error: NAME is required. Usage: make migrate-add NAME=migration_name"; \
		exit 1; \
	fi
	docker compose run --rm dbmate "dbmate new $(NAME)"

# Remove dangling image/network/volumes not used by any containers
clean:
	docker system prune -f

# Full reset: down + wipe volumes + wipe local logs
reset:
	docker compose down -v
	rm -rf logs/postgres/* logs/dbmate/*

# Full reset + Restart postgres and dbmate (will recreate the database from migration)
db-reset: reset logs-dirs
	docker compose up -d postgres
	docker compose run --rm dbmate

# Fail if the replay did not reproduce the commited dump (schema.sql)
schema-diff:
	git diff --exit-code HEAD -- db/schema.sql

ci: db-reset schema-diff