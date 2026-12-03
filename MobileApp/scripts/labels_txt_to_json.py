import json, os

with open("BirdNET_Labels.txt", encoding="UTF-8") as f:
    labels = [line.strip() for line in f if line.strip()]

print(len(labels))

with open("labels.json", "w", encoding="UTF-8") as f:
    json.dump(labels, f, ensure_ascii=False)