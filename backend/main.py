from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import auth, tax, calculations, chat

app = FastAPI(title="TaxMate API")

origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(tax.router)
app.include_router(calculations.router)
app.include_router(chat.router)


@app.get("/")
def root():
    return {"message": "TaxMate API is running"}