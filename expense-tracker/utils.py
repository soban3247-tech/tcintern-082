from datetime import datetime

# Single date format used throughout the app
DATE_FORMAT = "%Y-%m-%d"


# Return current date as a string
def get_today_str() -> str:
    return datetime.now().strftime(DATE_FORMAT)


# Validate whether a text string fits the expected date pattern
def is_valid_date(date_str: str) -> bool:
    try:
        datetime.strptime(date_str, DATE_FORMAT)
        return True
    except ValueError:
        return False


# Loop input requests until input contains characters
def prompt_non_empty(prompt_text: str) -> str:
    while True:
        value = input(prompt_text).strip()
        if value:
            return value
        print("This field cannot be empty. Please try again.")


# Force numeric inputs to be greater than zero
def prompt_positive_amount(prompt_text: str = "Amount: $") -> float:
    while True:
        raw_value = input(prompt_text).strip()
        try:
            amount = float(raw_value)
            if amount <= 0:
                print("Amount must be a positive number. Please try again.")
                continue
            return round(amount, 2)
        except ValueError:
            print("Invalid number. Please enter a numeric amount (e.g., 25.50).")


# Collect date strings and handle empty returns as current date
def prompt_date(prompt_text: str = "Date (YYYY-MM-DD, leave blank for today): ") -> str:
    while True:
        raw_value = input(prompt_text).strip()
        if not raw_value:
            return get_today_str()
        if is_valid_date(raw_value):
            return raw_value
        print("Invalid date format. Please use YYYY-MM-DD (e.g., 2026-07-17).")


# Match user options against a list of valid menu inputs
def prompt_menu_choice(valid_choices: list, prompt_text: str = "Choose an option: ") -> str:
    while True:
        choice = input(prompt_text).strip()
        if choice in valid_choices:
            return choice
        print(f"Invalid option. Please choose one of: {', '.join(valid_choices)}")


# Formats raw floating numbers to standard currency layout
def format_currency(amount: float) -> str:
    return f"${amount:,.2f}"


# Generate uniform layout containers for text sections
def print_header(title: str, width: int = 60) -> None:
    print("=" * width)
    print(f"{title.center(width)}")
    print("=" * width)