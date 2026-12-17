### Defensive settings for make:
#     https://tech.davis-hansson.com/p/make/
SHELL:=bash
.ONESHELL:
.SHELLFLAGS:=-eu -o pipefail -O inherit_errexit -c
.SILENT:
.DELETE_ON_ERROR:
MAKEFLAGS+=--warn-undefined-variables
MAKEFLAGS+=--no-builtin-rules

CURRENT_DIR:=$(shell dirname $(realpath $(lastword $(MAKEFILE_LIST))))
GIT_FOLDER=$(CURRENT_DIR)/.git

# Settings of the repository, from repository.toml
REPOPLONE ?= uvx --prerelease=allow repoplone
REPOSITORY_SETTINGS := $(shell $(REPOPLONE) settings dump)
# $(call setting,<jq filter>): one value of the settings
setting = $(shell echo '$(REPOSITORY_SETTINGS)' | jq -r '$(1)')
# $(call component,<component name>,<key>): one value of a component
component = $(call setting,.components[] | select(.name == "$(1)") | .$(2))

PROJECT_NAME := $(call setting,.name)

IMAGE_NAME_PREFIX := $(call setting,.container_images_prefix)
VOLTO_IMAGE_NAME := $(call component,volto,image_name)
BACKEND_IMAGE_NAME := $(call component,backend,image_name)
IMAGE_TAG ?= latest

# The local stack of docker-compose.yml: its hostnames, and the frontends it
# starts, as profiles
export STACK_BASE_HOSTNAME ?= $(PROJECT_NAME).localhost
export STACK_VOLTO_HOSTNAME ?= $(STACK_BASE_HOSTNAME)
STACK_PROFILES ?= volto
# docker compose names the project, and its volume, without dots
COMPOSE_PROJECT_NAME := $(subst .,-,$(PROJECT_NAME))
COMPOSE := docker compose -f docker-compose.yml $(foreach profile,$(STACK_PROFILES),--profile $(profile))

# Environment variables to be exported
export PLONE_VERSION := $(call component,backend,base_package_version)
export VOLTO_VERSION := $(call component,volto,volto_version)

# We like colors
# From: https://coderwall.com/p/izxssa/colored-makefile-for-golang-projects
RED=`tput setaf 1`
GREEN=`tput setaf 2`
RESET=`tput sgr0`
YELLOW=`tput setaf 3`

.PHONY: all
all: install

# Add the following 'help' target to your Makefile
# And add help text after each target name starting with '\#\#'
.PHONY: help
help: ## This help message
	@grep -E '^[a-zA-Z0-9_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-30s\033[0m %s\n", $$1, $$2}'

.PHONY: debug-settings
debug-settings:  ## Debug settings
	@echo "Debug settings"
	@echo "PROJECT_NAME: $(PROJECT_NAME)"
	@echo "PLONE_VERSION: $(PLONE_VERSION)"
	@echo "VOLTO_VERSION: $(VOLTO_VERSION)"
	@echo "IMAGE_NAME_PREFIX: $(IMAGE_NAME_PREFIX)"
	@echo "VOLTO_IMAGE_NAME: $(VOLTO_IMAGE_NAME)"
	@echo "BACKEND_IMAGE_NAME: $(BACKEND_IMAGE_NAME)"

###########################################
# Volto frontend (port 3000)
###########################################
.PHONY: volto-install
volto-install:  ## Install the Volto frontend
	$(MAKE) -C "./volto/" install

.PHONY: volto-build
volto-build:  ## Build the Volto frontend
	$(MAKE) -C "./volto/" build

.PHONY: volto-start
volto-start:  ## Start the Volto frontend on port 3000
	$(MAKE) -C "./volto/" start

.PHONY: volto-test
volto-test:  ## Test the Volto add-on
	@echo "Test Volto"
	$(MAKE) -C "./volto/" ci-test

###########################################
# Backend: collective.casestudy
###########################################
.PHONY: backend-install
backend-install:  ## Create virtualenv and install Plone with collective.casestudy
	$(MAKE) -C "./backend/" install

.PHONY: backend-create-site
backend-create-site: ## Create a Plone site with collective.casestudy
	$(MAKE) -C "./backend/" create-site

.PHONY: backend-start
backend-start: ## Start Plone Backend on port 8080
	$(MAKE) -C "./backend/" start

.PHONY: backend-test
backend-test:  ## Test backend codebase
	@echo "Test backend"
	$(MAKE) -C "./backend/" test

.PHONY: backend-update-example-content
backend-update-example-content: ## Export the example content of the site into collective.casestudy
	$(MAKE) -C "./backend/" update-example-content

###########################################
# Environment
###########################################
.PHONY: install
install:  ## Install the backend and the Volto frontend
	@echo "Install Backend & Frontends"
	$(MAKE) backend-install
	$(MAKE) volto-install

.PHONY: clean
clean:  ## Clean installation
	@echo "Clean installation"
	$(MAKE) -C "./backend/" clean
	$(MAKE) -C "./volto/" clean

###########################################
# QA
###########################################
.PHONY: format
format:  ## Format codebase
	@echo "Format the codebase"
	$(MAKE) -C "./backend/" format
	$(MAKE) -C "./volto/" format

.PHONY: lint
lint:  ## Lint codebase
	@echo "Lint the codebase"
	$(MAKE) -C "./backend/" lint
	$(MAKE) -C "./volto/" lint

.PHONY: check
check:  format lint ## Lint and Format codebase

###########################################
# i18n
###########################################
.PHONY: i18n
i18n:  ## Update locales
	@echo "Update locales"
	$(MAKE) -C "./backend/" i18n
	$(MAKE) -C "./volto/" i18n

###########################################
# Documentation
###########################################
.PHONY: docs-install
docs-install:  ## Install the documentation's requirements, in the backend's virtual environment
	$(MAKE) -C "./docs/" install

.PHONY: docs-html
docs-html:  ## Build the documentation in docs/_build/html
	$(MAKE) -C "./docs/" html

.PHONY: docs-livehtml
docs-livehtml:  ## Build the documentation, and rebuild it on changes, at http://localhost:8050
	$(MAKE) -C "./docs/" livehtml

.PHONY: docs-screenshots
docs-screenshots:  ## Capture the documentation's screenshots; needs the backend and Volto running
	uv run --script docs/scripts/capture_screenshots.py

###########################################
# Testing
###########################################
.PHONY: test
test:  backend-test volto-test ## Test codebase

###########################################
# Container images
###########################################
.PHONY: build-images
build-images: backend-build-images  ## Build the container images of the backend and the Volto frontend
	@echo "Build"
	$(MAKE) -C "./volto/" build-image

.PHONY: backend-build-images
backend-build-images:  ## Build the container images of the backend: production, and acceptance
	@echo "Build the backend images"
	@DOCKER_BUILDKIT=1 docker build . -t $(BACKEND_IMAGE_NAME):$(IMAGE_TAG) -f backend/Dockerfile --build-arg PLONE_VERSION=$(PLONE_VERSION)
	@DOCKER_BUILDKIT=1 docker build . -t $(IMAGE_NAME_PREFIX)-acceptance:$(IMAGE_TAG) -f backend/Dockerfile.acceptance --build-arg PLONE_VERSION=$(PLONE_VERSION)

###########################################
# Local stack
###########################################
.PHONY: stack-build
stack-build:  ## Local Stack: Build the images from this checkout
	@echo "Build the images of the local Docker stack"
	@$(COMPOSE) build

.PHONY: stack-start
stack-start:  ## Local Stack: Start Services, with the published images (built if missing)
	@echo "Start local Docker stack"
	@$(COMPOSE) up -d
ifneq (,$(filter volto,$(STACK_PROFILES)))
	@echo "Now visit: http://$(STACK_VOLTO_HOSTNAME)"
endif

.PHONY: stack-create-site
stack-create-site:  ## Local Stack: Create the site Plone, with collective.casestudy
	@echo "Create a new site in the local Docker stack"
	@$(COMPOSE) run --rm backend ./docker-entrypoint.sh create-site

.PHONY: stack-status
stack-status:  ## Local Stack: Check Status
	@echo "Check the status of the local Docker stack"
	@$(COMPOSE) ps

.PHONY: stack-stop
stack-stop:  ## Local Stack: Stop Services
	@echo "Stop local Docker stack"
	@$(COMPOSE) stop

.PHONY: stack-rm
stack-rm:  ## Local Stack: Remove Services and Volumes
	@echo "Remove local Docker stack"
	@$(COMPOSE) down
	@echo "Remove local volume data"
	@docker volume rm $(COMPOSE_PROJECT_NAME)_vol-site-data

###########################################
# Acceptance
###########################################
.PHONY: acceptance-backend-start
# The Volto frontend runs its acceptance tests against the acceptance
# backend of the demo project, on port 55001.
acceptance-backend-start: ## Start the acceptance backend on port 55001
	@echo "Start acceptance backend"
	$(MAKE) -C "./volto/" acceptance-backend-start

.PHONY: acceptance-volto-dev-start
acceptance-volto-dev-start: ## Start the Volto frontend for acceptance tests
	@echo "Start acceptance Volto frontend"
	$(MAKE) -C "./volto/" acceptance-frontend-dev-start

.PHONY: acceptance-volto-test
acceptance-volto-test: ## Start the Volto acceptance tests (Playwright) in interactive mode
	@echo "Start Volto acceptance tests in interactive mode"
	$(MAKE) -C "./volto/" acceptance-test

############################################
# Storybook
############################################
# The Storybook of the Volto add-on, published with the documentation on
# GitHub Pages, under /storybook/.
STORYBOOK_BUILD_DIR := $(CURRENT_DIR)/.storybook-build

.PHONY: storybook-start
storybook-start: ## Start the Storybook of the Volto add-on on port 6006
	$(MAKE) -C "./volto/" storybook-start

.PHONY: storybook-build
storybook-build: ## Build the Storybook of the Volto add-on in .storybook-build
	@echo "$(GREEN)==> Build the Storybook$(RESET)"
	rm -rf $(STORYBOOK_BUILD_DIR)
	$(MAKE) -C "./volto/" storybook-build STORYBOOK_BUILD_DIR=$(STORYBOOK_BUILD_DIR)
