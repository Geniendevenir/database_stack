
include .env
export

.PHONY: up down build restart logs ps shell psql migrate clean reset

# Start all services in detached mode
up:
	docker compose up -d

# Start all services with rebuilt images
up-build:
	dokcer compose up -d --build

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
migrate:
	docker compose run --rm dbmate up

# Roll back last migration
migrate-down:
	docker compose run --rm dbmate rollback

# Remove dangling image/network/volumes not used by any containers
clean:
	docker system prune -f

# Full reset: down + wipe volumes + wipe local logs
reset:
	docker compose down -v
	rm -rf logs/postgres/* logs/dbmate/*