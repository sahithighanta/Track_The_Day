import json
import os
from datetime import date, timedelta

DATA_FILE = "habits.json"


def load_habits():
    if not os.path.exists(DATA_FILE):
        return {}
    with open(DATA_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


def save_habits(data):
    with open(DATA_FILE, "w", encoding="utf-8") as file:
        json.dump(data, file, indent=2)


def add_habit(name):
    data = load_habits()
    if name not in data:
        data[name] = []
        save_habits(data)
    print(f"Habit ready: {name}")


def mark_done(name):
    data = load_habits()
    today = date.today().isoformat()
    dates = data.setdefault(name, [])
    if today not in dates:
        dates.append(today)
        dates.sort()
        save_habits(data)
    print(f"Completed '{name}' for {today}")


def get_streak(dates):
    if not dates:
        return 0
    date_set = set(dates)
    day = date.today()
    if day.isoformat() not in date_set:
        day = day - timedelta(days=1)
    streak = 0
    while day.isoformat() in date_set:
        streak += 1
        day = day - timedelta(days=1)
    return streak


def show_status():
    data = load_habits()
    if not data:
        print("No habits tracked yet.")
        return
    names = sorted(data.keys())
    for i in range(len(names)):
        name = names[i]
        streak = get_streak(data[name])
        print(f"- {name}: {streak}-day streak ({len(data[name])} total)")


if __name__ == "__main__":
    add_habit("DSA Practice")
    mark_done("DSA Practice")
    show_status()