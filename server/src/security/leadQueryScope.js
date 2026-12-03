const User = require('../models/User');

/**
 * Build a database filter for future lead queries. Client-provided assignee
 * filters are ignored for Sales users so they can never widen their scope.
 */
function buildLeadQueryScope(user, filters = {}) {
  if (!user || ![User.ROLES.ADMIN, User.ROLES.SALES].includes(user.role)) {
    const error = new Error('Admin or Sales access is required for lead queries.');
    error.status = user ? 403 : 401;
    error.code = user ? 'FORBIDDEN' : 'UNAUTHENTICATED';
    throw error;
  }

  const { assignedTo: requestedAssignee, ...safeFilters } = filters;
  if (user.role === User.ROLES.ADMIN) {
    if (requestedAssignee) safeFilters.assignedTo = requestedAssignee;
    return safeFilters;
  }

  safeFilters.assignedTo = user._id || user.id;
  return safeFilters;
}

module.exports = { buildLeadQueryScope };
