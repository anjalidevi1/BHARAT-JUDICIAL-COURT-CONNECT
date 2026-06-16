import os
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure

MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://127.0.0.1:27017/")
MONGODB_DB = os.getenv("MONGODB_DB", "bharatcourtconnect_app")

# Test connection with a very short timeout (100ms)
client = MongoClient(MONGODB_URL, serverSelectionTimeoutMS=100, connectTimeoutMS=100)
MONGO_AVAILABLE = False
try:
    client.admin.command('ping')
    MONGO_AVAILABLE = True
except Exception:
    pass

class MongoCollectionMock:
    def __init__(self, name):
        self.name = name

    def find_one(self, *args, **kwargs):
        raise ConnectionFailure("MongoDB is unavailable (mocked fast failure)")

    def find(self, *args, **kwargs):
        raise ConnectionFailure("MongoDB is unavailable (mocked fast failure)")

    def insert_one(self, *args, **kwargs):
        raise ConnectionFailure("MongoDB is unavailable (mocked fast failure)")

    def update_one(self, *args, **kwargs):
        raise ConnectionFailure("MongoDB is unavailable (mocked fast failure)")

    def count_documents(self, *args, **kwargs):
        return 0

if MONGO_AVAILABLE:
    # Reinitialize with standard timeouts
    client = MongoClient(MONGODB_URL, serverSelectionTimeoutMS=1000, connectTimeoutMS=1000)
    db = client[MONGODB_DB]
    users_collection = db["users"]
    judicial_docs_collection = db["judicial_docs"]
else:
    users_collection = MongoCollectionMock("users")
    judicial_docs_collection = MongoCollectionMock("judicial_docs")

