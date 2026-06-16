import sys
sys.path.insert(0, '.')
import os
import asyncio
import time
os.environ.setdefault("SECRET_KEY", "test")
os.environ.setdefault("MONGODB_URL", "mongodb://localhost")

from app.routes.innovation import _localize_doc_payload

async def main():
    payload = {
        "id": "SC-AADHAAR-2018-PUTTASWAMY-II",
        "title": "Aadhaar Judgment Case",
        "parties": "Puttaswamy v. Union of India",
        "official_source": "Supreme Court",
        "acts": ["Aadhaar Act 2016"],
        "sections": ["Section 57"],
        "summary": "English summary of Aadhaar",
        "full_summary": "English full summary of Aadhaar",
        "key_points": ["English point"],
        "judgment_sections": {
            "facts": "English facts",
            "issues": "English issues",
        }
    }
    
    print("Testing pre-seeded language (hi)...")
    start = time.time()
    res_hi = await _localize_doc_payload(dict(payload), "hi")
    print(f"Pre-seeded language took: {time.time() - start:.3f} seconds")
    print(f"Summary (hi): {res_hi.get('summary')[:100]}")
    
    print("\nTesting non-pre-seeded language (bn) which requires dynamic translation...")
    start = time.time()
    res_bn = await _localize_doc_payload(dict(payload), "bn")
    print(f"Non-pre-seeded language took: {time.time() - start:.3f} seconds")
    print(f"Summary (bn): {res_bn.get('summary')}")
    print(f"Title (bn): {res_bn.get('title')}")

if __name__ == '__main__':
    asyncio.run(main())
