// Pagination utility helper

/**
 * Parse pagination params from query
 * @param {Object} query - Request query object
 * @returns {Object} Parsed pagination params
 */
const parsePaginationParams = (query) => {
  const page = Math.max(1, parseInt(query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 10)); // Max 100 items per page
  const offset = (page - 1) * limit;
  
  return { page, limit, offset };
};

/**
 * Parse sort params from query
 * @param {Object} query - Request query object
 * @param {Array} allowedFields - Array of allowed sort fields
 * @param {String} defaultSort - Default sort field
 * @returns {Object} Parsed sort params
 */
const parseSortParams = (query, allowedFields = ['createdAt'], defaultSort = 'createdAt') => {
  let sortBy = query.sortBy || defaultSort;
  let order = (query.order || 'DESC').toUpperCase();
  
  // Validate sortBy field
  if (!allowedFields.includes(sortBy)) {
    sortBy = defaultSort;
  }
  
  // Validate order
  if (!['ASC', 'DESC'].includes(order)) {
    order = 'DESC';
  }
  
  return { sortBy, order };
};

/**
 * Build pagination response
 * @param {Array} data - Data array
 * @param {Number} total - Total count
 * @param {Number} page - Current page
 * @param {Number} limit - Items per page
 * @returns {Object} Pagination response
 */
const buildPaginationResponse = (data, total, page, limit) => {
  const totalPages = Math.ceil(total / limit);
  
  return {
    items: data,
    pagination: {
      currentPage: page,
      pageSize: limit,
      totalItems: total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1
    }
  };
};

module.exports = {
  parsePaginationParams,
  parseSortParams,
  buildPaginationResponse
};

