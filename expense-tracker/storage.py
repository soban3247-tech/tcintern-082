import json
import os
from typing import List, Dict, Any

# Default path for the expense data file
DEFAULT_DATA_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "expenses.json")


class StorageError(Exception):
    # Raised when the expense data file cannot be read or written
    pass


# Initialize the data file with an empty list if missing
def ensure_data_file_exists(file_path: str = DEFAULT_DATA_FILE) -> None:
    if not os.path.exists(file_path):
        try:
            with open(file_path, "w", encoding="utf-8") as new_file:
                json.dump([], new_file, indent=4)
        except OSError as error:
            raise StorageError(f"Could not create data file '{file_path}': {error}") from error


# Read and parse the expense list from the JSON file
def load_expenses(file_path: str = DEFAULT_DATA_FILE) -> List[Dict[str, Any]]:
    ensure_data_file_exists(file_path)

    try:
        with open(file_path, "r", encoding="utf-8") as data_file:
            content = data_file.read().strip()
            if not content:
                return []
            expenses = json.loads(content)
            if not isinstance(expenses, list):
                return []
            return expenses
    except (OSError, json.JSONDecodeError):
        # Return empty list on read failure or corruption to avoid crashing
        return []


# Write the list of expenses back to the JSON file
def save_expenses(expenses: List[Dict[str, Any]], file_path: str = DEFAULT_DATA_FILE) -> None:
    try:
        with open(file_path, "w", encoding="utf-8") as data_file:
            json.dump(expenses, data_file, indent=4)
    except OSError as error:
        raise StorageError(f"Could not save data to '{file_path}': {error}") from error