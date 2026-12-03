from langchain_core.tools import tool


@tool
def calculator(expression: str) -> str:
    """
    Calculate a mathematical expression.

    Use this tool for arithmetic and mathematical calculations.

    The input must contain only numbers and mathematical operators.
    """

    expression = expression.strip()

    if not expression:
        return "Calculator error: Expression cannot be empty."

    # Prevent malformed or excessively large model-generated expressions.
    if len(expression) > 200:
        return (
            "Calculator error: Expression is too long. "
            "Please provide a simpler mathematical expression."
        )

    allowed_characters = "0123456789+-*/(). %"

    if not all(character in allowed_characters for character in expression):
        return "Calculator error: Invalid characters in mathematical expression."

    try:
        result = eval(
            expression,
            {"__builtins__": {}},
            {},
        )

        return str(result)

    except ZeroDivisionError:
        return "Calculator error: division by zero."

    except (SyntaxError, TypeError, ValueError):
        return "Calculator error: Invalid mathematical expression."

    except Exception as exc:
        return f"Calculator error: {exc}"