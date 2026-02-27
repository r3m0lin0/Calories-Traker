# Calorie Traker

A React practice project built with Tailwind CSS that helps you track calories consumed through food and burned during exercise — giving you a clear view of your daily calorie balance.


<img width="507" height="688" alt="Screenshot 2026-02-27 at 12 20 22 PM" src="https://github.com/user-attachments/assets/5223351a-32d0-4f39-98c6-84642fc14010" />



# Features

Add food & activities — Log meals and exercises with their respective calorie values.
Category selection — Choose between Food (Comida) or Exercise (Ejercicio) for each entry.
Edit entries — Click the edit icon on any entry to update its name or calorie count.
Delete entries — Remove any entry with the delete (×) button.
Calorie summary — Displays:

🍽️ Consumed — Total calories from food
🏃 Exercise — Total calories burned
⚖️ Difference — Net calories (consumed minus burned)


Reset app — Clear all entries and start fresh with the Reiniciar App button.


# Tech Stack

React — Component-based UI
Tailwind CSS — Utility-first styling


# Installation
bash# Clone the repository
git clone https://github.com/r3m0lin0/calories-traker.git

# Navigate into the project
cd calorie-counter

# Install dependencies
npm install

# Start the development server
npm run dev

How It Works

Select a category (Food or Exercise) from the dropdown.
Enter the activity or food name and the calorie amount.
Click Guardar Comida / Guardar Ejercicio to save the entry.
The summary section automatically calculates your total consumed, total burned, and the difference.
Use the ✏️ edit button on any entry to modify it, or ✖️ to delete it.
Click Reiniciar App to reset everything.


About
This project was built as part of my React practice exercises, focusing on:

State management with useState
Conditional rendering
Form handling and validation
Component composition
Styling with Tailwind CSS utility classes


