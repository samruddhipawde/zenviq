from sqlalchemy import Column, Integer, Text, DateTime
from sqlalchemy.sql import func

from database import Base


# =========================================================
# MEMORY MODEL
# =========================================================

class Memory(Base):

    __tablename__ = "memories"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    content = Column(
        Text,
        nullable=False
    )

    created_at = Column(
        DateTime,
        server_default=func.now(),
        nullable=False
    )