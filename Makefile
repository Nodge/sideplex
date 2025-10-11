.PHONY: help lint fmt vet test build clean install-tools

# Default target
help:
	@echo "Available targets:"
	@echo "  make lint          - Run all linters (gofmt, go vet)"
	@echo "  make fmt           - Format Go code with gofmt"
	@echo "  make vet           - Run go vet"
	@echo "  make test          - Run tests with coverage"
	@echo "  make build         - Build the binary"
	@echo "  make clean         - Remove build artifacts"

# Format code
fmt:
	@echo "Running gofmt..."
	@gofmt -l -w .

# Check formatting
fmt-check:
	@echo "Checking code formatting..."
	@if [ -n "$$(gofmt -l .)" ]; then \
		echo "Go code is not formatted:"; \
		gofmt -d .; \
		exit 1; \
	fi

# Run go vet
vet:
	@echo "Running go vet..."
	@go vet ./...

# Run all linters
lint: fmt-check vet
	@echo "All linters passed!"

# Run tests
test:
	@echo "Running tests..."
	@go test -v -coverprofile=coverage.out -covermode=atomic ./...
	@go tool cover -func=coverage.out

# Run tests with coverage report
test-coverage: test
	@go tool cover -html=coverage.out -o coverage.html
	@echo "Coverage report generated: coverage.html"

# Build the binary
build:
	@echo "Building sideplex..."
	@go build -v -o sideplex ./cmd/sideplex
	@echo "Binary built: ./sideplex"

# Clean build artifacts
clean:
	@echo "Cleaning..."
	@rm -f sideplex coverage.out coverage.html
	@go clean

# Run all checks (lint + test)
check: lint test
	@echo "All checks passed!"

# CI target - runs everything that CI runs
ci: lint build test
	@echo "CI checks completed successfully!"
