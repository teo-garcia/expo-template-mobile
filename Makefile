.DEFAULT_GOAL := help
.PHONY: help dev build start check check-fast lint-ts-fast lint-es-fast lint-es lint-es-check lint-ts format format-check test test-tooling test-watch coverage docker-dev dev-android dev-ios dev-web build-android build-ios deps-check doctor

help: ## Show available commands
	@awk 'BEGIN {FS = ":.*## "} /^[a-zA-Z0-9_-]+:.*## / {printf "%-20s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

dev: ## Start the development server
	pnpm dev

build: ## Build the application
	pnpm build

start: ## Start the application
	pnpm start

check-fast: ## Check types and lint with local caches
	$(MAKE) -j2 lint-ts-fast lint-es-fast

lint-ts-fast:
	node_modules/.bin/tsc --noEmit --incremental --tsBuildInfoFile node_modules/.cache/types.tsbuildinfo

lint-es-fast:
	node_modules/.bin/eslint . --cache --cache-location node_modules/.cache/eslint/ --cache-strategy content

check: ## Run the project checks
	pnpm check

lint-es: ## Lint and fix
	pnpm lint:es

lint-es-check: ## Check lint
	pnpm lint:es:check

lint-ts: ## Check types
	pnpm lint:ts

format: ## Format files
	pnpm format

format-check: ## Check formatting
	pnpm format:check

test: ## Run tests
	pnpm test

test-tooling: ## Run tooling tests
	pnpm test:tooling

test-watch: ## Run tests in watch mode
	pnpm test:watch

coverage: ## Run tests with coverage
	pnpm coverage

docker-dev: ## Start the development stack
	pnpm docker:dev

dev-android: ## Start Android development
	pnpm dev:android

dev-ios: ## Start iOS development
	pnpm dev:ios

dev-web: ## Start web development
	pnpm dev:web

build-android: ## Build for Android
	pnpm build:android

build-ios: ## Build for iOS
	pnpm build:ios

deps-check: ## Check dependencies
	pnpm deps:check

doctor: ## Check Expo setup
	pnpm doctor
