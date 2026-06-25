import pandas as pd
import numpy as np

def run_simulation(file_path: str, key_column: str, days: int = 365, iterations: int = 1000):
    try:
        # Membaca dataset CSV
        df = pd.read_csv(file_path).dropna(subset=["MTBF (jam)", key_column])
    except Exception as e:
        return {"error": f"Gagal membaca file {file_path}: {str(e)}"}

    jam_total_simulasi = days * 24
    
    # Setup dictionary untuk menyimpan hasil
    hasil_simulasi = {row[key_column]: {"frekuensi_rusak": [], "total_downtime": []} for _, row in df.iterrows()}
    
    np.random.seed(42) # Seed untuk konsistensi

    # Looping Monte Carlo
    for _ in range(iterations):
        for index, row in df.iterrows():
            waktu_sekarang = 0
            jumlah_rusak = 0
            akumulasi_downtime = 0
            
            while waktu_sekarang < jam_total_simulasi:
                time_to_failure = np.random.exponential(row["MTBF (jam)"])
                waktu_sekarang += time_to_failure
                
                if waktu_sekarang < jam_total_simulasi:
                    jumlah_rusak += 1
                    time_to_repair = max(1, np.random.normal(row["MTTR (jam)"], 1)) 
                    akumulasi_downtime += time_to_repair
                    waktu_sekarang += time_to_repair
                    
            hasil_simulasi[row[key_column]]["frekuensi_rusak"].append(jumlah_rusak)
            hasil_simulasi[row[key_column]]["total_downtime"].append(akumulasi_downtime)

    # Kalkulasi Hasil untuk dikirim ke Frontend
    table_data = []
    total_downtime_all = 0
    total_freq_all = 0

    for index, row in df.iterrows():
        nama_kunci = row[key_column]
        rata_frekuensi = np.mean(hasil_simulasi[nama_kunci]["frekuensi_rusak"])
        rata_downtime = np.mean(hasil_simulasi[nama_kunci]["total_downtime"])
        availability = ((jam_total_simulasi - rata_downtime) / jam_total_simulasi) * 100
        
        # --- PERHITUNGAN PREDIKSI MTBF & MTTR ---
        if rata_frekuensi > 0:
            prediksi_mttr = rata_downtime / rata_frekuensi
            prediksi_mtbf = (jam_total_simulasi - rata_downtime) / rata_frekuensi
        else:
            prediksi_mttr = 0
            prediksi_mtbf = jam_total_simulasi
        # ----------------------------------------
        
        total_downtime_all += rata_downtime
        total_freq_all += rata_frekuensi

        # Data per baris untuk Tabel Frontend
        item_data = {
            "nama": nama_kunci,
            "mtbf": round(prediksi_mtbf, 2), # Mengirim prediksi dari hasil simulasi
            "mttr": round(prediksi_mttr, 2), # Mengirim prediksi dari hasil simulasi
            "prediksi_frekuensi": round(rata_frekuensi, 2),
            "prediksi_downtime": round(rata_downtime, 2),
            "availability": round(availability, 3)
        }
        
        # Penyesuaian kolom khusus Mikro vs Makro
        if "Tindakan Perawatan" in df.columns:
            item_data["rekomendasi"] = row["Tindakan Perawatan"]
        if "Kapasitas (MW)" in df.columns:
            item_data["kapasitas"] = row["Kapasitas (MW)"]
            item_data["status"] = "Optimal" if availability > 99 else "Normal" if availability > 98 else "Warning"

        table_data.append(item_data)

    # Rata-rata keseluruhan untuk KPI Card
    avg_availability_all = ((jam_total_simulasi * len(df) - total_downtime_all) / (jam_total_simulasi * len(df))) * 100
    critical_item = max(table_data, key=lambda x: x["prediksi_downtime"])

    return {
        "kpi": {
            "avg_availability": round(avg_availability_all, 2),
            "total_downtime": round(total_downtime_all, 2),
            "total_frekuensi": int(round(total_freq_all, 0)),
            "critical_name": critical_item["nama"]
        },
        "table": table_data,
        "chart_bar": [{"name": item["nama"], "downtime": item["prediksi_downtime"]} for item in table_data]
    }