import os
from dotenv import load_dotenv
from langchain_mistralai import ChatMistralAI
from langchain_core.output_parsers import StrOutputParser
from prompts import prompts_dict

load_dotenv()


def check_tracing_config():
    """Warn (but don't block) if LangSmith tracing isn't fully configured."""
    tracing_on = os.getenv("LANGCHAIN_TRACING_V2", "false").lower() == "true"
    has_key = bool(os.getenv("LANGCHAIN_API_KEY"))

    if tracing_on and not has_key:
        print("LANGCHAIN_TRACING_V2 is enabled but LANGCHAIN_API_KEY is missing.")
        print(" Traces will fail to upload. Set it in your .env file.\n")
    elif tracing_on and has_key:
        project = os.getenv("LANGCHAIN_PROJECT", "default")
        print(f"LangSmith tracing ENABLED — project: '{project}'\n")
    else:
        print("LangSmith tracing is OFF. Set LANGCHAIN_TRACING_V2=true in .env to enable it.\n")


def main():
    check_tracing_config()

    llm = ChatMistralAI(
        model="mistral-large-latest",
        temperature=0.7
    )

    output_parser = StrOutputParser()

    print("=== LCEL Mistral Assistant ===")
    print("Available templates: teacher, reviewer, advisor")

    choice = input("Choose a template (default: teacher): ").strip().lower()

    if choice not in prompts_dict:
        print("Invalid choice. Defaulting to 'teacher'.")
        choice = "teacher"

    print(f"\n--- Running in {choice.capitalize()} mode ---")
    print("Type 'exit' to quit.\n")

    selected_prompt = prompts_dict[choice]

    chain = selected_prompt | llm | output_parser

    turn = 0
    while True:
        user_input = input("You: ").strip()

        if user_input.lower() in ['exit', 'quit']:
            print("Goodbye!")
            break

        if not user_input:
            continue

        turn += 1

        try:
            response = chain.invoke(
                {"user_input": user_input},
                config={
                    "run_name": f"{choice}-turn-{turn}",
                    "tags": [choice, "cli"],
                    "metadata": {"persona": choice, "turn": turn},
                },
            )
            print(f"\nAI ({choice.capitalize()}): {response}\n")

        except Exception as e:
            print(f"\nError: {e}\n")


if __name__ == "__main__":
    main()