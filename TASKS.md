# Tasks

Goal: Build a simple greeting API

- [x] Create a Bun HTTP server in `src/server.ts` that listens on port 3000
- [x] Add a GET `/hello` endpoint that returns `{ "message": "Hello, world!" }`
- [x] Add a GET `/hello/:name` endpoint that returns `{ "message": "Hello, <name>!" }`
- [x] Add error handling for unknown routes (404 response)
- [x] Verify all endpoints work with curl
