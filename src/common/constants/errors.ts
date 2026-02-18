export enum AppErrorName {
  // General errors
  DATABASE_NOT_READY = 'database_not_ready',
  AUTOINCREMENT_FAILED = 'autoincrement_failed',
  INVALID_OPTIONS = 'invalid_options',
  BAD_REQUEST = 'bad_request',

  // Canvas errors
  CANVAS_NOT_FOUND = 'canvas_not_found',
}

export enum AppErrorMessage {
  ALLOWED_URL = 'must be a valid URL with allowed host and protocol',
}
