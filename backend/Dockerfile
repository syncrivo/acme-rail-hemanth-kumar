FROM python:3.13-slim

WORKDIR /app

# Install uv for dependency management
RUN pip install --no-cache-dir uv

# Copy dependency files (including lock file)
COPY pyproject.toml ./

# First-time bootstrap: create lockfile, then sync
RUN uv lock && uv sync

# Copy application code
COPY app ./app

# Expose port
EXPOSE 8000

# Run the application
CMD [".venv/bin/uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
