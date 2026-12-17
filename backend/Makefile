### Defensive settings for make:
#     https://tech.davis-hansson.com/p/make/
SHELL:=bash
.ONESHELL:
.SHELLFLAGS:=-xeu -o pipefail -O inherit_errexit -c
.SILENT:
.DELETE_ON_ERROR:
MAKEFLAGS+=--warn-undefined-variables
MAKEFLAGS+=--no-builtin-rules

# We like colors
# From: https://coderwall.com/p/izxssa/colored-makefile-for-golang-projects
RED=`tput setaf 1`
GREEN=`tput setaf 2`
RESET=`tput sgr0`
YELLOW=`tput setaf 3`

# Python checks
UV?=uv

# installed?
ifeq (, $(shell which $(UV) ))
  $(error "UV=$(UV) not found in $(PATH)")
endif

PLONE_SITE_ID=Plone
BACKEND_FOLDER=$(shell dirname $(realpath $(firstword $(MAKEFILE_LIST))))
REPOSITORY_FOLDER=$(realpath $(BACKEND_FOLDER)/..)

# The demo project in this folder, and the add-on it installs
PACKAGE_NAME := demo
ADDON_NAME := collective.casestudy
ADDON_FOLDER := $(REPOSITORY_FOLDER)/packages/collective-casestudy
EXAMPLE_CONTENT_FOLDER := $(ADDON_FOLDER)/src/collective/casestudy/setuphandlers/examplecontent

# The virtual environment is at the root of the repository
VENV_FOLDER=$(REPOSITORY_FOLDER)/.venv
export VIRTUAL_ENV=$(VENV_FOLDER)
BIN_FOLDER=$(VENV_FOLDER)/bin

# Environment variables to be exported
export PYTHONWARNINGS := ignore
export PYTHON_VERSION := 3.12
export PLONE_VERSION := $(shell cat $(BACKEND_FOLDER)/version.txt)
export DOCKER_BUILDKIT := 1

# The image of the `backend` app, from repository.toml
REPOPLONE ?= uvx --prerelease=allow repoplone
IMAGE_NAME_PREFIX := $(shell $(REPOPLONE) settings dump | jq -r '.apps[] | select(.name == "backend") | .image_name')
IMAGE_TAG=latest
IMAGE_NAME=$(IMAGE_NAME_PREFIX):$(IMAGE_TAG)

ifdef CI
UV_VENV_ARGS :=
else
UV_VENV_ARGS := --python=$(PYTHON_VERSION)
endif


all: install

# Add the following 'help' target to your Makefile
# And add help text after each target name starting with '\#\#'
.PHONY: help
help: ## This help message
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-30s\033[0m %s\n", $$1, $$2}'


.PHONY: debug-settings
debug-settings:  ## Debug settings
	@echo "PLONE_VERSION: $(PLONE_VERSION)"
	@echo "PACKAGE_NAME: $(PACKAGE_NAME)"
	@echo "ADDON_NAME: $(ADDON_NAME)"
	@echo "ADDON_FOLDER: $(ADDON_FOLDER)"
	@echo "VENV_FOLDER: $(VENV_FOLDER)"
	@echo "IMAGE_NAME: $(IMAGE_NAME)"


requirements-mxdev.txt: pyproject.toml mx.ini version.txt ## Generate constraints file
	@echo "$(GREEN)==> Generate constraints file$(RESET)"
	@echo '-c https://dist.plone.org/release/$(PLONE_VERSION)/constraints.txt' > requirements.txt
	@uvx 'mxdev[uv]' -c mx.ini

$(VENV_FOLDER): requirements-mxdev.txt ## Install dependencies
	@echo "$(GREEN)==> Install environment$(RESET)"
	@if [[ -d "$(VENV_FOLDER)" ]]; then echo "$(YELLOW)==> Environment already exists at $(VENV_FOLDER)$(RESET)"; else uv venv $(UV_VENV_ARGS) $(VENV_FOLDER); fi
	@uv pip install -r requirements-mxdev.txt

.PHONY: sync
sync: $(VENV_FOLDER) ## Sync project dependencies
	@echo "$(GREEN)==> Sync project dependencies$(RESET)"
	@uv pip install -r requirements-mxdev.txt

# The docs extra stays out of mxdev: on Plone 6.1, the constraints pin a
# markdown-it-py that no myst-parser accepts.
.PHONY: install-docs
install-docs: $(VENV_FOLDER) ## Install what ../docs needs to build, in the same virtual environment
	@echo "$(GREEN)==> Install the documentation requirements$(RESET)"
	@uv pip install -c constraints-mxdev.txt -e '.[docs]'

instance/etc/zope.ini instance/etc/zope.conf: instance.yaml ## Create instance configuration
	@echo "$(GREEN)==> Create instance configuration$(RESET)"
	@uvx cookiecutter -f --no-input -c 3.1.0 --config-file instance.yaml gh:plone/cookiecutter-zope-instance

.PHONY: config
config: instance/etc/zope.ini

.PHONY: install
install: $(VENV_FOLDER) config ## Install Plone and dependencies

.PHONY: clean
clean: ## Clean installation and instance
	@echo "$(RED)==> Cleaning environment and build$(RESET)"
	@rm -rf $(VENV_FOLDER) pyvenv.cfg .installed.cfg instance/etc .pytest_cache .ruff_cache constraints* requirements*

.PHONY: remove-data
remove-data: ## Remove all content
	@echo "$(RED)==> Removing all content$(RESET)"
	rm -rf $(VENV_FOLDER) instance/var

.PHONY: start
start: $(VENV_FOLDER) instance/etc/zope.ini ## Start a Plone instance on localhost:8080
	@$(BIN_FOLDER)/runwsgi instance/etc/zope.ini

.PHONY: console
console: $(VENV_FOLDER) instance/etc/zope.ini ## Start a console into a Plone instance
	@$(BIN_FOLDER)/zconsole debug instance/etc/zope.conf

.PHONY: create-site
create-site: $(VENV_FOLDER) instance/etc/zope.ini ## Create a new site from scratch
	@$(BIN_FOLDER)/zconsole run instance/etc/zope.conf ./scripts/create_site.py

# Example Content
.PHONY: update-example-content
update-example-content: $(VENV_FOLDER) ## Export the example content of the site into the add-on
	@echo "$(GREEN)==> Export example content into $(EXAMPLE_CONTENT_FOLDER) $(RESET)"
	if [ -d $(EXAMPLE_CONTENT_FOLDER)/content ]; then rm -r "$(EXAMPLE_CONTENT_FOLDER)"/* ;fi
	@$(BIN_FOLDER)/plone-exporter instance/etc/zope.conf $(PLONE_SITE_ID) $(EXAMPLE_CONTENT_FOLDER)

# QA
# Each tool runs inside the folder it checks: ruff resolves the globs of
# `per-file-ignores` against the current directory, not the config file.
.PHONY: lint
lint: ## Check the demo and the add-on against Plone standards, without changing them (make format fixes them)
	@echo "$(GREEN)==> Lint codebase$(RESET)"
	@for folder in $(BACKEND_FOLDER) $(ADDON_FOLDER); do \
		echo "$(GREEN)==> Lint $${folder}$(RESET)"; \
		(cd $${folder} && \
			uvx ruff@latest check --no-fix . && \
			uvx ruff@latest format --check . && \
			uvx pyroma@latest -d . && \
			uvx check-python-versions@latest . && \
			uvx zpretty@latest --check src) || exit 1; \
	done

.PHONY: format
format: ## Check and fix the demo and the add-on according to Plone standards
	@echo "$(GREEN)==> Format codebase$(RESET)"
	@for folder in $(BACKEND_FOLDER) $(ADDON_FOLDER); do \
		echo "$(GREEN)==> Format $${folder}$(RESET)"; \
		(cd $${folder} && \
			uvx ruff@latest check --select I --fix . && \
			uvx ruff@latest format . && \
			uvx zpretty@latest -i src) || exit 1; \
	done

# i18n
.PHONY: i18n
i18n: $(VENV_FOLDER) ## Update the locales of the add-on
	@echo "$(GREEN)==> Updating locales$(RESET)"
	@$(BIN_FOLDER)/python -m $(ADDON_NAME).locales

# Tests
.PHONY: test
test: test-addon test-demo ## Run the tests of the add-on and of the demo project

.PHONY: test-addon
test-addon: $(VENV_FOLDER) ## Run the tests of the add-on
	@echo "$(GREEN)==> Test $(ADDON_NAME)$(RESET)"
	@(cd $(ADDON_FOLDER) && $(BIN_FOLDER)/pytest)

.PHONY: test-demo
test-demo: $(VENV_FOLDER) ## Run the tests of the demo project
	@echo "$(GREEN)==> Test $(PACKAGE_NAME)$(RESET)"
	@$(BIN_FOLDER)/pytest

# Acceptance
ACCEPTANCE_LAYER ?= $(PACKAGE_NAME).testing.ACCEPTANCE_TESTING
# Other ports let a second acceptance server run next to this one
ACCEPTANCE_PORT ?= 55001
ACCEPTANCE_LISTENER_PORT ?= 49999

.PHONY: acceptance-backend-start
acceptance-backend-start: $(VENV_FOLDER) ## Start the acceptance server of the frontends' tests on port 55001
	ZSERVER_HOST=0.0.0.0 ZSERVER_PORT=$(ACCEPTANCE_PORT) LISTENER_PORT=$(ACCEPTANCE_LISTENER_PORT) $(BIN_FOLDER)/robot-server $(ACCEPTANCE_LAYER)

.PHONY: test-coverage
test-coverage: $(VENV_FOLDER) ## Run the tests of the add-on with coverage, then the tests of the demo project
	@echo "$(GREEN)==> Test $(ADDON_NAME), with coverage$(RESET)"
	@(cd $(ADDON_FOLDER) && $(BIN_FOLDER)/pytest --cov=$(ADDON_NAME) --cov-report term-missing)
	@echo "$(GREEN)==> Test $(PACKAGE_NAME)$(RESET)"
	@$(BIN_FOLDER)/pytest

# Container images, built from the root of the repository
.PHONY: build-image
build-image:  ## Build the container image of the backend
	@docker build $(REPOSITORY_FOLDER) -t $(IMAGE_NAME) -f Dockerfile --build-arg PLONE_VERSION=$(PLONE_VERSION)

.PHONY: acceptance-image-build
acceptance-image-build:  ## Build the container image of the acceptance server
	@docker build $(REPOSITORY_FOLDER) -t $(IMAGE_NAME_PREFIX)-acceptance:$(IMAGE_TAG) -f Dockerfile.acceptance --build-arg PLONE_VERSION=$(PLONE_VERSION)
