/**
 * Lightweight Query Parser
 * Translates natural language queries into structured JSON
 */

class QueryParser {
  constructor() {
    this.patterns = {
      // Date range patterns
      dateRange: /(\d{4})\s*(?:til|to|-|–)\s*(\d{4})/i,
      singleYear: /(\d{4})/,
      
      // Author patterns - more specific to avoid false matches
      author: /(?:av|by|written by|skrevet av)\s+([A-Za-zÆØÅæøå\s]+?)(?:\s+(?:fra|from|om|about)|\s*$|,|\.)/i,
      
      // Subject/topic patterns - more specific
      subject: /(?:om|about|tema|subject)\s+([A-Za-zÆØÅæøå\s]+?)(?:\s+(?:fra|from|av|by)|\s*$|,|\.)/i,
      
      // Entity patterns
      entity: /(?:bøker|books|artikler|articles|dokumenter|documents)\s+(?:fra|from)/i,
      
      // Keywords
      keywords: {
        books: ['bøker', 'books', 'bok', 'book'],
        articles: ['artikler', 'articles', 'artikkel', 'article'],
        documents: ['dokumenter', 'documents', 'dokument', 'document']
      }
    };
    
    this.stopWords = new Set([
      'og', 'and', 'eller', 'or', 'men', 'but', 'som', 'as', 'for', 'til', 'to',
      'fra', 'from', 'av', 'by', 'om', 'about', 'med', 'with', 'i', 'in', 'på', 'on'
    ]);
  }

  /**
   * Main parsing function
   * @param {string} query - Natural language query
   * @returns {Object} Structured JSON representation
   */
  parse(query) {
    const tokens = this.tokenize(query);
    const ast = this.buildAST(tokens, query);
    return this.generateJSON(ast);
  }

  /**
   * Tokenize the input query
   * @param {string} query - Input query
   * @returns {Array} Array of tokens
   */
  tokenize(query) {
    // Simple tokenization - split on whitespace and punctuation
    return query
      .toLowerCase()
      .split(/\s+/)
      .filter(token => token.length > 0 && !this.stopWords.has(token));
  }

  /**
   * Build Abstract Syntax Tree from tokens
   * @param {Array} tokens - Tokenized query
   * @param {string} originalQuery - Original query for pattern matching
   * @returns {Object} AST representation
   */
  buildAST(tokens, originalQuery) {
    const ast = {
      type: 'query',
      entity: null,
      filters: [],
      metadata: {}
    };

    // Extract entity type (books, articles, etc.)
    ast.entity = this.extractEntity(originalQuery);
    
    // Extract date range
    const dateRange = this.extractDateRange(originalQuery);
    if (dateRange) {
      ast.filters.push(dateRange);
    }
    
    // Extract author
    const author = this.extractAuthor(originalQuery);
    if (author) {
      ast.filters.push(author);
    }
    
    // Extract subject/topic
    const subject = this.extractSubject(originalQuery);
    if (subject) {
      ast.filters.push(subject);
    }

    return ast;
  }

  /**
   * Extract entity type from query
   * @param {string} query - Original query
   * @returns {string|null} Entity type
   */
  extractEntity(query) {
    const lowerQuery = query.toLowerCase();
    
    for (const [entity, keywords] of Object.entries(this.patterns.keywords)) {
      for (const keyword of keywords) {
        if (lowerQuery.includes(keyword)) {
          return entity;
        }
      }
    }
    
    return 'documents'; // default
  }

  /**
   * Extract date range from query
   * @param {string} query - Original query
   * @returns {Object|null} Date range filter
   */
  extractDateRange(query) {
    // Try date range first
    const rangeMatch = query.match(this.patterns.dateRange);
    if (rangeMatch) {
      return {
        type: 'date_range',
        field: 'year',
        from: parseInt(rangeMatch[1]),
        to: parseInt(rangeMatch[2])
      };
    }
    
    // Try single year
    const yearMatch = query.match(this.patterns.singleYear);
    if (yearMatch) {
      const year = parseInt(yearMatch[1]);
      return {
        type: 'date_range',
        field: 'year',
        from: year,
        to: year
      };
    }
    
    return null;
  }

  /**
   * Extract author from query
   * @param {string} query - Original query
   * @returns {Object|null} Author filter
   */
  extractAuthor(query) {
    const match = query.match(this.patterns.author);
    if (match) {
      const author = match[1].trim();
      // Filter out common false positives
      if (author && !author.match(/^\d+$/) && author.length > 1) {
        return {
          type: 'equals',
          field: 'author',
          value: author
        };
      }
    }
    return null;
  }

  /**
   * Extract subject/topic from query
   * @param {string} query - Original query
   * @returns {Object|null} Subject filter
   */
  extractSubject(query) {
    const match = query.match(this.patterns.subject);
    if (match) {
      const subject = match[1].trim();
      // Filter out common false positives
      if (subject && !subject.match(/^\d+$/) && subject.length > 1) {
        return {
          type: 'contains',
          field: 'subject',
          value: subject
        };
      }
    }
    return null;
  }

  /**
   * Generate JSON output from AST
   * @param {Object} ast - Abstract Syntax Tree
   * @returns {Object} Structured JSON
   */
  generateJSON(ast) {
    const result = {
      query: {
        entity: ast.entity,
        filters: ast.filters
      },
      metadata: {
        timestamp: new Date().toISOString(),
        parser_version: '1.0.0'
      }
    };

    // Add human-readable summary
    result.summary = this.generateSummary(ast);
    
    return result;
  }

  /**
   * Generate human-readable summary
   * @param {Object} ast - Abstract Syntax Tree
   * @returns {string} Summary text
   */
  generateSummary(ast) {
    const parts = [];
    
    if (ast.entity) {
      parts.push(`Search for ${ast.entity}`);
    }
    
    ast.filters.forEach(filter => {
      switch (filter.type) {
        case 'date_range':
          if (filter.from === filter.to) {
            parts.push(`from year ${filter.from}`);
          } else {
            parts.push(`from ${filter.from} to ${filter.to}`);
          }
          break;
        case 'equals':
          parts.push(`by ${filter.value}`);
          break;
        case 'contains':
          parts.push(`about ${filter.value}`);
          break;
      }
    });
    
    return parts.join(' ');
  }
}

export default QueryParser;
