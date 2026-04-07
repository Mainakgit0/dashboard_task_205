from pydantic import BaseModel
from typing import List

class DVSDataPoint(BaseModel):
    date: str
    value: int
