from typing import List
from app.domains.fee.repository import FeeRepository
from app.domains.fee.schemas import FeeDataPoint

class FeeService:
    def __init__(self):
        self.repo = FeeRepository()

    def get_fee_collection_trend(self, entity_id: int) -> List[FeeDataPoint]:
        data = self.repo.get_fee_trend(entity_id)
        return [FeeDataPoint(**item) for item in data]
