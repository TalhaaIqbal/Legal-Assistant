from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_community.vectorstores import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.prompts import PromptTemplate
from langchain_classic.chains import RetrievalQA
from dotenv import load_dotenv
import os
import time

def initialize_system():
    load_dotenv()
    
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY not found in environment variables")
    
    # Initialize Gemini chat model
    max_retries = 5
    retry_delay = 2  # seconds
    for attempt in range(max_retries):
        try:
            model = ChatGoogleGenerativeAI(
                model="gemini-2.5-flash",
                temperature=0.1,  # Lower temperature for more consistent responses
                max_tokens=None,
                timeout=30,
            )
            break
        except Exception as e:
            if attempt < max_retries - 1:
                print(f"Attempt {attempt+1} failed: {str(e)}. Retrying in {retry_delay} seconds...")
                time.sleep(retry_delay)
            else:
                raise ValueError(f"All retries failed: {str(e)}")
    
    # Load both PDFs
    pdf_path = "./assets/pakistan_law.pdf"
    pdf_path2 = "./assets/Pakistan Penal Code.pdf" 
    
    # Load first PDF
    loader1 = PyPDFLoader(pdf_path)
    pages1 = loader1.load()
    
    try:
        loader2 = PyPDFLoader(pdf_path2)
        pages2 = loader2.load()

        all_pages = pages1 + pages2
        print(f"Loaded both PDFs: {len(pages1)} + {len(pages2)} pages")
    except FileNotFoundError:
        all_pages = pages1
        print(f"Only Constitution loaded ({len(pages1)} pages). Add Penal Code PDF for better harassment answers.")
    
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
    documents = text_splitter.split_documents(all_pages)
    
    #Build embeddings & vector store
    embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
    vectordb = Chroma.from_documents(documents=documents, embedding=embeddings)
    
    prompt_template = """
    You are a legal assistant for society law queries. Always answer solely using the PDF context below.
    - Answers must be 80-100 words, direct, and never fabricated.
    - Answers can be shorter than 80 words if needed.
    - Keep the answers as short as possible.
    - If the answer is not in the PDF refer the Pakistan laws or context.
    - If the answer is not in the PDF or in Pakistan laws or context, reply only: "I don't know."
    - Never make up legal content.
    - Always cite the section or page number from the PDF if relevant and any Pakistan laws if relevant.
    - When formulating the answers never address the pdf as pdf but address it as THE CONSTITUTION OF ISLAMIC REPUBLIC OF PAKISTAN, 1973 or PAKISTAN PENAL CODE, 1860 depending on the query as the contents of pdf are society laws.

    PDF Context:
    {context}

    Question: {question}
    Answer:
    """
    
    prompt = PromptTemplate(template=prompt_template, input_variables=["context", "question"])
    
    qa_chain = RetrievalQA.from_chain_type(
        llm=model,
        retriever=vectordb.as_retriever(),
        chain_type="stuff",
        chain_type_kwargs={"prompt": prompt}
    )

    return qa_chain

if __name__ == "__main__":
    initialize()