from fastapi import APIRouter, Depends
from typing import List
from app.domains.dvs.schemas import DVSDataPoint
from app.domains.dvs.service import DVSService

router = APIRouter()

def get_dvs_service():
    return DVSService()

@router.get("/{course_id}", response_model=List[DVSDataPoint])
def get_dvs_evaluation_trend(course_id: int, service: DVSService = Depends(get_dvs_service)):
    return service.get_dvs_trend(course_id)
