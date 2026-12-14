# Timestamp Microservice

A small Express API that converts date strings and Unix millisecond timestamps into Unix and UTC values.

## Run locally

```sh
npm ci
npm start
```

The server listens on port `3000` by default. Set `PORT` to use a different port.

## API

- `GET /api/` returns the current date and time.
- `GET /api/:date` accepts a date string supported by JavaScript's `Date` parser or a Unix timestamp in milliseconds.
- Invalid input returns `{ "error": "Invalid Date" }`.

Examples:

- `/api/2015-12-25` → `{ "unix": 1451001600000, "utc": "Fri, 25 Dec 2015 00:00:00 GMT" }`
- `/api/1451001600000` → `{ "unix": 1451001600000, "utc": "Fri, 25 Dec 2015 00:00:00 GMT" }`
