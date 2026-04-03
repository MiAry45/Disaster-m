import * as faceapi from "face-api.js";

export async function loadFaceModels() {
  const MODEL_URL = "/models"; // we'll store pretrained models here
  await Promise.all([
    faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
    faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
    faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
  ]);
  console.log("✅ Face detection models loaded");
  return faceapi;
}
