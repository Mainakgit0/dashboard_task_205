from typing import List
from app.domains.dvs.repository import DVSRepository
from app.domains.dvs.schemas import DVSDataPoint

class DVSService:
    def __init__(self):
        self.repo = DVSRepository()

    def get_dvs_trend(self, course_id: int) -> List[DVSDataPoint]:
        data = self.repo.get_evaluation_trend(course_id)
        return [DVSDataPoint(**item) for item in data]
