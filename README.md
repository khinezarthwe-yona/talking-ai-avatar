# Talking AI Avatar

This project is an interactive AI avatar that listens to Japanese speech, generates a response using the ChatGPT API, and speaks the reply using VOICEVOX with simple lip-sync animation.

## Features

- Japanese speech recognition (Web Speech API)
- ChatGPT response generation (OpenAI API)
- VOICEVOX speech synthesis
- Animated avatar with lip-sync
- Simple web interface

## Requirements

Before running the project, make sure you have:

- Node.js installed
- VOICEVOX installed and running
- An OpenAI API key

## Setup

1. Install dependencies
npm install

2. Create a `.env` file in the project folder
OPENAI_API_KEY=your_api_key_here

3. Start the backend server
node server.js

4. Run a local server for the frontend
python3 -m http.server 8000

Then open:
http://localhost:8000

## How It Works

User speech → Speech recognition → ChatGPT API → VOICEVOX synthesis → Avatar lip-sync animation.

## Technologies Used

- HTML / JavaScript
- Node.js
- Express
- OpenAI API
- VOICEVOX
- Web Speech API

## Notes

If the OpenAI API key is missing or inactive, the chatbot response will not work.

VOICEVOX must be running locally on port `50021`.
