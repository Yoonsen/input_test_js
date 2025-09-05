 
 
 import QueryParser from './queryParser.js';

// Create parser instance
const parser = new QueryParser();

// Test queries
const testQueries = [
  'bøker fra 1960 til 1970 skrevet av Bjørneboe om hester',
  'books from 1985 written by Stephen King about horror',
  'artikler fra 2020 om kunstig intelligens',
  'dokumenter fra 1995 til 2000 av Einstein om fysikk',
  'bøker fra 1950 skrevet av Tolkien',
  'articles about machine learning from 2021',
  'books by Agatha Christie from 1920 to 1940 about mysteries'
];

console.log('🔍 Query Parser Demo\n');
console.log('=' .repeat(50));

testQueries.forEach((query, index) => {
  console.log(`\n📝 Query ${index + 1}: "${query}"`);
  console.log('-'.repeat(40));
  
  try {
    const result = parser.parse(query);
    console.log('📊 Parsed JSON:');
    console.log(JSON.stringify(result, null, 2));
    console.log(`\n📋 Summary: ${result.summary}`);
  } catch (error) {
    console.error('❌ Error parsing query:', error.message);
  }
  
  console.log('\n' + '='.repeat(50));
});

// Interactive demo function
export function interactiveDemo() {
  console.log('\n🎯 Interactive Demo');
  console.log('Type your query (or "exit" to quit):');
  
  // This would be used in a Node.js REPL or with readline
  return parser;
}

// Export for use in other modules
export { QueryParser };
