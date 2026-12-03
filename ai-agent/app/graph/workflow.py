from typing import Annotated, TypedDict

from langchain_core.messages import BaseMessage, SystemMessage
from langgraph.checkpoint.memory import MemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.graph.message import add_messages
from langgraph.prebuilt import ToolNode

from app.agent import SYSTEM_PROMPT, llm_with_tools
from app.tools import TOOLS


class AgentState(TypedDict):
    messages: Annotated[list[BaseMessage], add_messages]
    tool_results: list[str]


def call_model(state: AgentState):
    messages = [
        SystemMessage(content=SYSTEM_PROMPT),
        *state["messages"],
    ]

    response = llm_with_tools.invoke(messages)

    return {
        "messages": [response]
    }


def execute_tools(state: AgentState):
    print("[TOOLS] Executing selected tool(s)...")

    tool_node = ToolNode(TOOLS)
    result = tool_node.invoke(state)

    new_results = []

    for message in result["messages"]:
        content = str(message.content)
        new_results.append(content)

        print(f"[TOOLS] Result: {content}")

    return {
        "messages": result["messages"],
        "tool_results": new_results,
    }


def should_continue(state: AgentState):
    last_message = state["messages"][-1]

    if getattr(last_message, "tool_calls", None):
        return "tools"

    return END


graph_builder = StateGraph(AgentState)

graph_builder.add_node("agent", call_model)
graph_builder.add_node("tools", execute_tools)

graph_builder.add_edge(START, "agent")

graph_builder.add_conditional_edges(
    "agent",
    should_continue,
    {
        "tools": "tools",
        END: END,
    },
)

graph_builder.add_edge("tools", "agent")


# ---------------------------------------------------------
# LangGraph conversation memory
# ---------------------------------------------------------

memory = MemorySaver()

graph = graph_builder.compile(
    checkpointer=memory
)