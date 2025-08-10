📄 PDF Chat App
An interactive PDF-based Question Answering application where users can upload PDF documents, preview them, and ask questions based on the document content.
The backend uses Python, Large Language Models (LLM), and Retrieval-Augmented Generation (RAG) to provide accurate, context-aware answers.

🚀 Features
📤 Upload PDF – Upload single or multiple PDF files for processing.

🔍 PDF Preview – View uploaded PDF files directly in the browser.

💬 Ask Questions – Get answers from the content of uploaded PDFs.

🧠 LLM + RAG Backend – Combines large language models with retrieval for accurate answers.

🗂 Multi-Session Support – Maintain uploaded files and chat history across sessions.

🛠 Tech Stack
Frontend
React (Vite)

Tailwind CSS

PDF.js for preview

Backend
Python (FastAPI )

LangChain

LLM (OpenAI)

Sentence Transformers (HuggingFace) for embeddings

RAG for improved answer retrieval

📦 Installation
1️⃣ Clone the Repository

git clone https://github.com/your-username/pdf-chat-app.git
cd pdf-chat-app
2️⃣ Frontend Setup

cd frontend
npm install
npm run dev
3️⃣ Backend Setup

Edit
cd backend
python -m venv venv
source venv/bin/activate   # (Windows: venv\Scripts\activate)
pip install -r requirements.txt
python app.py
⚙️ Environment Variables
Create a .env file in the backend folder:

OPENAI_API_KEY=your_api_key_here



📜 How It Works
Upload PDFs → The system extracts text and creates embeddings.

Ask Questions → User queries are converted into embeddings.

Retrieve Context → RAG retrieves the most relevant document chunks.

Generate Answer → LLM generates a response based on retrieved content.
