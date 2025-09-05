import { env, pipeline } from '@xenova/transformers';
import QueryParser from './queryParser.js';

// Skru av ONNX-runtime logging (kun feil vises)
env.backends.onnx.logLevel = 'error';

// Initialize both the transformer and our custom parser
const generator = await pipeline('text2text-generation', 'Xenova/flan-t5-small');
const parser = new QueryParser();

console.log('🚀 Query Parser + Transformer Demo\n');

// Test with the original query
const originalQuery = 'bøker fra 1960 til 1970 skrevet av Bjørneboe om hester';

console.log('📝 Original Query:', originalQuery);
console.log('\n' + '='.repeat(60));

// Method 1: Our lightweight parser
console.log('\n🔧 Method 1: Lightweight Parser');
console.log('-'.repeat(30));
const parsedResult = parser.parse(originalQuery);
console.log('Parsed JSON:');
console.log(JSON.stringify(parsedResult, null, 2));
console.log(`\nSummary: ${parsedResult.summary}`);

// Method 2: Transformer-based approach
console.log('\n🤖 Method 2: Transformer (Hugging Face)');
console.log('-'.repeat(30));
const transformerQuery = 'Oversett til JSON med feltene forfatter, tema, år_fra, år_til. Spørring: "bøker fra 1960 til 1970 skrevet Bjørneboe om hester"';
const output = await generator(transformerQuery, { max_new_tokens: 100 });
console.log('Transformer output:', output[0].generated_text);

// Comparison
console.log('\n📊 Comparison:');
console.log('-'.repeat(30));
console.log('Lightweight Parser:');
console.log('✅ Fast (no network/GPU)');
console.log('✅ Deterministic');
console.log('✅ Structured output');
console.log('✅ Customizable patterns');
console.log('❌ Limited to predefined patterns');

console.log('\nTransformer:');
console.log('✅ Handles complex/natural language');
console.log('✅ More flexible');
console.log('❌ Slower (requires processing)');
console.log('❌ Less predictable output');
console.log('❌ Requires model loading');

