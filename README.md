# PLTU Suralaya — Reliability Simulator

![Next JS](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![Python](https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

A web-based simulation and forecasting platform designed to analyze the reliability of operational components at PLTU Suralaya. This system utilizes the **Monte Carlo** algorithm to predict the probability of machine failure and provide real-time maintenance recommendations.

## Key Features

The system divides the analysis into two observation levels:

1. **Micro Simulation (Component Level):** Diagnoses the health of specific sub-systems (e.g., _Coal Feeder_, _Pulverizer Motor_, _Lube Oil System_). It provides direct technical guidance regarding component-specific MTBF (Mean Time Between Failures) and MTTR (Mean Time To Repair).
2. **Macro Simulation (Power Unit Level):** Offers a helicopter view of the overall performance of Units 1 through 4 (300 MW - 400 MW capacity). It serves as a _Decision Support System_ for managerial levels to monitor potential downtime that could impact Megawatt production targets.

## Methodology & Algorithm

The system does not simulate machine failures based on a static schedule; instead, it employs a probabilistic model of uncertainty.

- **Monte Carlo Simulation:** Generates random numbers across thousands of iterations to simulate the uncertainty of machine failures.
  - _Time to Failure:_ Executed using an **Exponential Distribution** based on historical MTBF data.
  - _Time to Repair:_ Executed using a **Normal (Gaussian) Distribution** based on historical MTTR data.
- **Forecasting:** The algorithm calculates the mean from all parallel universe scenarios (iterations) to generate the _Availability Rate_ metric, projecting it into a 12-month predictive visualization.

## System Architecture (Monorepo)

This project is developed using a _Monorepo_ structure, seamlessly separating the backend and frontend services within a single main codebase.

```text
📦 WEBSITE
 ┣ 📂 backend/               # Python FastAPI Server (Data Science Engine)
 ┃ ┣ 📂 data/                # Historical MTBF & MTTR datasets (.csv)
 ┃ ┣ 📂 services/            # Main Monte Carlo engine (monte_carlo_engine.py)
 ┃ ┣ 📜 main.py              # Routing API & CORS Middleware
 ┃ ┗ 📜 requirements.txt     # Python Dependencies (Pandas, Numpy, Uvicorn)
 ┣ 📂 frontend/              # Next.js React Application (User Interface)
 ┃ ┣ 📂 src/app/             # Page Routing & Layouts
 ┃ ┣ 📂 src/components/      # UI Components (Charts, Sliders, Cards, Tables)
 ┃ ┗ 📜 package.json         # Node.js Dependencies
 ┗ 📜 .gitignore             # Ignores .venv, __pycache__, and .next
 ```

## Local Installation Guide
1. Running the Backend (Python)
Open the terminal and navigate to the backend directory:

```Bash
cd backend
python -m venv .venv
## Activate virtual environment (Windows)
.venv\Scripts\activate
# Install dependencies
pip install -r requirements.txt
# Run the API server
uvicorn main:app --reload
```
The backend will run on: http://localhost:8000

2. Running the Frontend (Next.js)
Open a new terminal and navigate to the frontend directory:

```Bash
cd frontend
# Install node modules
npm install
# Run the development server
npm run dev
```
The frontend will run on: http://localhost:3000

## Deployment
Frontend: Serverless hosting deployed via Vercel.

Backend: Hosted as a Web Service on Render (Python 3.11.0).

## Journal References
The algorithms and input datasets used in this system are taken from the following research:

1.  Dwiaji, YC, & Utama, DM (2020). Analisis Efisiensi Boiler Terhadap Pola Pengoperasian Sootblower Di Pltu Suralaya. Jurnal Simetrik, ejournal-polnam.ac.id, <br>
https://ejournal-polnam.ac.id/index.php/JurnalSimetrik/article/view/359

2. Sukmawati, S, Rini, AS, & ... (2024). Analisis Perawatan Sistem Coal Pulverizer 
Menggunakan Metode Reliability Centered Maintenance (RCM) Di PLTU Banten 1 Suralaya 8. Jurnal Ilmiah Teknik …, taguchi.lppmbinabangsa.id, <br>
http://taguchi.lppmbinabangsa.id/index.php/home/article/view/249

3. Ferdinant, P Ferro, Nurdiana, L, & ... (2020). Evaluation of power plant reliability using
index loss of load in the Suralaya power plant. IOP Conference Series …, iopscience.iop.org,<br>
https://doi.org/10.1088/1757-899X/909/1/012070