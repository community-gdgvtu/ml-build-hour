# Focus Guard AI 🧠

### An On-Device AI Phone Distraction Detector

**Focus Guard AI** is a browser-based computer vision application that detects phone distractions in real time using a custom-trained image classification model.

Built as part of the **GDG on Campus – VTU Belagavi Teachable Machine Build Hour**, this project demonstrates how machine learning can be used to build practical, privacy-first applications without requiring a backend server.

## 🚀 Features

- **Real-Time Detection:** Identifies whether a person is focused or using their phone.
- **On-Device AI:** Runs image classification directly in the browser using TensorFlow.js.
- **Privacy-First:** Webcam frames are processed locally and are not uploaded to an external server.
- **Focus Tracking:** Tracks focus duration, phone pickups, and focus score.
- **Smart Alerts:** Provides visual alerts and optional audio notifications when phone usage is detected.
- **Personalized Sessions:** Allows users to enter their name for a personalized monitoring experience.

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript
- TensorFlow.js
- Google Teachable Machine
- MobileNet Transfer Learning
- Vercel

## 🧠 How It Works

The application uses a custom image classification model trained using Google Teachable Machine.

The model contains two classes:

| Class | Description |
|---|---|
| `me` | User sitting naturally without a phone |
| `me_phone` | User holding or looking at a phone |

The application continuously captures webcam frames and sends them to the locally loaded TensorFlow.js model for inference.

When phone usage is detected with sufficient confidence for at least one second, the application activates its distraction alert system.

## 📂 Project Structure

```text
focus-guard-ai/
├── index.html
├── README.md
├── CONTRIBUTING.md
└── my_model/
    ├── metadata.json
    ├── model.json
    └── weights.bin
```

## ⚙️ Run Locally

**Prerequisites:**
- Python 3
- Google Chrome
- Webcam

Clone the repository and navigate to the project directory:

```bash
cd focus-guard-ai
```

Start a local server:

```bash
python3 -m http.server 8000
```

Open the application:

```text
http://localhost:8000
```

Allow camera access when prompted.

## 🔒 Privacy

Focus Guard AI follows an on-device inference approach.

- Webcam frames remain within the browser.
- No external backend is required.
- No webcam footage is uploaded for inference.

## 👨‍💻 Author

**Piyush Annigeri**

- GitHub: [@pixelcrisscross](https://github.com/pixelcrisscross)
- Community: GDG on Campus – VTU Belagavi

## 🌱 Built For

GDG on Campus – VTU Belagavi  
Teachable Machine Build Hour

---

*Building practical AI applications, one experiment at a time.*