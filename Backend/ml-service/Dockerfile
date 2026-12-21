FROM python:3.11-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 HF_HUB_DISABLE_XET=1
WORKDIR /srv
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt && python -c "import torch, torchvision, cv2, flask, huggingface_hub"
RUN useradd -m inference && mkdir models && chown inference models
COPY app.py model.py fetch_checkpoint.py ./
USER inference
CMD ["sh","-c","python fetch_checkpoint.py && exec gunicorn --bind 0.0.0.0:${PORT:-10000} --workers 1 --timeout 240 --preload app:app"]
