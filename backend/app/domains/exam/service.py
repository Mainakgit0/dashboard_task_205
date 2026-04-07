from app.domains.exam.repository import ExamRepository
from app.domains.exam.schemas import ExamStockResponse

class ExamService:
    def __init__(self):
        self.repo = ExamRepository()

    def get_exam_stock(self, item_id: int) -> ExamStockResponse:
        stock_value = self.repo.get_stock_by_id(item_id)
        return ExamStockResponse(value=stock_value, min=0, max=100)
