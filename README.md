# QR Code Generator App

This is my first Docker project! A simple web application that allows users to generate QR codes from text or URLs and download them as PNG images. Built with FastAPI, containerized with Docker, and served via Nginx for optimal performance.

## Features
- **QR Code Generation**: Input text or a URL to create a QR code instantly.
- **Download Functionality**: Download the generated QR code as a PNG file.
- **Responsive Design**: Clean, user-friendly interface with HTML, CSS, and JavaScript.
- **Containerized**: Fully Dockerized for easy deployment and portability.
- **Reverse Proxy**: Nginx handles requests and proxies to the FastAPI backend.

## Tech Stack
- **Backend**: FastAPI (Python) with `qrcode` library for QR generation.
- **Frontend**: HTML, CSS, JavaScript (vanilla, no frameworks).
- **Containerization**: Docker with multi-stage build.
- **Web Server**: Nginx as reverse proxy.
- **Deployment**: Ready for AWS, Heroku, or any Docker-compatible platform.

## Prerequisites
- Docker installed and running.
- Git (for cloning the repository).
- (Optional) AWS CLI for deployment.

## Installation
1. **Clone the Repository**:
   ```bash
   git clone https://github.com/frhnsdk/simpleQRGenerator-with-docker.git
   cd simpleQRGenerator-with-docker
   ```

2. **Build the Docker Image**:
   ```bash
   docker build -t qrapp .
   ```

3. **Run the Container**:
   ```bash
   docker run -p 8085:80 qrapp
   ```

4. **Access the App**:
   Open `http://localhost:8085` in your browser.

## Usage
- Enter text or a URL in the input field.
- Click "Generate QR Code" to create the QR code.
- View the QR code on the page.
- Click "Download QR Code" to save it as a PNG file.

## Deployment
### Local Deployment
Follow the Installation steps above.

### AWS Deployment (Example with EC2)
1. Launch an EC2 instance (e.g., t2.micro with Ubuntu).
2. Install Docker: `sudo apt update && sudo apt install docker.io`.
3. Clone the repo and build/run as above.
4. Configure security groups to allow inbound traffic on port 80.
5. (Optional) Use Elastic Load Balancer for scaling.

### Other Platforms
- **Heroku**: Push the image to Heroku Container Registry.
- **Docker Hub**: Push the image and pull on target servers.
- **Kubernetes**: Use the image in a pod/deployment.

## Project Structure
```
qrapp/
├── app.py                 # FastAPI application
├── requirements.txt       # Python dependencies
├── Dockerfile             # Docker build instructions
├── nginx.conf            # Nginx configuration
├── templates/
│   └── index.html        # Main HTML template
├── static/
│   ├── css/
│   │   └── style.css     # Stylesheet
│   └── js/
│       └── script.js     # JavaScript logic
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

## How It Works
- **Frontend**: HTML form sends a POST request to `/generate` with the input data.
- **Backend**: FastAPI receives the data, generates a QR code using the `qrcode` library, converts it to base64, and returns it as JSON.
- **Display & Download**: JavaScript sets the image source to the base64 data and provides a download link.
- **Nginx**: Acts as a reverse proxy, forwarding requests from port 80 to FastAPI on port 8000 inside the container.

## Contributing
1. Fork the repository.
2. Create a feature branch: `git checkout -b feature-name`.
3. Commit changes: `git commit -am 'Add feature'`.
4. Push to the branch: `git push origin feature-name`.
5. Submit a pull request.

## License
This project is open-source and available under the MIT License.

---

Built with ❤️ as my first Docker project. Feedback welcome!