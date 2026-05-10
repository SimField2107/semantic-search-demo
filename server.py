from flask import Flask, request, jsonify
from flask_cors import CORS
import gensim.downloader as api
import numpy as np
from sklearn.decomposition import PCA # <- "Squashing" tool

app = Flask(__name__)
CORS(app)

print("⏳ Loading GloVe model...")
model = api.load("glove-wiki-gigaword-50")
print("✅ Model Loaded!")

@app.route('/calculate', methods=['GET'])
def calculate():
    # ... (Same logic as before, keeping it for the algebra part) ...
    try:
        pos1 = request.args.get('pos1', '').lower()
        pos2 = request.args.get('pos2', '').lower()
        neg1 = request.args.get('neg1', '').lower()
        positive_words = [w for w in [pos1, pos2] if w]
        negative_words = [w for w in [neg1] if w]
        if not positive_words: return jsonify({"error": "Need words"}), 400
        
        result = model.most_similar(positive=positive_words, negative=negative_words, topn=1)
        return jsonify({"word": result[0][0], "score": result[0][1]})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Endpoint for 3D graph 
@app.route('/visualize', methods=['POST'])
def visualize():
    try:
        data = request.json
        words = data.get('words', [])
        
        # Filter words that exist in our model
        valid_words = [w for w in words if w in model]
        
        if len(valid_words) < 3:
            return jsonify({"error": "Need at least 3 valid words to plot 3D"}), 400

        # 1. Get the 50-dimensional vectors
        vectors_50d = [model[w] for w in valid_words]

        # 2. Use PCA to squash 50 dimensions down to 3
        pca = PCA(n_components=3)
        vectors_3d = pca.fit_transform(vectors_50d)

        # 3. Format for the frontend
        response_data = []
        for i, word in enumerate(valid_words):
            response_data.append({
                "word": word,
                "x": float(vectors_3d[i][0]),
                "y": float(vectors_3d[i][1]),
                "z": float(vectors_3d[i][2])
            })
            
        return jsonify(response_data)

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000)