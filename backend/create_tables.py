from database import engine, Base
from models import Memory


print("Creating Zenviq database tables...")

Base.metadata.create_all(bind=engine)

print("✅ Zenviq tables created successfully.")