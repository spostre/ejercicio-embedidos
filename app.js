import { encoding_for_model } from "tiktoken";
import fs from 'fs';

async function contarTokens() {
    // 1. Seleccionar el modelo a utilizar
    const encoding = encoding_for_model('gpt-4');

    // 2. Leer el texto del archivo
    const texto = fs.readFileSync('One_Hundred_Years_of_Solitude.txt', 'utf-8');

    // 3. Codificar el texto a tokens
    const todosLosTokens = encoding.encode(texto);
    console.log('Total de tokens: ' + todosLosTokens.length);

    // 4. Configuración de chunks
    const CHUNK_SIZE = 512;  // Tamaño de cada pedazo
    const OVERLAP = 50;      // Tokens que se repiten entre chunks

    // 5. Crear chunks (pedazos del texto)
    const chunks = [];
    for (let i = 0; i < todosLosTokens.length; i += (CHUNK_SIZE - OVERLAP)) {
        const chunk = todosLosTokens.slice(i, i + CHUNK_SIZE);
        chunks.push(chunk);
    }

    console.log('Cantidad de chunks: ' + chunks.length);

    // 6. Calcular costos
    const costoPorMilTokens = 0.03; // USD por 1000 tokens (gpt-4)
    const costoTotal = (todosLosTokens.length * costoPorMilTokens) / 1000;
    console.log('Costo total estimado: $' + costoTotal.toFixed(4) + ' USD');

    encoding.free();
}

contarTokens();