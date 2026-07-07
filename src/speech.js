import axios from "axios";

export async function sendAudio(audioBlob) {
  const formData = new FormData();

  formData.append("audio", audioBlob, "voice.wav");

  const response = await axios.post(
    "http://127.0.0.1:5000/transcribe",
    formData
  );

  return response.data;
}