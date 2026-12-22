/**
 * Original values of the observations / observationSubmissions touched by a participant reassignment.
 * Written before each change, kept until the whole reassignment succeeded (commit) and used to put the records
 * back when anything fails (restore). A document that is still here means a reassignment did not finish.
 * externalId = <batchId>-<originalId>-<targetId>-<userId>
 */
module.exports = {
  name: 'reassignmentBackups',
  schema: {
    externalId: { type: String, index: true, unique: true },
    tenantId: { type: String, index: true },
    // IN_PROGRESS | RESTORE_FAILED
    status: { type: String, default: 'IN_PROGRESS' },
    error: String,
    observations: { type: Array, default: [] },
    created: { type: Array, default: [] },
    submissions: { type: Array, default: [] },
  },
};
