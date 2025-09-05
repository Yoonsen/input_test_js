# Lightweight Query Parser

A fast, deterministic parser that translates natural language queries into structured JSON. This parser is designed to be lightweight, customizable, and perfect for applications where you need reliable query parsing without the overhead of large language models.

## Features

- 🚀 **Fast**: No network calls or GPU processing required
- 🎯 **Deterministic**: Same input always produces same output
- 🔧 **Customizable**: Easy to extend with new patterns and rules
- 🌍 **Multilingual**: Supports both English and Norwegian queries
- 📊 **Structured Output**: Clean JSON with metadata and summaries

## Installation

```bash
npm install
```

## Usage

### Basic Usage

```javascript
import QueryParser from './queryParser.js';

const parser = new QueryParser();
const result = parser.parse('books from 1960 to 1970 by Stephen King about horror');

console.log(JSON.stringify(result, null, 2));
```

### Output Format

```json
{
  "query": {
    "entity": "books",
    "filters": [
      {
        "type": "date_range",
        "field": "year",
        "from": 1960,
        "to": 1970
      },
      {
        "type": "equals",
        "field": "author",
        "value": "Stephen King"
      },
      {
        "type": "contains",
        "field": "subject",
        "value": "horror"
      }
    ]
  },
  "metadata": {
    "timestamp": "2025-09-05T19:37:32.475Z",
    "parser_version": "1.0.0"
  },
  "summary": "Search for books from 1960 to 1970 by Stephen King about horror"
}
```

## Supported Query Patterns

### Entity Types
- **Books**: `bøker`, `books`, `bok`, `book`
- **Articles**: `artikler`, `articles`, `artikkel`, `article`
- **Documents**: `dokumenter`, `documents`, `dokument`, `document`

### Date Ranges
- **Range**: `from 1960 to 1970`, `fra 1960 til 1970`
- **Single Year**: `from 1985`, `fra 1985`

### Authors
- **English**: `by Stephen King`, `written by Agatha Christie`
- **Norwegian**: `av Bjørneboe`, `skrevet av Tolkien`

### Subjects/Topics
- **English**: `about horror`, `about machine learning`
- **Norwegian**: `om hester`, `om kunstig intelligens`

## Example Queries

```javascript
// Norwegian
'bøker fra 1960 til 1970 skrevet av Bjørneboe om hester'
'artikler fra 2020 om kunstig intelligens'
'dokumenter fra 1995 til 2000 av Einstein om fysikk'

// English
'books from 1985 written by Stephen King about horror'
'articles about machine learning from 2021'
'books by Agatha Christie from 1920 to 1940 about mysteries'
```

## Running the Examples

### Test Suite
```bash
node testParser.js
```

### Demo
```bash
node demo.js
```

### Full Demo (with Transformer comparison)
```bash
node index.js
```

## Architecture

The parser uses a three-stage approach:

1. **Tokenization**: Splits the query into meaningful tokens
2. **AST Building**: Creates an Abstract Syntax Tree using regex patterns
3. **JSON Generation**: Converts the AST into structured JSON output

### Key Components

- **Pattern Matching**: Uses regex patterns to identify entities, dates, authors, and subjects
- **Filter Types**: Supports `date_range`, `equals`, and `contains` filters
- **Stop Words**: Filters out common words that don't add meaning
- **Validation**: Prevents false positives and ensures data quality

## Customization

### Adding New Patterns

```javascript
// Add new entity types
this.patterns.keywords.newEntity = ['keyword1', 'keyword2'];

// Add new date patterns
this.patterns.customDate = /your-regex-here/;

// Add new author patterns
this.patterns.customAuthor = /your-author-regex/;
```

### Extending Filter Types

```javascript
// Add new filter type in generateJSON method
case 'your_filter_type':
  // Handle your custom filter
  break;
```

## Comparison with LLM Approach

| Feature | Lightweight Parser | LLM/Transformer |
|---------|-------------------|-----------------|
| Speed | ⚡ Very Fast | 🐌 Slower |
| Deterministic | ✅ Always same output | ❌ Variable output |
| Resource Usage | 💚 Minimal | 🔴 High (GPU/CPU) |
| Customization | ✅ Easy to modify | ❌ Requires retraining |
| Complex Queries | ⚠️ Limited patterns | ✅ Handles complexity |
| Reliability | ✅ Predictable | ⚠️ Can hallucinate |

## Use Cases

- **Search Interfaces**: Convert user queries to database filters
- **API Endpoints**: Parse query parameters into structured data
- **Data Processing**: Extract structured information from text
- **Chatbots**: Understand user intent in a predictable way
- **Analytics**: Parse log entries or user input for analysis

## License

ISC
