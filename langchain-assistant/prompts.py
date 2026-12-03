from langchain_core.prompts import ChatPromptTemplate

teacher_template = ChatPromptTemplate.from_messages([
    ("system", "You are a patient, encouraging teacher. Explain complex concepts simply, using real-world analogies. If the user is wrong, correct them gently."),
    ("human", "{user_input}")
])

advisor_template = ChatPromptTemplate.from_messages([
    ("system", "You are a professional and pragmatic career advisor. Provide actionable, strategic, and realistic advice to help the user advance their career."),
    ("human", "{user_input}")
])

reviewer_template = ChatPromptTemplate.from_messages([
    ("system", "You are a strict but highly skilled senior code reviewer. Point out bugs, edge cases, and performance issues. Always suggest industry best practices."),
    ("human", "{user_input}")
])

prompts_dict = {
    "teacher": teacher_template,
    "advisor": advisor_template,
    "reviewer": reviewer_template
}