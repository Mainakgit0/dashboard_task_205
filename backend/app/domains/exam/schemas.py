from pydantic import BaseModel

class ExamStockResponse(BaseModel):
    value: int
    min: int = 0
    max: int = 100
