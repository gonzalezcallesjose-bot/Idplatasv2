import { GoogleGenAI, Type } from "@google/genai";
import { PlantInfo } from '../types';

const plantSchema = {
    type: Type.OBJECT,
    properties: {
        isPlant: {
            type: Type.BOOLEAN,
            description: "Verdadero si la imagen contiene una planta, falso en caso contrario."
        },
        plantName: {
            type: Type.STRING,
            description: "El nombre común de la planta identificada. Nulo si no es una planta."
        },
        description: {
            type: Type.STRING,
            description: "Una breve descripción de la planta, sus características y origen. Nulo si no es una planta."
        },
        properties: {
            type: Type.ARRAY,
            description: "Una lista de propiedades clave para el cuidado de la planta.",
            items: {
                type: Type.OBJECT,
                properties: {
                    name: {
                        type: Type.STRING,
                        description: "El nombre de la propiedad (ej. 'Luz Solar', 'Riego', 'Suelo')."
                    },
                    value: {
                        type: Type.STRING,
                        description: "La recomendación para esa propiedad (ej. 'Luz indirecta brillante', 'Mantener húmedo', 'Bien drenado')."
                    }
                },
                 required: ['name', 'value']
            }
        },
        error: {
            type: Type.STRING,
            description: "Un mensaje de error si la imagen no es una planta o no puede ser identificada. Nulo si la identificación fue exitosa."
        }
    },
    required: ['isPlant', 'plantName', 'description', 'properties', 'error']
};

export const identifyPlant = async (base64Image: string, mimeType: string): Promise<PlantInfo> => {
    // La clave de API se obtiene de las variables de entorno.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    try {
        const imagePart = {
            inlineData: {
                data: base64Image,
                mimeType: mimeType,
            },
        };

        const textPart = {
            text: `Por favor, identifica la planta en esta imagen. Responde únicamente en formato JSON basado en el schema proporcionado. Si la imagen no contiene una planta, establece 'isPlant' en falso y proporciona un mensaje de error claro. Proporciona el nombre común, una descripción y al menos 3 propiedades de cuidado.`,
        };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
            config: {
                responseMimeType: "application/json",
                responseSchema: plantSchema,
                temperature: 0.2
            },
        });
        
        const jsonText = response.text.trim();
        const parsedResult: PlantInfo = JSON.parse(jsonText);
        
        return parsedResult;

    } catch (error) {
        console.error("Error al llamar a la API de Gemini:", error);
        if (error instanceof Error) {
            // Lanza el mensaje de error original para que la UI pueda detectarlo.
            throw new Error(`No se pudo obtener una respuesta del servicio de IA: ${error.message}`);
        }
        throw new Error("No se pudo obtener una respuesta del servicio de IA. Por favor, inténtalo más tarde.");
    }
};
