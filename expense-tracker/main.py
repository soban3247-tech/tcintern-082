from expense_manager import ExpenseManager
import utils

MENU_TEXT = """
=========================
 Expense Tracker
=========================

1. Add Expense
2. View Expenses
3. Delete Expense
4. Calculate Total
5. Search by Category
6. Category Summary
7. Exit
"""

VALID_MENU_CHOICES = [str(number) for number in range(1, 8)]


# Format and display expenses in a structured table
def print_expense_table(expenses: list) -> None:
    if not expenses:
        print("No expenses to display.\n")
        return

    header = f"{'ID':<5}{'Date':<12}{'Amount':<12}{'Category':<15}{'Description':<30}"
    print(header)
    print("-" * len(header))
    for expense in expenses:
        print(
            f"{expense['id']:<5}"
            f"{expense['date']:<12}"
            f"{utils.format_currency(expense['amount']):<12}"
            f"{expense['category']:<15}"
            f"{expense['description']:<30}"
        )
    print()


# Collect details and insert a new expense
def handle_add_expense(manager: ExpenseManager) -> None:
    print("\n--- Add Expense ---")
    amount = utils.prompt_positive_amount("Amount: $")
    category = utils.prompt_non_empty("Category: ")
    description = utils.prompt_non_empty("Description: ")
    date = utils.prompt_date()

    new_expense = manager.add_expense(amount, category, description, date)
    print(f"\nExpense added successfully (ID: {new_expense['id']}).\n")


# Display the full list of tracked expenses
def handle_view_expenses(manager: ExpenseManager) -> None:
    print("\n--- All Expenses ---")
    print_expense_table(manager.get_all_expenses())


# Confirm and remove a specific expense by ID
def handle_delete_expense(manager: ExpenseManager) -> None:
    print("\n--- Delete Expense ---")
    if not manager.expenses:
        print("There are no expenses to delete.\n")
        return

    raw_id = input("Enter the ID of the expense to delete: ").strip()
    try:
        expense_id = int(raw_id)
    except ValueError:
        print("Invalid ID. Please enter a whole number.\n")
        return

    expense = manager.find_expense_by_id(expense_id)
    if expense is None:
        print(f"No expense found with ID {expense_id}.\n")
        return

    print(
        f"About to delete: [{expense['id']}] {expense['date']} - "
        f"{utils.format_currency(expense['amount'])} - "
        f"{expense['category']} - {expense['description']}"
    )
    confirmation = input("Are you sure you want to delete this expense? (y/n): ").strip().lower()
    if confirmation == "y":
        manager.delete_expense(expense_id)
        print("Expense deleted successfully.\n")
    else:
        print("Deletion cancelled.\n")


# Print the running grand total of all expenses
def handle_calculate_total(manager: ExpenseManager) -> None:
    print("\n--- Total Expenses ---")
    total = manager.calculate_total()
    print(f"Total spent: {utils.format_currency(total)}\n")


# Show filtered results based on a target category name
def handle_search_by_category(manager: ExpenseManager) -> None:
    print("\n--- Search by Category ---")
    category = utils.prompt_non_empty("Enter category to search: ")
    matches = manager.search_by_category(category)
    if not matches:
        print(f"No expenses found in category '{category}'.\n")
        return
    print_expense_table(matches)


# Print spending summaries grouped by individual categories
def handle_category_summary(manager: ExpenseManager) -> None:
    print("\n--- Category Summary ---")
    summary = manager.get_category_summary()
    if not summary:
        print("No expenses recorded yet.\n")
        return

    for category, total in summary.items():
        print(f"{category:<15}{utils.format_currency(total):>10}")
    print("-" * 25)
    grand_total = manager.calculate_total()
    print(f"{'Total':<15}{utils.format_currency(grand_total):>10}\n")


# Start and manage the core application workflow loop
def run() -> None:
    manager = ExpenseManager()

    menu_actions = {
        "1": handle_add_expense,
        "2": handle_view_expenses,
        "3": handle_delete_expense,
        "4": handle_calculate_total,
        "5": handle_search_by_category,
        "6": handle_category_summary,
    }

    while True:
        print(MENU_TEXT)
        choice = utils.prompt_menu_choice(VALID_MENU_CHOICES, "Choose an option: ")

        if choice == "7":
            print("\nThank you for using Expense Tracker. Goodbye!")
            break

        action = menu_actions[choice]
        try:
            action(manager)
        except Exception as error:  # noqa: BLE001 - safety net so the CLI never crashes
            print(f"An unexpected error occurred: {error}\n")


if __name__ == "__main__":
    try:
        run()
    except KeyboardInterrupt:
        print("\n\nInterrupted by user. Goodbye!")