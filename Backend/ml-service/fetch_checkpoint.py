import hashlib
import os
from pathlib import Path
from huggingface_hub import hf_hub_download

filename = "best_vit_model.pth"
target = Path("models") / filename
expected = os.environ["MODEL_SHA256"].strip().lower()
if not target.is_file():
    hf_hub_download(repo_id=os.environ["HF_REPO"].strip(), filename=filename,
                    token=os.getenv("HF_TOKEN") or None, local_dir="models")
with target.open("rb") as source:
    if hashlib.file_digest(source, "sha256").hexdigest() != expected:
        raise SystemExit("Checkpoint mismatch. Verify HF_REPO and MODEL_SHA256.")
print("Model checkpoint verified.")
