# train_model.py
import sys
import pandas as pd
from sklearn.linear_model import LinearRegression
import pickle
import firebase_admin
from firebase_admin import credentials, firestore

def fetch_transactions(user_id):
    """Fetch transactions from Firestore for the specified user.
    
    Assumes transactions are stored in:
    users/{user_id}/transactions
    and that each transaction document contains:
      - "income": number (or 0 if not applicable)
      - "expense": number (or 0 if not applicable)
      - "date": string (format assumed "MM/DD/YYYY")
    """
    db = firestore.client()
    transactions_ref = db.collection("users").document(user_id).collection("transactions")
    docs = transactions_ref.stream()
    data = []
    for doc in docs:
        tx = doc.to_dict()
        # Try to extract the month from the date string
        try:
            # Assuming date is in format "MM/DD/YYYY"
            month = int(tx['date'].split('/')[0])
        except Exception as e:
            # If date format is not valid, skip this transaction
            continue
        income = float(tx.get("income", 0))
        expense = float(tx.get("expense", 0))
        net_income = income - expense
        data.append({"month": month, "net_income": net_income})
    return pd.DataFrame(data)

def train_model(user_id):
    # Fetch transaction data
    df = fetch_transactions(user_id)
    if df.empty:
        print("No transactions found for user:", user_id)
        sys.exit(1)
    
    # Group by month and sum net income for each month
    monthly = df.groupby("month").sum().reset_index()
    
    # Prepare features and target variable
    X = monthly[["month"]]
    y = monthly["net_income"]
    
    # Train a linear regression model
    model = LinearRegression()
    model.fit(X, y)
    
    # Save the model to a file
    with open("model.pkl", "wb") as f:
        pickle.dump(model, f)
    
    print("Model trained and saved for user:", user_id)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python train_model.py <user_id>")
        sys.exit(1)
    
    user_id = sys.argv[1]
    
    # Initialize Firebase Admin SDK
    cred = credentials.Certificate("serviceAccountKey.json")
    firebase_admin.initialize_app(cred)
    
    train_model(user_id)
