import uuid

from app.graph.workflow import graph


def create_session_id():
    return str(uuid.uuid4())


def run_agent(user_input: str, thread_id: str):
    config = {
        "configurable": {
            "thread_id": thread_id
        }
    }

    result = graph.invoke(
        {
            "messages": [
                {
                    "role": "user",
                    "content": user_input,
                }
            ],
            "tool_results": [],
        },
        config=config,
    )

    return result["messages"][-1].content


def main():
    print("=" * 60)
    print("AI TOOL-USING ASSISTANT")
    print("=" * 60)

    print("Type 'exit' to quit.")
    print("Type '/new' to start a new conversation.")
    print("Type '/reset' to reset the current conversation.")
    print()

    thread_id = create_session_id()

    print(f"[MEMORY] Session: {thread_id}")
    print()

    while True:
        try:
            user_input = input("You: ").strip()

            if not user_input:
                continue

            if user_input.lower() == "exit":
                print("Goodbye!")
                break

            if user_input.lower() == "/new":
                thread_id = create_session_id()

                print(
                    f"[MEMORY] Started new conversation: {thread_id}"
                )
                print()

                continue

            if user_input.lower() == "/reset":
                thread_id = create_session_id()

                print("[MEMORY] Current conversation has been reset.")
                print(f"[MEMORY] New session: {thread_id}")
                print()

                continue

            print()

            response = run_agent(
                user_input,
                thread_id,
            )

            print(f"Assistant: {response}")
            print()

        except KeyboardInterrupt:
            print("\nGoodbye!")
            break

        except Exception as exc:
            print(f"Assistant error: {exc}")
            print()


if __name__ == "__main__":
    main()