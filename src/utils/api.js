
async function readResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.error || `API error: ${response.status}`
    );
  }

  return data;
}

async function callGeminiRequest(payload) {
  const response = await fetch('/api/gemini', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await readResponse(response);

  return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

export async function callGeminiText(prompt) {
  return callGeminiRequest({
    contents: [
      {
        parts: [{ text: prompt }]
      }
    ],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 1024
    }
  });
}

export async function callGeminiVision(
  prompt,
  imageBase64,
  mimeType = 'image/jpeg'
) {
  return callGeminiRequest({
    contents: [
      {
        parts: [
          { text: prompt },
          {
            inline_data: {
              mime_type: mimeType,
              data: imageBase64
            }
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 1024
    }
  });
}

export async function fetchAgmarknet(params = {}) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      query.set(key, String(value));
    }
  });

  const response = await fetch(
    `/api/agmarknet?${query.toString()}`
  );

  return readResponse(response);
}

export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve(reader.result.split(',')[1]);
    };

    reader.onerror = reject;

    reader.readAsDataURL(file);
  });
}
