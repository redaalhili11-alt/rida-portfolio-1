import re

filepath = 'index-fr.html'
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Dictionary of replacements to revert technical terms back to English
replacements = {
    "Chaîne Logistique": "Supply Chain",
    "chaîne logistique": "Supply Chain",
    "Analyse de Données": "Data Analytics",
    "analyse de données": "Data Analytics",
    "Certificat VP Opérations": "VP Operations Certificate",
    "Planification Logistique de Bout en Bout": "End-to-End Supply Chain Planning",
    "Suivi des Données d'Analyse des Causes Racines": "Root Cause Analysis Data Tracking",
    "Rutgers University – Achats, Logistique,": "Rutgers University – Sourcing, Logistics,",
    "Certification Google": "Google Certification",
    "Programme Data Science": "Data Science Program",
    "en logistique": "en Supply Chain", # In the context "Avec une solide base en optimisation des processus et en logistique"
    "Optimisation des Opérations": "Operations Optimization",
    "Performance Industrielle": "Industrial Performance",
}

for fr_term, en_term in replacements.items():
    content = content.replace(fr_term, en_term)

# Fix specific casing where needed
content = content.replace("Excellence Supply Chain", "Supply Chain Excellence")
content = content.replace("Gestion Supply Chain", "Supply Chain Management")
content = content.replace("et en Supply Chain,", "et en Supply Chain,")

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Reverted technical terms to English in index-fr.html successfully!")
