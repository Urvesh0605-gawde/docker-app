FROM python:3.8-slim-buster

# Set working directory
WORKDIR /app

# Copy requirements first (for caching)
COPY requirements.txt /app/requirements.txt

RUN pip install --no-cache-dir -r /app/requirements.txt

# Copy all backend source code into /app
COPY . /app

# Run Python app
ENTRYPOINT ["python", "app.py"]
