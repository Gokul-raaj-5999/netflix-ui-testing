from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd

app = Flask(__name__)
# Enable CORS so your Angular app (port 4200) can talk to this API (port 5000)
CORS(app) 

@app.route('/api/netflix', methods=['GET'])
def netflix_data():
    try:
        # Ensure 'netflix.csv' is in the same folder as this script
        df = pd.read_csv("netflix.csv").head(20)  # Limit to first 100 rows for performance
        
        # JSON cannot handle NaN/Null values, so we fill them with empty strings
        df = df.fillna('')
        
        # Convert dataframe to a list of dictionaries (JSON format)
        data = df.to_dict(orient='records')
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)})

if __name__ == '__main__':
    app.run(debug=True, port=5000)