Student Performance Analytics & Prediction System

An early-warning Streamlit app that predicts a student's final course result — Distinction, Pass, Fail, or Withdrawn — from information available in the first 28 days of the course, using the Open University Learning Analytics Dataset (OULAD).

The model is designed as a support aid for early intervention, not as a verdict on any student. Probabilities come from a model trained with balanced class weights, so they are not calibrated — read the risk score as a relative ranking, not a certainty.

Live demo: Add your Streamlit Community Cloud URL here after deployment.
Dataset: Open University Learning Analytics Dataset (OULAD), CC BY 4.0

Table of Contents
Features
Pages
How to Run Locally
Deploy on Streamlit Community Cloud
Project Structure
Dataset & Prediction Point
Features Used
Model & Performance
Batch Input Format
Retraining the Model (Google Colab)
Limitations & Ethics
Before You Push to GitHub
Credits
Features
7-page Streamlit dashboard — Overview, Data Analysis, Single Prediction, Batch Prediction, Model Performance, Feature Importance, and About
Single-student prediction — grouped input form, result card, probability bars, and a Fail + Withdrawn risk gauge
Batch prediction — upload a CSV/Excel file, preview, predict, and download results (CSV)
Interactive Plotly charts with hover details across the app
Data-analysis filters by module, result, gender, region, and age band
Model transparency — per-class metrics, confusion matrix, and permutation-style feature-importance chart
Preprocessing inside the pipeline — median imputation, scaling, and one-hot encoding fitted on training data only, so the app serves raw inputs
Pages
Page	What it shows
Overview	KPI cards, target distribution, key features, disclaimers
Data Analysis	Filterable charts of results and demographics
Single Prediction	One-student form with result card, probabilities, and risk gauge
Batch Prediction	CSV/Excel upload → predictions → download
Model Performance	Accuracy, macro-F1, per-class metrics, confusion matrix
Feature Importance	Feature-importance ranking and pipeline summary
About	Dataset credit, model info, limitations
How to Run Locally

Requirements: Python 3.13 (the version used for training) with the pinned dependencies in requirements.txt. The scikit-learn version must match the training version (1.6.1) for the saved model to load.

Windows (PowerShell)
powershell
cd path\to\app_files
python -m venv venv
venv\Scripts\Activate.ps1
pip install -r requirements.txt
streamlit run app.py
macOS / Linux
bash
cd path/to/app_files
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
streamlit run app.py

Then open http://localhost:8501 in your browser.

On Windows, if PowerShell blocks script activation, run once: Set-ExecutionPolicy -Scope CurrentUser RemoteSigned

Deploy on Streamlit Community Cloud
Push this folder to a GitHub repository (see Before You Push).
Go to share.streamlit.io and create a new app.
Select your repository, branch main, and main file path app.py.
In Advanced settings, select Python 3.13.
Deploy, then paste the live URL at the top of this README.

The app uses only relative paths — no Google Colab and no Google Drive are needed at run time.

Project Structure
text
app_files/
├── app.py                    # Entry point — page config + navigation
├── ui.py                     # Cards, KPI helpers, Plotly theming, palettes
├── app_helpers.py            # Cached data loaders, labels, colours
├── prediction_utils.py       # Input validation + prediction helpers
├── requirements.txt          # Pinned dependencies
├── .streamlit/
│   └── config.toml           # Streamlit theme
├── views/
│   ├── overview.py
│   ├── analysis.py
│   ├── individual.py
│   ├── batch.py
│   ├── performance.py
│   ├── importance.py
│   └── about.py
├── model/
│   ├── student_performance_model.joblib
│   ├── model_info.json
│   ├── app_input_spec.json
│   ├── metrics.json
│   ├── confusion_matrix.csv
│   ├── feature_importance.csv
│   └── feature_list.json
└── data/
    ├── feature_table.csv
    ├── prediction_population.csv
    ├── sample_batch_input.csv
    └── dataset_summary.json
Dataset & Prediction Point
Source: Open University Learning Analytics Dataset (OULAD), CC BY 4.0
Prediction point: CUTOFF_DAY = 28 — only information available up to day 28 is used, simulating an early-warning decision point.
Students who left by day 28 and late registrants (registered after day 28) are removed from the prediction population.
Prediction population: 27,522 enrolments — Pass 12,356 · Fail 7,037 · Withdrawn 5,106 · Distinction 3,023.
Leakage rules: date_unregistration, final_result, id_student, code_presentation as a target-leaking key, and anything recorded after day 28 are excluded from the features.
Features Used

17 raw feature columns (before one-hot encoding):

Categorical (8): code_module, code_presentation, gender, region, highest_education, imd_band, age_band, disability

Numeric (9):

Feature	Meaning
num_of_prev_attempts	Previous attempts at the module
studied_credits	Credits studied previously
vle_total_clicks	Total VLE clicks on/before day 28
vle_active_days	Distinct days with VLE activity
vle_distinct_sites	Distinct VLE sites visited
vle_clicks_pre_start	Clicks before course start
vle_clicks_days_0_13	Clicks on days 0–13
vle_clicks_days_14_28	Clicks on days 14–28
assess_avg_score	Mean score on assessments due by day 28

Preprocessing (fitted on the training split only): median imputation for numerics — with a missing-indicator for assess_avg_score — standard scaling, and one-hot encoding (handle_unknown="ignore") for categoricals.

The split uses StratifiedGroupKFold (5 folds, random_state=42, groups = id_student), so no student appears in both train and test.

Model & Performance

Final model family: HistGradientBoostingClassifier inside a scikit-learn pipeline, selected by cross-validated macro-F1. Test-set results (model/metrics.json, 5,508 test samples):

Metric	Value
Accuracy	0.469
Balanced accuracy	0.452
Macro-F1	0.441
Weighted-F1	0.458
Baseline (always predict Pass)	0.449
Class	Precision	Recall	F1
Distinction	0.420	0.358	0.387
Fail	0.512	0.489	0.499
Pass	0.632	0.675	0.653
Withdrawn	0.367	0.326	0.345

See model/confusion_matrix.csv for the full matrix and model/feature_importance.csv for the ranking — led by assess_avg_score, vle_total_clicks, and vle_clicks_days_14_28.

Batch Input Format

Upload a .csv or .xlsx file containing the 17 input columns listed above. New here? Download the template/sample from data/sample_batch_input.csv, fill it in, and upload it on the Batch Prediction page.

Rules enforced by prediction_utils.py:

All 17 feature columns must be present (clear error naming missing columns)
Maximum 50,000 rows per upload
Missing values are tolerated (imputed by the pipeline)
Extra columns are kept in the downloaded output
Retraining the Model (Google Colab)

The notebook is the build-time tool; the Streamlit app is run-time and never reads raw data.

Open the notebook in Google Colab and upload the OULAD files: studentVle.csv, studentInfo.csv, studentRegistration.csv, studentAssessment.csv, assessments.csv, courses.csv, and vle.csv.
⚠️ Verify studentVle.csv is the complete file (~432 MB, 10,655,280 rows) before running — a truncated upload silently corrupts every downstream result.
Run the stages in order: setup → loading → cleaning → EDA → prediction point/leakage rules → feature engineering → split & preprocessing → model comparison → evaluation → saving → app bundle.
The notebook exports the model artifacts into model/ and data files into data/. Replace the copies in this repo with the new exports.
Push to GitHub — Streamlit Community Cloud redeploys automatically from the main branch.
Limitations & Ethics
Early-warning aid only — not a verdict on a student, and never a sole basis for action.
Probabilities are not calibrated (balanced class weights were used). Use the Fail + Withdrawn risk score only as a relative ranking.
Assumption stated plainly: an assessment score is treated as known as soon as the assessment is submitted.
Imbalanced classes: Distinction and Withdrawn are harder to predict recall-wise; macro-F1 is reported for this reason.
Single-institution data: OULAD comes from one university; results may not transfer to other contexts without retraining and revalidation.
