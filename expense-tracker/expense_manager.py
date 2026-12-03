from typing import List, Dict, Any, Optional
from collections import defaultdict

import storage


class ExpenseManager:
    # Initialize and load expenses from storage
    def __init__(self, file_path: str = storage.DEFAULT_DATA_FILE) -> None:
        self.file_path = file_path
        self.expenses: List[Dict[str, Any]] = storage.load_expenses(self.file_path)

    # Calculate next unique expense ID
    def _next_id(self) -> int:
        if not self.expenses:
            return 1
        return max(expense["id"] for expense in self.expenses) + 1

    # Create, save, and return a new expense record
    def add_expense(self, amount: float, category: str, description: str, date: str) -> Dict[str, Any]:
        new_expense = {
            "id": self._next_id(),
            "date": date,
            "amount": round(float(amount), 2),
            "category": category.strip().title(),
            "description": description.strip(),
        }
        self.expenses.append(new_expense)
        storage.save_expenses(self.expenses, self.file_path)
        return new_expense

    # Fetch all expenses sorted by date
    def get_all_expenses(self) -> List[Dict[str, Any]]:
        return sorted(self.expenses, key=lambda expense: expense["date"])

    # Locate a specific expense by its unique ID
    def find_expense_by_id(self, expense_id: int) -> Optional[Dict[str, Any]]:
        for expense in self.expenses:
            if expense["id"] == expense_id:
                return expense
        return None

    # Delete an expense and update storage if found
    def delete_expense(self, expense_id: int) -> bool:
        expense = self.find_expense_by_id(expense_id)
        if expense is None:
            return False
        self.expenses.remove(expense)
        storage.save_expenses(self.expenses, self.file_path)
        return True

    # Sum the amounts of all recorded expenses
    def calculate_total(self) -> float:
        return round(sum(expense["amount"] for expense in self.expenses), 2)

    # Filter expenses by category name case-insensitively
    def search_by_category(self, category: str) -> List[Dict[str, Any]]:
        normalized_query = category.strip().lower()
        matches = [
            expense for expense in self.expenses
            if expense["category"].lower() == normalized_query
        ]
        return sorted(matches, key=lambda expense: expense["date"])

    # Aggregate total spending grouped by category
    def get_category_summary(self) -> Dict[str, float]:
        totals: Dict[str, float] = defaultdict(float)
        for expense in self.expenses:
            totals[expense["category"]] += expense["amount"]

        sorted_totals = {
            category: round(amount, 2)
            for category, amount in sorted(totals.items())
        }
        return sorted_totals