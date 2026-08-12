
include .env
export

.env:
	@echo ""
	@echo " WARNING:	postgres/.env not found - creating it from .env.example"
	@echo "				There are local development credentials. Edit postgres/.env to change them."
	@echo "				This might create conflicts with the ci.yml workflow"
	@cp .env.example .env

.PHONY: up down build restart logs ps shell psql migrate clean reset db-reset schema-diff up-build down-v migrate-down ci

# Start all services in detached mode
up:
	docker compose up -d

# Start all services with rebuilt images
up-build:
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
migrate:
	docker compose run --rm dbmate

# Roll back last migration (full shell string: it is the script passed to `sh -c`)
migrate-down:
	docker compose run --rm dbmate "dbmate rollback"

# Remove dangling image/network/volumes not used by any containers
clean:
	docker system prune -f

# Full reset: down + wipe volumes + wipe local logs
reset:
	docker compose down -v
	rm -rf logs/postgres/* logs/dbmate/*

# Full reset + Restart postgres and dbmate (will recreate the database from migration)
db-reset: reset
	docker compose up -d postgres
	docker compose run --rm dbmate

# Fail if the replay did not reproduce the commited dump (schema.sql)
schema-diff:
	git diff --exit-code HEAD -- db/schema.sql

ci: db-reset schema-diff