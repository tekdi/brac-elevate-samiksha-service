/**
 * name : reassignmentBackupsController.js
 * Description : registers the reassignmentBackups model (saved originals of a participant reassignment).
 * It has no routes of its own; the data is read and written by the observations helper.
 */

module.exports = class reassignmentBackups extends Abstract {
  constructor() {
    super(reassignmentBackupsSchema);
  }
  static get name() {
    return 'reassignmentBackups';
  }
};
