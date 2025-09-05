import QueryParser from './queryParser.js';

// Create parser instance
const parser = new QueryParser();

// Test cases with expected outputs
const testCases = [
  {
    input: 'bøker fra 1960 til 1970 skrevet av Bjørneboe om hester',
    expected: {
      entity: 'books',
      hasDateRange: true,
      hasAuthor: true,
      hasSubject: true
    }
  },
  {
    input: 'articles from 2020 about artificial intelligence',
    expected: {
      entity: 'articles',
      hasDateRange: true,
      hasAuthor: false,
      hasSubject: true
    }
  },
  {
    input: 'books by Stephen King from 1980 to 1990',
    expected: {
      entity: 'books',
      hasDateRange: true,
      hasAuthor: true,
      hasSubject: false
    }
  },
  {
    input: 'dokumenter fra 1995',
    expected: {
      entity: 'documents',
      hasDateRange: true,
      hasAuthor: false,
      hasSubject: false
    }
  }
];

console.log('🧪 Query Parser Test Suite\n');
console.log('=' .repeat(50));

let passedTests = 0;
let totalTests = testCases.length;

testCases.forEach((testCase, index) => {
  console.log(`\n📝 Test ${index + 1}: "${testCase.input}"`);
  console.log('-'.repeat(40));
  
  try {
    const result = parser.parse(testCase.input);
    
    // Check entity
    const entityMatch = result.query.entity === testCase.expected.entity;
    console.log(`✅ Entity: ${result.query.entity} (expected: ${testCase.expected.entity})`);
    
    // Check date range
    const hasDateRange = result.query.filters.some(f => f.type === 'date_range');
    const dateRangeMatch = hasDateRange === testCase.expected.hasDateRange;
    console.log(`✅ Date Range: ${hasDateRange} (expected: ${testCase.expected.hasDateRange})`);
    
    // Check author
    const hasAuthor = result.query.filters.some(f => f.field === 'author');
    const authorMatch = hasAuthor === testCase.expected.hasAuthor;
    console.log(`✅ Author: ${hasAuthor} (expected: ${testCase.expected.hasAuthor})`);
    
    // Check subject
    const hasSubject = result.query.filters.some(f => f.field === 'subject');
    const subjectMatch = hasSubject === testCase.expected.hasSubject;
    console.log(`✅ Subject: ${hasSubject} (expected: ${testCase.expected.hasSubject})`);
    
    // Overall test result
    const testPassed = entityMatch && dateRangeMatch && authorMatch && subjectMatch;
    if (testPassed) {
      passedTests++;
      console.log('🎉 Test PASSED');
    } else {
      console.log('❌ Test FAILED');
    }
    
    console.log('\n📊 Generated JSON:');
    console.log(JSON.stringify(result, null, 2));
    
  } catch (error) {
    console.error('❌ Test ERROR:', error.message);
  }
  
  console.log('\n' + '='.repeat(50));
});

// Test summary
console.log(`\n📈 Test Results: ${passedTests}/${totalTests} tests passed`);
console.log(`Success Rate: ${((passedTests / totalTests) * 100).toFixed(1)}%`);

if (passedTests === totalTests) {
  console.log('🎉 All tests passed!');
} else {
  console.log('⚠️  Some tests failed. Check the output above.');
}
