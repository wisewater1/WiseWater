all: build

deps:
	@echo "installing dependencies ..."
	@NODE_OPTIONS=--openssl-legacy-provider npm i --legacy-peer-deps

recover:
	@python ../tools/recover_ui.py

build: deps recover
	@echo "building ui ..."
	@node ./scripts/run-ng.js build
	@node ./scripts/publish-embedded.js



