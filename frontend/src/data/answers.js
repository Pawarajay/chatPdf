const answers = [
  {
    question: "What is Artificial Intelligence?",
    answer: `
Artificial Intelligence (AI) is the branch of computer science that focuses on building machines and software capable of performing tasks that typically require human intelligence.  
These tasks can include reasoning, learning, problem-solving, perception, natural language understanding, and even creativity.

AI systems work by processing vast amounts of data, identifying patterns, and making decisions or predictions based on those patterns.  
Examples of AI applications include:
- Voice assistants (Siri, Alexa, Google Assistant)
- Recommendation engines (Netflix, YouTube, Amazon)
- Autonomous vehicles
- Fraud detection in banking
- Medical diagnosis systems

AI can be divided into:
1. Narrow AI – AI designed for a specific task (e.g., image recognition, translation).
2. General AI – AI capable of performing any intellectual task a human can do (still a research goal).
3. Superintelligent AI – AI surpassing human intelligence (theoretical and highly debated).

In essence, AI is about making machines "think" and "act" intelligently, but its definition evolves as technology advances.
    `
  },
  {
    question: "What is Machine Learning?",
    answer: `
Machine Learning (ML) is a subset of Artificial Intelligence that enables systems to learn and improve from experience without being explicitly programmed.  
Instead of following fixed rules, ML algorithms are trained on data to identify patterns and make predictions or decisions.

How it works:
1. Data Collection – Gather relevant data for the task.
2. Data Preprocessing – Clean and prepare the data.
3. Model Training – Feed the data to an algorithm to learn relationships.
4. Evaluation – Test the model on unseen data to measure accuracy.
5. Deployment – Use the trained model in real-world applications.

Types of Machine Learning:
- Supervised Learning – Model learns from labeled data (e.g., spam email detection).
- Unsupervised Learning – Model finds hidden patterns in unlabeled data (e.g., customer segmentation).
- Reinforcement Learning – Model learns by interacting with an environment and receiving rewards or penalties (e.g., training robots, playing games).

ML is the driving force behind applications like image recognition, voice recognition, predictive analytics, and language translation.
    `
  },
  {
    question: "What is a Large Language Model?",
    answer: `
A Large Language Model (LLM) is a type of AI model designed to understand and generate human-like text.  
These models are trained on massive datasets containing text from books, articles, websites, and other sources.

Key features of LLMs:
- Scale - Billions or even trillions of parameters (internal variables that the model learns during training).
- Context Understanding - Ability to understand the meaning of text, maintain conversation context, and generate coherent, contextually relevant responses.
- Versatility - Can perform tasks such as summarization, translation, question answering, code generation, and creative writing.

How they work:
1. Training - Models learn statistical relationships between words using techniques like the Transformer architecture.
2. Tokenization - Text is split into smaller pieces (tokens) so the model can process it.
3. Prediction - Given a sequence of tokens, the model predicts the most likely next token.

Examples:
- OpenAI’s GPT series (like ChatGPT)
- Google’s PaLM
- Meta’s LLaMA

LLMs represent one of the most impactful AI breakthroughs in recent years, powering a wide range of applications from chatbots to automated content generation.
    `
  },
  {
    question: "What is the difference between AI, ML, and LLM?",
    answer: `
Artificial Intelligence (AI) is the broad concept of creating machines that can perform tasks requiring human-like intelligence.
Machine Learning (ML) is a subset of AI that focuses on algorithms that learn from data instead of following fixed rules.
Large Language Models (LLMs) are a specific type of ML model trained to understand and generate human language.

Think of it as:
AI → Big umbrella  
ML → A branch inside AI  
LLMs → A specific type of ML focused on language tasks
    `
  }
];

export default answers;
