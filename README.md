# ArogyaConnect – Rural Healthcare Access Platform

A frontend demo packaged for deployment with Streamlit Community Cloud.

## Features
- Patient, Health Worker, Doctor and Facility Administrator demo accounts
- Account switching and role-based demo views
- AI-style health triage demo
- Appointment booking and token generation
- Teleconsultation UI
- Digital health records and referrals
- Medicine availability search
- Diagnostics, high-risk monitoring and emergency demo
- Analytics dashboard, dark mode and offline-style local storage behavior

## Run locally

```bash
git clone <your-repository-url>
cd arogyaconnect-streamlit
python -m venv .venv
```

### Windows
```bash
.venv\Scripts\activate
pip install -r requirements.txt
streamlit run app.py
```

### macOS/Linux
```bash
source .venv/bin/activate
pip install -r requirements.txt
streamlit run app.py
```

## Deploy on Streamlit Community Cloud
1. Create a GitHub repository.
2. Upload all files from this project.
3. Open Streamlit Community Cloud and choose **Create app**.
4. Select your GitHub repository and branch.
5. Set the main file path to `app.py`.
6. Deploy.

## Project structure
```text
arogyaconnect-streamlit/
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
├── index.html
├── style.css
└── app.js
```

## Note
This is a demonstration/prototype. The health triage and emergency features are not medical devices and should not be used for real clinical decisions.
