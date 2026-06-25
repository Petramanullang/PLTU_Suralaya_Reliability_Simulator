from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services.monte_carlo_engine import run_simulation

# Inisialisasi Aplikasi
app = FastAPI(
    title="API PLTU Suralaya - Reliability Simulator",
    description="Endpoint Backend untuk simulasi Monte Carlo",
    version="1.0.0"
)

# Konfigurasi CORS (Penting agar Frontend bisa terkoneksi)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Saat produksi ganti dengan domain frontend kamu
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Format payload (data yang dikirim dari React)
class SimulationRequest(BaseModel):
    days: int = 365
    iterations: int = 1000

@app.get("/")
def read_root():
    return {"message": "API PLTU Suralaya Online. API Status: Ready"}

@app.post("/api/simulate/mikro")
def simulate_mikro(req: SimulationRequest):
    # Memanggil file CSV Mikro
    data = run_simulation("data/dataset-simpel - Simulasi Mikro.csv", "Komponen", req.days, req.iterations)
    return data

@app.post("/api/simulate/makro")
def simulate_makro(req: SimulationRequest):
    # Memanggil file CSV Makro
    data = run_simulation("data/dataset-simpel - Simulasi Makro & Validasi.csv", "Unit", req.days, req.iterations)
    return data