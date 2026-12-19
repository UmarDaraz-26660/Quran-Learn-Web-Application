# Slope Stability Analysis — ML Prediction System

A machine-learning-based slope stability prediction system that estimates the Factor of Safety (FoS) of a slope, classifies its risk level and supports sensitivity analysis for geotechnical and civil engineering assessment.

Live frontend: https://slope-stability-analysis-frontend.vercel.app

## Features

- Factor of Safety (FoS) estimation from slope and soil parameters
- Risk classification based on the predicted stability
- Sensitivity analysis to see how individual parameters affect the result
- Trained machine-learning model served through a Flask API

## Tech Stack

| Layer | Technologies |
|---|---|
| Backend / API | Python, Flask |
| Machine Learning | Trained model (`slope_model.pkl`) |
| Deployment | Railway / Render (API), Vercel (frontend) |

## Project Structure

```
SLOPE-STABILITY-ANALYSIS/
├── app.py             # Flask application entry point
├── Backend.py         # Prediction logic
├── slope_model.pkl    # Trained machine-learning model
├── requirements.txt   # Python dependencies
└── Procfile           # Deployment process definition
```

## Getting Started

```bash
pip install -r requirements.txt
python app.py
```

The API then serves predictions to the frontend application.

## Related Repository

Frontend: https://github.com/UmarDaraz-26660/SLOPE-STABILITY-ANALYSIS-Frontend

## Author

**Umar Daraz** — Full Stack Developer
Portfolio: https://umardaraz.vercel.app · GitHub: https://github.com/UmarDaraz-26660 · LinkedIn: https://linkedin.com/in/umar-daraz-97a343384
