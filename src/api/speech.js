import axios from "axios";

export const sendAudio = async (audioBlob) => {
  const formData = new FormData();

  formData.append("audio", audioBlob, "recording.webm");

  const response = await axios.post(
    "http://127.0.0.1:5000/transcribe",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};