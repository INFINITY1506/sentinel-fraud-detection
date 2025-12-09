import pandas as pd
import numpy as np
import xgboost as xgb
import pickle
import os

# 1. Generate synthetic data
n_samples = 1000
np.random.seed(42)

data = pd.DataFrame({
    'amount': np.random.uniform(10, 10000, n_samples),
    'hour_of_day': np.random.randint(0, 24, n_samples),
    'user_age': np.random.randint(18, 90, n_samples)
})

# specific logic: higher amount -> higher chance of fraud
# Base probability
data['is_fraud'] = 0
# Logic: if amount > 9000, 80% chance of fraud, else 1%
probs = np.where(data['amount'] > 9000, 0.8, 0.01)
data['is_fraud'] = np.random.binomial(1, probs)

print(f"Dataset created with {n_samples} samples.")
print(data['is_fraud'].value_counts())

# 2. Train XGBoost Model
X = data[['amount', 'hour_of_day', 'user_age']]
y = data['is_fraud']

model = xgb.XGBClassifier(use_label_encoder=False, eval_metric='logloss')
model.fit(X, y)

print("Model trained.")

# 3. Save Model
model_path = os.path.join(os.path.dirname(__file__), 'fraud_model.pkl')
with open(model_path, 'wb') as f:
    pickle.dump(model, f)

print(f"Model saved to {model_path}")
