from pydantic import BaseModel
from typing import List

class FeeDataPoint(BaseModel):
    date: str
    value: int
