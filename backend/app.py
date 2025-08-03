from flask import Flask, jsonify, request
from buisness import get_data  # Make sure this module and function exist

app = Flask(__name__)

@app.route('/')
def hello_world():
    return 'Hello, World!'

@app.route('/api', methods=['GET'])
def get():
    data = get_data()
    data = {
        'data': data
    }
    return jsonify(data)

if __name__ == '__main__':
    app.run(port=8000,host='0.0.0.0', debug=True)
