from typing import List, Dict, Any

class DVSRepository:
    def get_evaluation_trend(self, course_id: int) -> List[Dict[str, Any]]:
        # Mocking the evaluation trend
        mock_data = {
            2: [
                {"date": "2023-01", "value": 120},
                {"date": "2023-02", "value": 150},
                {"date": "2023-03", "value": 180},
                {"date": "2023-04", "value": 200},
                {"date": "2023-05", "value": 170},
            ]
        }
        return mock_data.get(course_id, [
            {"date": "2023-01", "value": 50},
            {"date": "2023-02", "value": 60}
        ])
