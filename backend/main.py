from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Git Quest API is running"}
